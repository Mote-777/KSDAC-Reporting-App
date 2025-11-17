import { Template, FieldType, Photo, Section, Slide, Field, ChartData, SlideStyle } from '../types';
import { FRAME_STYLES } from '../constants';
import { applyFrameAndGetBase64, getImageDimensions } from './imageService';
import { saveFile } from './fileService';

// This is a global variable from the script tag in index.html
declare var PptxGenJS: any;

// Helper to get text for a field, handling special formatting for financial tables.
const _getFieldValueAsText = (field: Field, section: Section): string => {
    const financialHeaders = ['Item', 'Approved Budget (GHS)', 'Actual Expenditure (GHS)', 'Balance (GHS)', 'Notes'];
    const pmFinancialHeaders = ['Item', 'Collected', 'Used', 'Balance', 'Notes'];
    const apmFinancialHeaders = ['Item', 'Collected', 'Used', 'Balance', 'Notes'];

    const isFinancial = section.isTable && JSON.stringify(section.columns) === JSON.stringify(financialHeaders);
    const isPmFinancial = section.isTable && JSON.stringify(section.columns) === JSON.stringify(pmFinancialHeaders);
    const isApmFinancial = section.isTable && JSON.stringify(section.columns) === JSON.stringify(apmFinancialHeaders);

    if ((isFinancial || isPmFinancial || isApmFinancial) && section.columns) {
        const notesParts = field.notes?.split(',') || [];
        let valueDisplay = `${section.columns[1]}: ${field.value}`;
        notesParts.forEach((part, index) => {
            if (section.columns && section.columns[index + 2]) {
                valueDisplay += `, ${section.columns[index + 2]}: ${part.trim()}`;
            }
        });
        return valueDisplay;
    }
    
    return field.notes ? `${field.value} (${field.notes})` : String(field.value);
};

// Helper function to calculate image layouts for 1-4 images to avoid repeated code.
const _calculateImageLayouts = (count: number, area: { x: number, y: number, w: number, h: number }) => {
    const margin = 0.1;
    switch(count) {
        case 1:
            return [area];
        case 2: {
            const imgH = (area.h - margin) / 2;
            return [{ ...area, h: imgH }, { ...area, y: area.y + imgH + margin, h: imgH }];
        }
        case 3: {
            const imgH = (area.h - (2 * margin)) / 3;
            return [
                { ...area, h: imgH },
                { ...area, y: area.y + imgH + margin, h: imgH },
                { ...area, y: area.y + 2 * (imgH + margin), h: imgH }
            ];
        }
        default: { // 4 or more images in a 2x2 grid
            const imgW = (area.w - margin) / 2;
            const imgH = (area.h - margin) / 2;
            return [
                { x: area.x, y: area.y, w: imgW, h: imgH },
                { x: area.x + imgW + margin, y: area.y, w: imgW, h: imgH },
                { x: area.x, y: area.y + imgH + margin, w: imgW, h: imgH },
                { x: area.x + imgW + margin, y: area.y + imgH + margin, w: imgW, h: imgH }
            ];
        }
    }
};

// Adds images to a slide, handling aspect ratio and layout for multiple images.
const _addImagesToSlide = async (targetSlide: any, imagesForSlide: string[], frame: any, frameThickness: number, slideH: number) => {
    if (imagesForSlide.length === 0) return;

    const framedImages = await Promise.all(
        imagesForSlide.map(imgUrl => applyFrameAndGetBase64(imgUrl, frame, frameThickness))
    );
    
    // Maintain top margin of 0.5 and bottom margin of 0.625
    const imgArea = { x: 5.2, y: 0.5, w: 4.3, h: slideH - 1.125 };
    const layouts = _calculateImageLayouts(framedImages.length, imgArea);

    const addImageWithAspectRatio = async (data: string, box: { x: number; y: number; w: number; h: number }) => {
        try {
            const { width: origW, height: origH } = await getImageDimensions(data);
            const aspectRatio = origW / origH;
            let newW = box.w; let newH = newW / aspectRatio;
            if (newH > box.h) { newH = box.h; newW = newH * aspectRatio; }
            const newX = box.x + (box.w - newW) / 2;
            const newY = box.y + (box.h - newH) / 2;
            targetSlide.addImage({ data, x: newX, y: newY, w: newW, h: newH });
        } catch (error) {
            console.error("Error adding image with aspect ratio. Falling back.", error);
            targetSlide.addImage({ data, ...box, sizing: { type: 'contain', w: box.w, h: box.h } });
        }
    };

    for (let i = 0; i < Math.min(framedImages.length, 4); i++) {
        await addImageWithAspectRatio(framedImages[i], layouts[i]);
    }
};

// Generates a base64 encoded image of a gradient for use as a slide background.
const _createGradientImage = (gradientColors: string[], gradientAngle: number, width: number, height: number): string => {
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    if (!ctx) return '';

    const grad = ctx.createLinearGradient(0, 0, width, height);
    const step = 1 / (gradientColors.length - 1);
    gradientColors.forEach((color, index) => {
        grad.addColorStop(index * step, `#${color}`);
    });

    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);

    return canvas.toDataURL('image/png');
};

export const generatePowerPoint = async (
    templateData: Template, 
    slides: Slide[], 
    aiImages: Record<string, string>,
    aiCharts: Record<string, { data: string, config: ChartData }>,
    editedImages: Record<string, string>, 
    theme: any,
    slideSettings: Record<string, { frameId: string; frameThickness: number }>,
    slideStyles: Record<string, SlideStyle>
) => {
    const pptx = new (window as any).PptxGenJS();
    
    const pptAspectRatio = localStorage.getItem('pptAspectRatio') || '16:9';

    if (pptAspectRatio === '4:3') {
        pptx.layout = 'LAYOUT_4x3';
    } else if (pptAspectRatio === '1:1') {
        pptx.defineLayout({ name: 'LAYOUT_SQUARE', width: 10, height: 10 });
        pptx.layout = 'LAYOUT_SQUARE';
    } else { // 16:9 is default
        pptx.layout = 'LAYOUT_16x9';
    }

    const slideW = 10;
    let slideH;
    if (pptAspectRatio === '4:3') {
        slideH = 7.5;
    } else if (pptAspectRatio === '1:1') {
        slideH = 10;
    } else { // 16:9
        slideH = 5.625;
    }

    const themePptx = theme.pptx;
    const gradientImage = (themePptx.isGradient && themePptx.gradientColors)
        ? _createGradientImage(themePptx.gradientColors, themePptx.gradientAngle || 135, 1280, 720)
        : null;
    
    const allAiVisuals: Record<string, string> = { ...aiImages };
    for (const slideId in aiCharts) {
        allAiVisuals[slideId] = aiCharts[slideId].data;
    }

    // Helper to decode HTML entities for PowerPoint export
    const htmlDecode = (input: string) => {
        const doc = new DOMParser().parseFromString(input, "text/html");
        return doc.documentElement.textContent || "";
    }

    for (const slide of slides) {
        const section = slide.data;
        const isTitleSlide = section.id === templateData.sections[0].id && !slide.id.includes('-part-');
        const settings = slideSettings[slide.id] || { frameId: 'none', frameThickness: 2 };
        const frame = FRAME_STYLES.find(f => f.id === settings.frameId) || FRAME_STYLES[0];
        const customStyle = slideStyles[slide.id];
        const slideLayout = customStyle?.layout || 'default';
        const tableData = customStyle?.tableData;

        let pptxSlide = pptx.addSlide();
        
        // Apply background
        if (customStyle?.background?.imageUrl) {
            pptxSlide.background = { data: customStyle.background.imageUrl };
        } else if (customStyle?.background?.color) {
            pptxSlide.background = { color: customStyle.background.color.replace('#', '') };
        } else if (gradientImage) {
            pptxSlide.background = { data: gradientImage.split(',')[1] };
        } else {
            pptxSlide.background = { color: isTitleSlide ? themePptx.primary : themePptx.secondary };
        }
        
        const titleTextColor = customStyle?.titleStyle?.color?.toString().replace('#', '') || (isTitleSlide ? themePptx.textOnPrimary : themePptx.accent);
        const contentTextColor = customStyle?.bodyStyle?.color?.toString().replace('#', '') || (isTitleSlide ? themePptx.textOnPrimary : themePptx.text);

        if (slideLayout === 'background-only') {
            if (customStyle?.textBoxes && customStyle.textBoxes.length > 0) {
                for (const textBox of customStyle.textBoxes) {
                    // Options for the text parts (color, size, etc.)
                    const textOptions: any = {};
                    const style = textBox.style;
                    if (style.color) textOptions.color = String(style.color).replace('#', '');
                    if (style.fontSize) textOptions.fontSize = parseInt(String(style.fontSize).replace(/\D/g, ''), 10);
                    if (style.fontWeight === 'bold') textOptions.bold = true;
                    if (style.fontFamily) textOptions.fontFace = style.fontFamily;
                    if (style.textShadow) {
                        const shadowMatch = String(style.textShadow).match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\)/);
                        if (shadowMatch) {
                            const r = parseInt(shadowMatch[1]).toString(16).padStart(2, '0');
                            const g = parseInt(shadowMatch[2]).toString(16).padStart(2, '0');
                            const b = parseInt(shadowMatch[3]).toString(16).padStart(2, '0');
                            textOptions.shadow = {
                                type: 'outer',
                                color: `${r}${g}${b}`,
                                blur: 3,
                                offset: 2,
                                angle: 45,
                                opacity: shadowMatch[4] ? parseFloat(shadowMatch[4]) : 0.7
                            };
                        }
                    }

                    // Options for the shape (position, size, alignment)
                    const shapeOptions: any = {
                        x: (textBox.x / 100) * slideW,
                        y: (textBox.y / 100) * slideH,
                        w: (textBox.width / 100) * slideW,
                        valign: 'top',
                    };
                    if (style.textAlign) shapeOptions.align = style.textAlign;

                    // Parse simple HTML (like <strong>) into rich text format for pptxgenjs
                    const textParts = textBox.text.split(/<\/?strong>/);
                    const richText = textParts.map((part, index) => ({
                        text: htmlDecode(part),
                        options: {
                            ...textOptions, // Inherit base styles
                            bold: (index % 2 === 1) || (textOptions.bold || false), // Be bold if it's a bold part or if the whole box is bold
                        }
                    })).filter(p => p.text); // Remove empty parts from split

                    if (richText.length > 0) {
                        pptxSlide.addText(richText, shapeOptions);
                    }
                }
            } else if (customStyle?.showDataOverlay) {
                // Add Title
                const titleOptions: any = { x: 0.5, y: 0.25, w: 4.5, h: 0.5, fontSize: 24, bold: true, color: titleTextColor };
                if (customStyle?.titleStyle) Object.assign(titleOptions, {
                    color: customStyle.titleStyle.color?.toString().replace('#', '') || titleOptions.color,
                    fontSize: parseInt(String(customStyle.titleStyle.fontSize).replace(/px|rem|em/g, ''), 10) || titleOptions.fontSize,
                    align: customStyle.titleStyle.textAlign || titleOptions.align,
                    bold: customStyle.titleStyle.fontWeight === 'bold',
                    fontFace: customStyle.titleStyle.fontFamily || titleOptions.fontFace,
                });
                pptxSlide.addText(slide.title, titleOptions);
        
                // Render content as a list, matching the default slide layout.
                let yPos = 1.25;
                const SLIDE_HEIGHT_LIMIT = slideH - 0.375;
                const contentFields = slide.data.fields.filter(f => f.type !== FieldType.PHOTOS);
        
                for (const field of contentFields) {
                    const valueText = _getFieldValueAsText(field, slide.data);
                    const fullText = `${field.label}: ${valueText}`;
                    
                    const FONT_SIZE = 14;
                    const CHARS_PER_LINE = 55; // Adjusted for w: 4.5
                    const LINE_HEIGHT = 0.22;
                    const linesInText = fullText.split('\n').reduce((acc, line) => acc + Math.ceil(line.length / CHARS_PER_LINE || 1), 0);
                    const estimatedHeight = linesInText * LINE_HEIGHT;
        
                    if (yPos + estimatedHeight > SLIDE_HEIGHT_LIMIT && contentFields.indexOf(field) > 0) break;
        
                    const bodyTextOptions: any = { x: 0.5, y: yPos, w: 4.5, h: estimatedHeight, fontSize: FONT_SIZE, color: contentTextColor, bullet: true, valign: 'top' };
                    if (customStyle?.bodyStyle) Object.assign(bodyTextOptions, {
                        color: customStyle.bodyStyle.color?.toString().replace('#', '') || bodyTextOptions.color,
                        fontSize: parseInt(String(customStyle.bodyStyle.fontSize).replace(/px|rem|em/g, ''), 10) || bodyTextOptions.fontSize,
                        align: customStyle.bodyStyle.textAlign || bodyTextOptions.align,
                        bold: customStyle.bodyStyle.fontWeight === 'bold',
                        fontFace: customStyle.bodyStyle.fontFamily || bodyTextOptions.fontFace,
                    });
                    
                    pptxSlide.addText([{ text: `${field.label}: `, options: { bold: true } }, { text: valueText }], bodyTextOptions);
                    yPos += estimatedHeight + 0.35;
                }
            }
        } else if (isTitleSlide) {
            pptxSlide.addText(templateData.name, { x: 0.5, y: slideH * 0.3, w: '90%', h: 1, fontSize: 36, bold: true, color: titleTextColor, align: 'center' });
            const churchNameField = section.fields.find(f => f.label.toLowerCase().includes('church name'));
            if (churchNameField) {
                pptxSlide.addText(String(churchNameField.value), { x: 0.5, y: slideH * 0.3 + 1, w: '90%', h: 1, fontSize: 24, color: titleTextColor, align: 'center' });
            }
        } else {
            // Content Slide Logic
            const titleOptions: any = { x: 0.5, y: 0.25, w: 4.5, h: 0.5, fontSize: 24, bold: true, color: titleTextColor };
            if (customStyle?.titleStyle) Object.assign(titleOptions, {
                color: customStyle.titleStyle.color?.toString().replace('#', '') || titleOptions.color,
                fontSize: parseInt(String(customStyle.titleStyle.fontSize).replace(/px|rem|em/g, ''), 10) || titleOptions.fontSize,
                align: customStyle.titleStyle.textAlign || titleOptions.align,
                bold: customStyle.titleStyle.fontWeight === 'bold',
                fontFace: customStyle.titleStyle.fontFamily || titleOptions.fontFace,
            });
            pptxSlide.addText(slide.title, titleOptions);

            const isWideTable = slideLayout === 'full-width-table';

            if (!isWideTable) {
                const imagesForSlide: string[] = [];
                if (allAiVisuals[slide.id]) imagesForSlide.push(allAiVisuals[slide.id]);
                section.fields.filter(f => f.type === FieldType.PHOTOS).forEach(f => {
                    ((f.value as Photo[]) || []).forEach(p => imagesForSlide.push(editedImages[p.id] || p.dataUrl));
                });
                await _addImagesToSlide(pptxSlide, imagesForSlide, frame, settings.frameThickness, slideH);
            }
            
            let yPos = 1.25;

            if ((slideLayout === 'full-width-table' || slideLayout === 'split-view-table') && tableData) {
                const pptxTableRows = [];
                // Header row
                pptxTableRows.push(tableData.headers.map(h => ({ text: h, options: { fill: themePptx.primary, color: themePptx.textOnPrimary, bold: true } })));
                // Data rows
                tableData.rows.forEach((row, rowIndex) => {
                    // Make rows plain by removing the fill color. The text color is inherited from tableOptions.
                    pptxTableRows.push(row.map(cell => ({ text: cell })));
                });
            
                const tableOptions = {
                    x: 0.5,
                    y: yPos,
                    w: isWideTable ? 9.0 : 4.5,
                    colW: Array(tableData.headers.length).fill((isWideTable ? 9.0 : 4.5) / tableData.headers.length),
                    border: { pt: 1, color: '666666' },
                    autoPage: true,
                    color: contentTextColor,
                };
                pptxSlide.addTable(pptxTableRows, tableOptions);

            } else {
                const SLIDE_HEIGHT_LIMIT = slideH - 0.375;
                const contentFields = section.fields.filter(f => f.type !== FieldType.PHOTOS);

                for (const field of contentFields) {
                    const valueText = _getFieldValueAsText(field, section);
                    const fullText = `${field.label}: ${valueText}`;
                    
                    const FONT_SIZE = 14;
                    const CHARS_PER_LINE = 55;
                    const LINE_HEIGHT = 0.22;
                    const linesInText = fullText.split('\n').reduce((acc, line) => acc + Math.ceil(line.length / CHARS_PER_LINE || 1), 0);
                    const estimatedHeight = linesInText * LINE_HEIGHT;

                    if (yPos + estimatedHeight > SLIDE_HEIGHT_LIMIT && contentFields.indexOf(field) > 0) {
                        pptxSlide = pptx.addSlide();
                        if (gradientImage) pptxSlide.background = { data: gradientImage.split(',')[1] };
                        else pptxSlide.background = { color: themePptx.secondary };
                        pptxSlide.addText(`${slide.title} (Continued)`, titleOptions);
                        if (!isWideTable) await _addImagesToSlide(pptxSlide, [], frame, settings.frameThickness, slideH);
                        yPos = 1.25;
                    }

                    const bodyTextOptions: any = { x: 0.5, y: yPos, w: 4.5, h: estimatedHeight, fontSize: FONT_SIZE, color: contentTextColor, bullet: true, valign: 'top' };
                    if (customStyle?.bodyStyle) Object.assign(bodyTextOptions, {
                        color: customStyle.bodyStyle.color?.toString().replace('#', '') || bodyTextOptions.color,
                        fontSize: parseInt(String(customStyle.bodyStyle.fontSize).replace(/px|rem|em/g, ''), 10) || bodyTextOptions.fontSize,
                        align: customStyle.bodyStyle.textAlign || bodyTextOptions.align,
                        bold: customStyle.bodyStyle.fontWeight === 'bold',
                        fontFace: customStyle.bodyStyle.fontFamily || bodyTextOptions.fontFace,
                    });
                    
                    pptxSlide.addText([{ text: `${field.label}: `, options: { bold: true } }, { text: valueText }], bodyTextOptions);
                    yPos += estimatedHeight + 0.35;
                }
            }
        }
    }
    const blob = await pptx.write('blob');
    await saveFile(blob, `${templateData.name}.pptx`);
};