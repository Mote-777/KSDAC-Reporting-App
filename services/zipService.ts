import { Template, Photo, FieldType } from '../types';

declare var JSZip: any;
declare var saveAs: any;

const extractBase64Parts = (dataUrl: string): { mimeType: string, base64: string } | null => {
    const match = dataUrl.match(/^data:(.+);base64,(.+)$/);
    if (!match) return null;
    return { mimeType: match[1], base64: match[2] };
};

export const exportToZip = async (
    template: Template,
    aiImages: Record<string, string>,
    editedImages: Record<string, string>
): Promise<{ zipBlob: Blob, defaultFileName: string }> => {
    const zip = new JSZip();
    const imagesFolder = zip.folder('images');
    if (!imagesFolder) throw new Error("Could not create images folder in zip.");

    const jsonReport: any = {
        template: JSON.parse(JSON.stringify(template)), // deep copy
        aiImages: {},
        editedImages: {},
    };

    // Process uploaded photos from the template
    for (const section of jsonReport.template.sections) {
        for (const field of section.fields) {
            if (field.type === FieldType.PHOTOS) {
                for (const photo of field.value as Photo[]) {
                    const parts = extractBase64Parts(photo.dataUrl);
                    if (parts) {
                        const fileName = `photo_${photo.id.replace(/[^a-zA-Z0-9]/g, '_')}.png`;
                        imagesFolder.file(fileName, parts.base64, { base64: true });
                        (photo as any).fileName = fileName;
                        delete (photo as any).dataUrl;
                    }
                }
            }
        }
    }

    // Process AI-generated images
    for (const slideId in aiImages) {
        const parts = extractBase64Parts(aiImages[slideId]);
        if (parts) {
            const fileName = `ai_${slideId.replace(/[^a-zA-Z0-9]/g, '_')}.png`;
            imagesFolder.file(fileName, parts.base64, { base64: true });
            jsonReport.aiImages[slideId] = fileName;
        }
    }

    // Process edited images
    for (const photoId in editedImages) {
        const parts = extractBase64Parts(editedImages[photoId]);
        if (parts) {
            const fileName = `edited_${photoId.replace(/[^a-zA-Z0-9]/g, '_')}.png`;
            imagesFolder.file(fileName, parts.base64, { base64: true });
            jsonReport.editedImages[photoId] = fileName;
        }
    }

    zip.file('report.json', JSON.stringify(jsonReport, null, 2));

    const zipBlob = await zip.generateAsync({ type: 'blob' });
    const defaultFileName = `${template.name.replace(/\s/g, '_')}_${new Date().toISOString().split('T')[0]}.zip`;

    return { zipBlob, defaultFileName };
};


export const importFromZip = async (zipFile: File): Promise<{
    templateData: Template;
    aiImages: Record<string, string>;
    editedImages: Record<string, string>;
}> => {
    const zip = await JSZip.loadAsync(zipFile);
    const reportFile = zip.file('report.json');
    if (!reportFile) {
        throw new Error('Invalid report file: report.json not found.');
    }

    const reportContent = await reportFile.async('string');
    const reportJson = JSON.parse(reportContent);
    const templateData: Template = reportJson.template;

    const imagesFolder = zip.folder('images');
    if (!imagesFolder) {
        throw new Error('Invalid report file: images folder not found.');
    }

    const loadImage = async (fileName: string): Promise<string> => {
        const imageFile = imagesFolder.file(fileName);
        if (!imageFile) return '';
        const base64Content = await imageFile.async('base64');
        const mimeType = fileName.endsWith('.png') ? 'image/png' : 'image/jpeg';
        return `data:${mimeType};base64,${base64Content}`;
    };

    // Rehydrate uploaded photos in the template
    for (const section of templateData.sections) {
        for (const field of section.fields) {
            if (field.type === FieldType.PHOTOS) {
                for (const photo of field.value as any[]) {
                    if (photo.fileName) {
                        photo.dataUrl = await loadImage(photo.fileName);
                        delete photo.fileName;
                    }
                }
            }
        }
    }
    
    // Rehydrate AI images
    const aiImages: Record<string, string> = {};
    for (const slideId in reportJson.aiImages) {
        aiImages[slideId] = await loadImage(reportJson.aiImages[slideId]);
    }

    // Rehydrate edited images
    const editedImages: Record<string, string> = {};
    for (const photoId in reportJson.editedImages) {
        editedImages[photoId] = await loadImage(reportJson.editedImages[photoId]);
    }

    return { templateData, aiImages, editedImages };
};
