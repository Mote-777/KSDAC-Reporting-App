import React, { useState, useEffect } from 'react';
// FIX: Add Photo and FieldType to import to resolve reference errors.
import { Template, PdfPreviewState, Photo, FieldType } from '../types';
import { generatePdf } from '../services/pdfService';
import { PreviewState } from '../App';
import { applyFrameAndGetBase64 } from '../services/imageService';
import SectionPreview from './pdf/SectionPreview';
import PdfSidebar from './pdf/PdfSidebar';
import { FRAME_STYLES } from '../constants';

interface PdfPreviewProps {
  templateData: Template;
  onBack: () => void;
  previewState: PreviewState;
  pdfPreviewState: PdfPreviewState;
  setPdfPreviewState: (state: PdfPreviewState | ((prevState: PdfPreviewState) => PdfPreviewState)) => void;
  setLoadingState: (state: { isLoading: boolean; message: string; }) => void;
}

const PdfPreview: React.FC<PdfPreviewProps> = ({ templateData, onBack, previewState, pdfPreviewState, setPdfPreviewState, setLoadingState }) => {
    const [isGenerating, setIsGenerating] = useState(false);
    const [framedPhotos, setFramedPhotos] = useState<Record<string, string>>({});
    const [isFraming, setIsFraming] = useState(false);

    const { activeTheme, activeFrameId, frameThickness } = pdfPreviewState;
    // FIX: FRAME_STYLES was not defined, it is now imported.
    const activeFrame = FRAME_STYLES.find(f => f.id === activeFrameId) || FRAME_STYLES[0];

    useEffect(() => {
        const generateFramedPreviews = async () => {
            if (!templateData) return;
            setIsFraming(true);
            const newFramedPhotos: Record<string, string> = {};
            // FIX: Photo and FieldType types were not defined, they are now imported.
            const allPhotos: Photo[] = templateData.sections.flatMap(section => 
                section.fields
                    .filter(f => f.type === FieldType.PHOTOS)
                    .flatMap(f => f.value as Photo[])
            );

            for (const photo of allPhotos) {
                const originalUrl = previewState.editedImages[photo.id] || photo.dataUrl;
                const framedUrl = await applyFrameAndGetBase64(originalUrl, activeFrame, frameThickness, 500);
                newFramedPhotos[photo.id] = framedUrl;
            }
            setFramedPhotos(newFramedPhotos);
            setIsFraming(false);
        };

        generateFramedPreviews();
    }, [activeFrame, frameThickness, templateData, previewState.editedImages]);

    const handleGeneratePdf = async () => {
        setIsGenerating(true);
        setLoadingState({ isLoading: true, message: 'Generating PDF...' });
        try {
            await generatePdf(templateData, activeTheme, activeFrame, frameThickness, previewState.editedImages);
        } catch (error) {
            console.error("Failed to generate PDF:", error);
            alert("Sorry, there was an error generating the PDF file.");
        } finally {
            setIsGenerating(false);
            setLoadingState({ isLoading: false, message: '' });
        }
    };

    return (
        <div className="flex flex-col lg:flex-row lg:h-[calc(100vh-120px)] bg-white dark:bg-slate-800 rounded-xl shadow-2xl lg:overflow-hidden">
            {/* Main Content */}
            <div className="flex-1 p-6 lg:overflow-y-auto">
                <h1 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-6">{templateData.name} - PDF Preview</h1>
                <div className="bg-white p-6 rounded-lg shadow-inner">
                    {templateData.sections.slice(1).map(section => (
                        <SectionPreview
                            key={section.id}
                            section={section}
                            theme={activeTheme}
                            framedPhotos={framedPhotos}
                            isFraming={isFraming}
                        />
                    ))}
                </div>
            </div>

            {/* Sidebar */}
            <PdfSidebar 
                pdfPreviewState={pdfPreviewState}
                setPdfPreviewState={setPdfPreviewState}
                isGenerating={isGenerating}
                onGeneratePdf={handleGeneratePdf}
                onBack={onBack}
            />
        </div>
    );
};

export default PdfPreview;