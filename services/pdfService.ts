import { Template, Section, Field, FieldType, Photo } from '../types';
import { applyFrameAndGetBase64 } from './imageService';
import { saveFile } from './fileService';

declare var jspdf: any;

const getFieldValueAsText = (field: Field): string => {
    switch (field.type) {
        case FieldType.TEXT:
        case FieldType.NUMBER:
        case FieldType.DATE:
            return String(field.value);
        case FieldType.TEXTAREA:
            // Replace list markers with indented text for better PDF readability
            return (field.value as string).replace(/•/g, '  -');
        case FieldType.PHOTOS:
            return `${(field.value as Photo[]).length} photo(s) attached`;
        default:
            return '';
    }
};

const getTableFieldValueAsText = (field: Field, section: Section): string[] => {
    const columns = section.columns || ['Item', 'Details'];
    const rowData: string[] = [];

    // First column is always the label
    rowData.push(field.label);

    // Second column is the primary value
    rowData.push(String(field.value));

    // Subsequent columns come from notes
    const notesParts = field.notes?.split(',') || [];
    for (let i = 2; i < columns.length; i++) {
        rowData.push(notesParts[i - 2]?.trim() || '');
    }

    return rowData;
};

const getImageDimensions = (dataUrl: string): Promise<{ width: number, height: number }> => {
    return new Promise((resolve) => {
        const img = new Image();
        img.onload = () => {
            resolve({ width: img.width, height: img.height });
        };
        img.onerror = (err) => {
            console.error("Could not get image dimensions, falling back to 1:1.", err);
            resolve({ width: 500, height: 500 }); // Fallback
        };
        img.src = dataUrl;
    });
};

export const generatePdf = async (
    templateData: Template,
    theme: any,
    frame: any,
    frameThickness: number,
    editedImages: Record<string, string>
) => {
    const { jsPDF } = jspdf;
    const doc = new jsPDF({
        orientation: 'p',
        unit: 'pt',
        format: 'a4'
    });

    const themeColor = `#${theme.pptx.primary}`;
    const textColorOnPrimary = `#${theme.pptx.textOnPrimary}`;
    const bodyTextColor = `#${theme.pptx.text}`;
    const accentColor = `#${theme.pptx.accent}`;
    const secondaryColor = `#${theme.pptx.secondary}`;
    
    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();
    const margin = 40;
    const textMaxWidth = pageWidth - (margin * 2) - 40; 
    const marginBottom = 60;

    // --- Title Page ---
    doc.setDrawColor(themeColor);
    doc.setLineWidth(3);
    doc.roundedRect(margin, margin, pageWidth - (margin * 2), pageHeight - (margin * 2), 15, 15, 'S');

    const titleY = pageHeight / 3;

    doc.setFontSize(26);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(accentColor);
    doc.text(templateData.name, pageWidth / 2, titleY, {
        align: 'center',
        maxWidth: textMaxWidth
    });

    doc.setFontSize(16);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(bodyTextColor);

    const titleSection = templateData.sections[0];
    if (titleSection) {
        const churchName = titleSection.fields.find(f => f.label.toLowerCase().includes('church'))?.value;
        
        let reportPeriodText = '';
        const combinedField = titleSection.fields.find(f => f.label.toLowerCase() === 'quarter/year');
        if (combinedField) {
            reportPeriodText = String(combinedField.value || '');
        } else {
            const quarter = titleSection.fields.find(f => f.label.toLowerCase() === 'quarter')?.value;
            const year = titleSection.fields.find(f => f.label.toLowerCase() === 'year')?.value;
            reportPeriodText = `${quarter || ''} ${year || ''}`.trim();
        }

        const titleLines = doc.splitTextToSize(templateData.name, textMaxWidth);
        const titleHeight = titleLines.length * (doc.getLineHeight() * 0.8);
        let subtitleY = titleY + titleHeight + 40; 

        doc.text(String(churchName || ''), pageWidth / 2, subtitleY, {
            align: 'center',
            maxWidth: textMaxWidth
        });

        const churchNameLines = doc.splitTextToSize(String(churchName || ''), textMaxWidth);
        const churchNameHeight = churchNameLines.length * doc.getLineHeight();
        subtitleY += churchNameHeight + 20;

        doc.text(`Quarterly Report: ${reportPeriodText}`, pageWidth / 2, subtitleY, {
            align: 'center',
            maxWidth: textMaxWidth
        });
    }

    // --- Content Pages ---
    doc.addPage();
    let cursorY = 60; 

    for (const section of templateData.sections.slice(1)) {
        if (cursorY + 40 > pageHeight - marginBottom) {
            doc.addPage();
            cursorY = 60;
        }

        doc.setFontSize(18);
        doc.setFont('helvetica', 'bold');
        doc.setTextColor(accentColor);
        doc.text(section.title, margin, cursorY);
        cursorY += 10;

        const mainFields = section.fields.filter(f => f.type !== FieldType.PHOTOS);
        
        if (mainFields.length > 0) {
            const headStyles = {
                fillColor: themeColor,
                textColor: textColorOnPrimary,
                fontStyle: 'bold',
                lineColor: [180, 180, 180],
                lineWidth: 0.5,
            };
            const alternateRowStyles = {
                fillColor: secondaryColor
            };
            
            let head, body;

            if (section.isTable) {
                head = [section.columns || ['Item', 'Details']];
                body = mainFields.map(field => getTableFieldValueAsText(field, section));
            } else {
                head = [['Field', 'Details']];
                body = mainFields.map(field => [field.label, getFieldValueAsText(field)]);
            }

            (doc as any).autoTable({
                startY: cursorY + 10,
                head: head,
                body: body,
                theme: 'grid',
                headStyles: headStyles,
                styles: { textColor: bodyTextColor, font: 'helvetica' },
                alternateRowStyles: alternateRowStyles,
                margin: { left: margin, right: margin }
            });

            cursorY = (doc as any).lastAutoTable.finalY;
        }

        // --- Add Photos Underneath the Table ---
        const photoFields = section.fields.filter(f => f.type === FieldType.PHOTOS);
        if (photoFields.length > 0) {
            cursorY += 20; // Space after table

            for (const photoField of photoFields) {
                const photos = (photoField.value as Photo[]) || [];
                if (photos.length === 0) continue;

                // Determine the header for this photo group
                let headerLabel = photoField.label;
                if (photoField.id.endsWith('-photos')) {
                    const parentId = photoField.id.replace('-photos', '');
                    const parentField = mainFields.find(f => f.id === parentId);
                    if (parentField) {
                        headerLabel = `Photos for: ${parentField.label}`;
                    }
                }

                // Check for page break before adding header
                if (cursorY + 30 > pageHeight - marginBottom) {
                    doc.addPage();
                    cursorY = 60;
                }

                doc.setFontSize(12);
                doc.setFont('helvetica', 'bold');
                doc.setTextColor(bodyTextColor);
                doc.text(headerLabel, margin, cursorY);
                cursorY += 20;

                // Photo Grid Logic
                const photosPerRow = 2;
                const photoMargin = 10;
                const availableWidth = pageWidth - margin * 2;
                const photoWidth = (availableWidth - photoMargin * (photosPerRow - 1)) / photosPerRow;
                
                let photoRowHeights: number[] = [];
                let col = 0;

                for (const photo of photos.slice(0, 4)) {
                    const dataUrl = editedImages[photo.id] || photo.dataUrl;
                    const framedImage = await applyFrameAndGetBase64(dataUrl, frame, frameThickness);
                    const { width: origW, height: origH } = await getImageDimensions(framedImage);
                    const aspectRatio = origW / origH;
                    const finalHeight = photoWidth / aspectRatio;
                    
                    if (col === 0 && cursorY + finalHeight > pageHeight - marginBottom) {
                        doc.addPage();
                        cursorY = 60;
                    }

                    const xPos = margin + col * (photoWidth + photoMargin);
                    doc.addImage(framedImage, 'PNG', xPos, cursorY, photoWidth, finalHeight);
                    photoRowHeights.push(finalHeight);

                    col++;
                    if (col >= photosPerRow) {
                        col = 0;
                        cursorY += Math.max(...photoRowHeights) + photoMargin;
                        photoRowHeights = [];
                    }
                }

                if (photoRowHeights.length > 0) {
                    cursorY += Math.max(...photoRowHeights) + photoMargin;
                }
                cursorY += 20; // Space before next photo group
            }
        }
        
        cursorY += 30; // Space for next section
    }
    
    // Add page numbers
    const pageCount = doc.internal.getNumberOfPages();
    for(let i = 1; i <= pageCount; i++) {
        doc.setPage(i);
        if (i > 1) {
            doc.setFontSize(10);
            doc.setTextColor(bodyTextColor);
            doc.text(`Page ${i - 1} of ${pageCount - 1}`, doc.internal.pageSize.getWidth() / 2, doc.internal.pageSize.getHeight() - 30, { align: 'center' });
        }
    }

    const blob = doc.output('blob');
    await saveFile(blob, `${templateData.name.replace(/\s/g, '_')}_Report.pdf`);
};