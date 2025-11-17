import React, { useState, useMemo, useCallback, useEffect } from 'react';
import { Template, Section, Slide, Field, FieldType, Photo, ChartData, SlideStyle, TextBox } from '../types';
import Sidebar from './Sidebar';
import SlideEditor from './SlideEditor';
import { generatePowerPoint } from '../services/powerpointService';
import { FRAME_STYLES } from '../constants';
import { generateImageWithGemini, editImageWithGemini, editImageWithMask } from '../services/geminiService';
import { generateChartAsBase64 } from '../services/chartService';
import { PreviewState } from '../App';
import SlideThumbnailList from './SlideThumbnailList';
import { ChevronLeftIcon, ChevronRightIcon } from './icons/SidebarIcons';
import Modal from './Modal';

interface PresentationPreviewProps {
  templateData: Template;
  onBack: () => void;
  previewState: PreviewState;
  setPreviewState: (state: PreviewState | ((prevState: PreviewState) => PreviewState)) => void;
  setLoadingState: (state: { isLoading: boolean; message: string; }) => void;
}

const MAX_PHOTOS_PER_SLIDE = 4;

const serializeSlideDataForPrompt = (slide: Slide): string => {
    if (!slide || !slide.data) return 'No data available for this slide.';

    const section = slide.data;
    const allFields = section.fields;
    let output = '';

    const processFieldsAsList = (fields: Field[]) => {
        return fields
            .filter(f => f.type !== FieldType.PHOTOS && f.type !== FieldType.SUBHEADER)
            .map(field => {
                let valueText = String(field.value);
                if (field.notes) {
                    valueText += ` (${field.notes})`;
                }
                return `* ${field.label}: ${valueText}`;
            }).join('\n');
    };

    const processFieldsAsTable = (fields: Field[], columns: string[]) => {
        const contentFields = fields.filter(f => f.type !== FieldType.PHOTOS && f.type !== FieldType.SUBHEADER);
        if (contentFields.length === 0) return '';
        const headers = columns.join(' | ');
        const separator = columns.map(() => '---').join(' | ');
        const rows = contentFields.map(field => {
            const rowData: string[] = [];
            rowData.push(field.label);
            if (columns.length > 1) {
                rowData.push(String(field.value));
            }
            const notes = field.notes ? field.notes.split(',') : [];
            for (let i = rowData.length; i < columns.length; i++) {
                rowData.push(notes[i - rowData.length]?.trim() || '');
            }
            return rowData.join(' | ');
        }).join('\n');
        return `${headers}\n${separator}\n${rows}\n`;
    };

    let currentFields: Field[] = [];
    let currentSubheader: Field | null = null;
    
    const processChunk = () => {
        if (currentSubheader) {
            output += `\n### ${currentSubheader.label}\n`;
            if (currentSubheader.isTable && currentSubheader.columns) {
                output += processFieldsAsTable(currentFields, currentSubheader.columns);
            } else {
                output += processFieldsAsList(currentFields) + '\n';
            }
        } else if (currentFields.length > 0) { // Fields before any subheader
            if (section.isTable && section.columns) {
                output += `Data is in a table format:\n`;
                output += processFieldsAsTable(currentFields, section.columns);
            } else {
                output += processFieldsAsList(currentFields) + '\n';
            }
        }
    };

    for (const field of allFields) {
        if (field.type === FieldType.SUBHEADER) {
            processChunk(); // process previous chunk
            currentSubheader = field;
            currentFields = [];
        } else {
            currentFields.push(field);
        }
    }
    processChunk(); // process the last chunk

    return output.trim();
};

const ErrorMessageWithLink: React.FC<{ message: string }> = ({ message }) => {
  const urlRegex = /(https?:\/\/[^\s]+)/g;
  const parts = message.split(urlRegex);

  return (
    <p className="text-slate-600 dark:text-slate-300">
      {parts.map((part, index) => {
        if (part.match(urlRegex)) {
          return (
            <a 
              key={index} 
              href={part} 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-sky-600 dark:text-sky-400 hover:underline"
            >
              {part}
            </a>
          );
        }
        return part;
      })}
    </p>
  );
};

const PresentationPreview: React.FC<PresentationPreviewProps> = ({ 
    templateData, onBack, previewState, setPreviewState, setLoadingState
}) => {
  const { 
    aiGeneratedImages, aiGeneratedCharts, editedImages, 
    activeTheme, slideSettings, slideStyles, isFullDetail, activeBranding,
    generateFromSummary
  } = previewState;
  
  const [activeStyle, setActiveStyle] = useState('Photorealistic');
  const [activePhotoIndices, setActivePhotoIndices] = useState<Record<string, number>>({});
  const [isGenerating, setIsGenerating] = useState<Record<string, boolean>>({});
  const [isGeneratingPPT, setIsGeneratingPPT] = useState(false);
  const [isLeftSidebarVisible, setIsLeftSidebarVisible] = useState(true);
  const [isRightSidebarVisible, setIsRightSidebarVisible] = useState(true);
  const [errorModal, setErrorModal] = useState({ isOpen: false, message: '' });

  const slides = useMemo<Slide[]>(() => {
    const generatedSlides: Slide[] = [];

    templateData.sections.forEach(section => {
        const activityUnits: Field[][] = [];
        const mainFields = section.fields.filter(f => f.type !== FieldType.PHOTOS);
        
        mainFields.forEach(mainField => {
            const unit = [mainField];
            const photoField = section.fields.find(f => f.id === `${mainField.id}-photos`);
            if (photoField) {
                unit.push(photoField);
            }
            activityUnits.push(unit);
        });

        section.fields.forEach(field => {
            if (field.type === FieldType.PHOTOS && !field.id.endsWith('-photos')) {
                activityUnits.push([field]);
            }
        });

        if (activityUnits.length === 0 && section.id !== templateData.sections[0].id) {
            return;
        }
        
        if (section.id === templateData.sections[0].id) {
            const titleSectionData = JSON.parse(JSON.stringify(section));
            if (templateData.id === 'branch-church-report') {
                const generalInfoSection = templateData.sections.find(s => s.id === 'bc-s1-general-info');
                if (generalInfoSection) {
                    const branchChurchNameFromForm = generalInfoSection.fields.find(f => f.id === 'bc-f1-church-name');
                    if (branchChurchNameFromForm) {
                        const titleSlideChurchNameField = titleSectionData.fields.find((f: Field) => f.id === 'bc-f0-branch-church-name-header');
                        if (titleSlideChurchNameField) {
                            titleSlideChurchNameField.value = branchChurchNameFromForm.value;
                        }
                    }
                }
            }
            generatedSlides.push({ id: section.id, title: section.title, data: titleSectionData });
            return;
        }

        let currentSlideUnits: Field[][] = [];
        let currentPhotoCount = 0;

        const finalizeSlide = () => {
            if (currentSlideUnits.length > 0) {
                const fieldsForSlide = currentSlideUnits.flat();
                const existingParts = generatedSlides.filter(s => s.id.startsWith(section.id)).length;
                const isMultiPart = existingParts > 0 || activityUnits.length > currentSlideUnits.length;
                
                const partNumber = existingParts + 1;
                const slideId = isMultiPart ? `${section.id}-part-${partNumber}` : section.id;
                const slideTitle = isMultiPart ? `${section.title} (Part ${partNumber})` : section.title;
                
                generatedSlides.push({
                    id: slideId,
                    title: slideTitle,
                    data: { ...section, fields: fieldsForSlide },
                });
            }
        };

        activityUnits.forEach(unit => {
            const photoFieldInUnit = unit.find(f => f.type === FieldType.PHOTOS);
            const photosInUnit = photoFieldInUnit ? (photoFieldInUnit.value as Photo[]).length : 0;

            if (currentSlideUnits.length > 0 && (currentPhotoCount + photosInUnit > MAX_PHOTOS_PER_SLIDE)) {
                finalizeSlide();
                currentSlideUnits = [unit];
                currentPhotoCount = photosInUnit;
            } else {
                currentSlideUnits.push(unit);
                currentPhotoCount += photosInUnit;
            }
        });

        finalizeSlide();
    });

    return generatedSlides;
}, [templateData]);

  const [selectedSlideId, setSelectedSlideId] = useState<string>(slides.length > 0 ? slides[0].id : '');

  useEffect(() => {
    setPreviewState(prev => {
        const newSettings = { ...prev.slideSettings };
        let changed = false;
        slides.forEach(slide => {
            if (!newSettings[slide.id]) {
                newSettings[slide.id] = { frameId: 'none', frameThickness: 2 };
                changed = true;
            }
        });
        return changed ? { ...prev, slideSettings: newSettings } : prev;
    });
}, [slides, setPreviewState]);


  useEffect(() => {
    if (slides.length > 0 && !slides.find(s => s.id === selectedSlideId)) {
        setSelectedSlideId(slides[0].id);
    }
  }, [slides, selectedSlideId]);

  const selectedSlide = useMemo(() => {
    return slides.find(s => s.id === selectedSlideId);
  }, [selectedSlideId, slides]);

  const handleToggleDataOverlay = useCallback((slideId: string) => {
    setPreviewState(prev => {
        const newStyles = { ...prev.slideStyles };
        const currentStyle = newStyles[slideId] || {};
        newStyles[slideId] = {
            ...currentStyle,
            showDataOverlay: !currentStyle.showDataOverlay,
        };
        return { ...prev, slideStyles: newStyles };
    });
  }, [setPreviewState]);

  const handleToggleTextEditingMode = useCallback((slideId: string, initialTextBoxes?: TextBox[]) => {
    setPreviewState(prev => {
        const newStyles = { ...prev.slideStyles };
        const currentStyle = newStyles[slideId] || {};
        const isCurrentlyEditing = !!currentStyle.isTextEditingMode;

        // If we are entering edit mode and initial text boxes are provided, set them
        const textBoxes = !isCurrentlyEditing && initialTextBoxes ? initialTextBoxes : currentStyle.textBoxes;

        newStyles[slideId] = {
            ...currentStyle,
            isTextEditingMode: !isCurrentlyEditing,
            showDataOverlay: isCurrentlyEditing ? currentStyle.showDataOverlay : false,
            textBoxes: textBoxes,
        };
        return { ...prev, slideStyles: newStyles };
    });
  }, [setPreviewState]);

  const handleSetTextBoxes = useCallback((slideId: string, textBoxes: TextBox[]) => {
      setPreviewState(prev => {
          const newStyles = { ...prev.slideStyles };
          const currentStyle = newStyles[slideId] || {};
          newStyles[slideId] = { ...currentStyle, textBoxes };
          return { ...prev, slideStyles: newStyles };
      });
  }, [setPreviewState]);


  const handleChartUpdate = useCallback(async (slideId: string, config: ChartData) => {
      setIsGenerating(prev => ({...prev, [slideId]: true}));
      try {
          const chartImageBase64 = await generateChartAsBase64(config);
          if (chartImageBase64) {
              setPreviewState(prev => {
                  const newAiImages = { ...prev.aiGeneratedImages };
                  delete newAiImages[slideId];
                  return { 
                    ...prev,
                    aiGeneratedCharts: { ...prev.aiGeneratedCharts, [slideId]: { data: chartImageBase64, config } },
                    aiGeneratedImages: newAiImages,
                  }
              });
          }
      } catch (error) {
          console.error("Error updating chart:", error);
           setErrorModal({ isOpen: true, message: 'Failed to generate the chart. Please try again.' });
      } finally {
          setIsGenerating(prev => ({...prev, [slideId]: false}));
      }
  }, [setPreviewState]);

    const handleGenerateMaskedImage = useCallback(async (slideId: string, prompt: string, mask: string, options: { photoToEditId?: string }) => {
        const slide = slides.find(s => s.id === slideId);
        if (!slide) return;
        
        setIsGenerating(prev => ({ ...prev, [slideId]: true }));
        try {
            let imageToEditDataUrl: string | undefined = undefined;
            let editSource: 'photo' | 'ai-content' | 'background' = 'photo';
            const { photoToEditId } = options;
    
            if (photoToEditId) {
                const allPhotoFields = slide.data.fields.filter(f => f.type === FieldType.PHOTOS);
                let photo: Photo | undefined;
                for (const field of allPhotoFields) {
                    photo = (field.value as Photo[]).find(p => p.id === photoToEditId);
                    if (photo) break;
                }
                if (photo) {
                    imageToEditDataUrl = editedImages[photo.id] || photo.dataUrl;
                    editSource = 'photo';
                }
            } else if (aiGeneratedImages[slideId]) {
                imageToEditDataUrl = aiGeneratedImages[slideId];
                editSource = 'ai-content';
            } else if (slideStyles[slideId]?.background?.imageUrl) {
                imageToEditDataUrl = slideStyles[slideId].background.imageUrl;
                editSource = 'background';
            }
    
            if (!imageToEditDataUrl) {
                throw new Error("Could not find an image to apply the masked edit to.");
            }
    
            const imageUrl = await editImageWithMask(imageToEditDataUrl, prompt, mask);
    
            if (editSource === 'photo' && photoToEditId) {
                setPreviewState(prev => ({ ...prev, editedImages: { ...prev.editedImages, [photoToEditId]: imageUrl } }));
            } else if (editSource === 'ai-content') {
                setPreviewState(prev => ({...prev, aiGeneratedImages: { ...prev.aiGeneratedImages, [slideId]: imageUrl }}));
            } else if (editSource === 'background') {
                setPreviewState(prev => {
                    const newStyles = { ...prev.slideStyles };
                    newStyles[slideId] = {
                        ...newStyles[slideId],
                        background: { ...(newStyles[slideId]?.background), imageUrl: imageUrl }
                    };
                    return { ...prev, slideStyles: newStyles };
                });
            }
    
        } catch (error: any) {
            console.error("Error during masked image editing:", error);
            setErrorModal({ isOpen: true, message: error.message || 'An unexpected error occurred during the edit.' });
        } finally {
            setIsGenerating(prev => ({ ...prev, [slideId]: false }));
        }
    }, [slides, aiGeneratedImages, editedImages, slideStyles, setPreviewState]);
  
  const handleGenerateImage = useCallback(async (
    slideId: string, 
    prompt: string, 
    options: { 
        photoToEditId?: string; 
        source?: string; 
        style?: string; 
        aspectRatio?: '16:9' | '1:1' | '9:16' | '4:3' | '3:4'; 
    } = {}
) => {
    const slide = slides.find(s => s.id === slideId);
    if (!slide) return;
    
    const { photoToEditId, source, style, aspectRatio: chatAspectRatio } = options;
    const currentSlideStyle = slideStyles[slideId];

    setIsGenerating(prev => ({...prev, [slideId]: true}));
    try {
        let imageUrl = '';
        const isEdit = prompt.startsWith('EDIT::');
        const editPrompt = isEdit ? prompt.substring(6) : prompt;

        if (isEdit) {
            let imageToEditDataUrl: string | undefined = undefined;
            let editSource: 'background' | 'content' | 'photo' | 'none' = 'none';
            let photo: Photo | undefined;

            if (photoToEditId) {
                const allPhotoFields = slide.data.fields.filter(f => f.type === FieldType.PHOTOS);
                for (const field of allPhotoFields) {
                    photo = (field.value as Photo[]).find(p => p.id === photoToEditId);
                    if (photo) break;
                }
                if (photo) {
                    imageToEditDataUrl = editedImages[photo.id] || photo.dataUrl;
                    editSource = 'photo';
                }
            } else {
                imageToEditDataUrl = aiGeneratedImages[slideId];
                if (imageToEditDataUrl) {
                    editSource = 'content';
                } else {
                    const slideBG = slideStyles[slideId]?.background?.imageUrl;
                    if (slideBG) {
                        imageToEditDataUrl = slideBG;
                        editSource = 'background';
                    }
                }
            }

            if (imageToEditDataUrl) {
                imageUrl = await editImageWithGemini(imageToEditDataUrl, editPrompt);
                
                if (editSource === 'photo' && photoToEditId) {
                    setPreviewState(prev => ({ ...prev, editedImages: { ...prev.editedImages, [photoToEditId]: imageUrl } }));
                } else if (editSource === 'background') {
                    setPreviewState(prev => {
                        const newStyles = { ...prev.slideStyles };
                        newStyles[slideId] = {
                            ...newStyles[slideId],
                            background: { ...(newStyles[slideId]?.background), imageUrl: imageUrl }
                        };
                        return { ...prev, slideStyles: newStyles };
                    });
                } else if (editSource === 'content') {
                     setPreviewState(prev => {
                        const newCharts = { ...prev.aiGeneratedCharts };
                        delete newCharts[slideId];
                        return { 
                            ...prev,
                            aiGeneratedImages: { ...prev.aiGeneratedImages, [slideId]: imageUrl },
                            aiGeneratedCharts: newCharts,
                        };
                    });
                }
            } else {
                console.warn("Edit requested but no image found for slide/photo:", slideId, photoToEditId);
                setErrorModal({ isOpen: true, message: 'No image is available to edit. Please generate an image first or select an uploaded photo.' });
                return;
            }
        } else {
            // New Image Generation Logic
            if (isFullDetail || currentSlideStyle?.layout === 'background-only') {
                 let fullDetailPrompt: string;
                 if (generateFromSummary) {
                    fullDetailPrompt = `Create a single, visually rich background image for a presentation slide about "${slide.title}". The image should be an artistic representation of the slide's main theme or summary. The image must have a widescreen 16:9 aspect ratio.\nIMPORTANT: Do not include any readable text on the image, especially not the names of the styles.\nThe image should have a "${activeBranding}" branding feel and be in a "${activeStyle}" visual style. The image should be suitable as a full-slide background.`;
                 } else {
                    const slideDataText = serializeSlideDataForPrompt(slide);
                    fullDetailPrompt = `Create a single, visually rich background image for a presentation slide about "${slide.title}". The image must be an artistic representation or infographic of the following data:\n${slideDataText}\nWhere there are too many details, only generate the major details. Otherwise try to capture as many details as possible. The image must have a widescreen 16:9 aspect ratio.\nIMPORTANT: Do not include any readable text on the image, especially not the names of the styles.\nThe image should have a "${activeBranding}" branding feel and be in a "${activeStyle}" visual style. The image should be suitable as a full-slide background.`;
                 }
                 const pptAspectRatio = (localStorage.getItem('pptAspectRatio') || '16:9') as '16:9' | '4:3' | '1:1';
                 imageUrl = await generateImageWithGemini(fullDetailPrompt, '', pptAspectRatio);

                setPreviewState(prev => {
                    const newStyles = { ...prev.slideStyles };
                    newStyles[slideId] = {
                        ...newStyles[slideId],
                        layout: 'background-only',
                        background: { imageUrl },
                        tableData: undefined,
                        showDataOverlay: false 
                    };
                    const newCharts = { ...prev.aiGeneratedCharts };
                    delete newCharts[slideId];
                    const newImages = { ...prev.aiGeneratedImages };
                    delete newImages[slideId];
                    
                    return {
                        ...prev,
                        slideStyles: newStyles,
                        aiGeneratedCharts: newCharts,
                        aiGeneratedImages: newImages
                    };
                });
                return;
            }

            const finalAspectRatio = chatAspectRatio || '9:16';
            const finalStyle = style || activeStyle;
            
            let finalPrompt = prompt;
            if (source === 'generate-with-ai-button') {
                 if (generateFromSummary) {
                    finalPrompt = `Create a single, smart, and thematic image for a presentation slide based on its title and summary.
Slide Title: "${slide.title}"
The image should visually and intelligently represent the core theme of the slide.
IMPORTANT: Do not write any text on the image, including the style names.
The image should have a "${activeBranding}" branding feel and be in a "${finalStyle}" visual style.`;
                 } else {
                    const slideDataText = serializeSlideDataForPrompt(slide);
                    finalPrompt = `Create a single, smart, and structurally representative image for a presentation slide.
Slide Title: "${slide.title}"
Slide Content:
${slideDataText}

The image should visually and intelligently represent all the key data points, headers, and sub-headers on the slide.
IMPORTANT: Do not write any text on the image, including the style names.
The image should have a "${activeBranding}" branding feel and be in a "${finalStyle}" visual style.`;
                 }
            }

            imageUrl = await generateImageWithGemini(finalPrompt, '', finalAspectRatio);

            setPreviewState(prev => {
                const newCharts = { ...prev.aiGeneratedCharts };
                delete newCharts[slideId];
                return { 
                    ...prev,
                    aiGeneratedImages: { ...prev.aiGeneratedImages, [slideId]: imageUrl },
                    aiGeneratedCharts: newCharts,
                };
            });
        }
      } catch (error: any) {
          console.error("Error during image generation/editing:", error);
          setErrorModal({ isOpen: true, message: error.message || 'An unexpected error occurred. Please try again.' });
      } finally {
          setIsGenerating(prev => ({...prev, [slideId]: false}));
      }
  }, [activeStyle, slides, aiGeneratedImages, editedImages, setPreviewState, slideStyles, isFullDetail, activeBranding, generateFromSummary]);

  const handleStyleSlide = useCallback(async (slideId: string, style: { backgroundColor?: string; pattern?: string; backgroundImagePrompt?: string }) => {
    if (style.backgroundImagePrompt) {
      setIsGenerating(prev => ({ ...prev, [slideId]: true }));
      try {
        const imageUrl = await generateImageWithGemini(style.backgroundImagePrompt, 'background texture', '16:9');
        setPreviewState(prev => ({
          ...prev,
          slideStyles: {
            ...prev.slideStyles,
            [slideId]: {
              ...prev.slideStyles[slideId],
              background: { imageUrl }
            }
          }
        }));
      } catch (error: any) {
          console.error("Error generating background image:", error);
          setErrorModal({ isOpen: true, message: error.message || 'Failed to generate background image.' });
      } finally {
        setIsGenerating(prev => ({ ...prev, [slideId]: false }));
      }
    } else {
       setPreviewState(prev => ({
        ...prev,
        slideStyles: {
          ...prev.slideStyles,
          [slideId]: {
            ...prev.slideStyles[slideId],
            background: {
              color: style.backgroundColor,
              pattern: style.pattern,
            }
          }
        }
      }));
    }
  }, [setPreviewState]);

  const handleStyleText = useCallback((slideId: string, style: { target: 'title' | 'body'; fontFamily?: string; fontSize?: string; color?: string; textAlign?: 'left' | 'center' | 'right' | 'justify'; fontWeight?: string; }) => {
    const { target, ...textStyles } = style;
    const styleKey = target === 'title' ? 'titleStyle' : 'bodyStyle';

    const validStyles = Object.fromEntries(Object.entries(textStyles).filter(([_, v]) => v !== undefined));

    setPreviewState(prev => ({
      ...prev,
      slideStyles: {
        ...prev.slideStyles,
        [slideId]: {
          ...prev.slideStyles[slideId],
          [styleKey]: {
            ...(prev.slideStyles[slideId]?.[styleKey] || {}),
            ...validStyles,
          }
        }
      }
    }));
  }, [setPreviewState]);
  
  const handleFormatAsTable = useCallback((slideId: string, tableData: { headers: string[], rows: string[][] }, isWide: boolean) => {
    setPreviewState(prev => {
        const newStyles = { ...prev.slideStyles };
        const currentStyle = newStyles[slideId] || {};
        newStyles[slideId] = {
            ...currentStyle,
            layout: isWide ? 'full-width-table' : 'split-view-table',
            tableData: tableData,
        };
        return { ...prev, slideStyles: newStyles };
    });
}, [setPreviewState]);

  const handleGeneratePPT = async () => {
    setIsGeneratingPPT(true);
    setLoadingState({ isLoading: true, message: 'Generating PowerPoint...' });
    try {
        await generatePowerPoint(templateData, slides, aiGeneratedImages, aiGeneratedCharts, editedImages, activeTheme, slideSettings, slideStyles);
    } catch (error: any) {
        console.error("Failed to generate PowerPoint presentation:", error);
        setErrorModal({ isOpen: true, message: `Failed to generate PowerPoint presentation:\n${error.message}` });
    } finally {
        setIsGeneratingPPT(false);
        setLoadingState({ isLoading: false, message: '' });
    }
  };
  
  const uploadedPhotos = useMemo(() => {
    if (!selectedSlide) return [];
    const allPhotos: Photo[] = [];
    const photoFields = selectedSlide.data.fields.filter(f => f.type === FieldType.PHOTOS);
    for(const field of photoFields) {
        const photosInField = (field.value as Photo[]) || [];
        allPhotos.push(...photosInField);
    }
    return allPhotos;
  }, [selectedSlide]);

  const activePhotoIndex = activePhotoIndices[selectedSlideId] ?? 0;

  const handleActivePhotoIndexChange = (index: number) => {
      setActivePhotoIndices(prev => ({ ...prev, [selectedSlideId]: index }));
  };
  
  const handleThemeChange = (theme: any) => {
    setPreviewState(prev => ({...prev, activeTheme: theme }));
  }

  const handleFrameChange = (frameId: string) => {
    if (!selectedSlideId) return;
    setPreviewState(prev => ({
        ...prev,
        slideSettings: {
            ...prev.slideSettings,
            [selectedSlideId]: { ...(prev.slideSettings[selectedSlideId] || { frameId: 'none', frameThickness: 2 }), frameId }
        }
    }));
  };

  const handleThicknessChange = (thickness: number) => {
      if (!selectedSlideId) return;
      setPreviewState(prev => ({
          ...prev,
          slideSettings: {
              ...prev.slideSettings,
              [selectedSlideId]: { ...(prev.slideSettings[selectedSlideId] || { frameId: 'none', frameThickness: 2 }), frameThickness: thickness }
          }
      }));
  };

  const handleApplyFrameToAll = () => {
      const sourceFrameId = slideSettings[selectedSlideId]?.frameId;
      if (sourceFrameId === undefined) return;
      setPreviewState(prev => {
          const newSettings = { ...prev.slideSettings };
          slides.forEach(slide => {
              newSettings[slide.id] = { ...(newSettings[slide.id] || { frameId: 'none', frameThickness: 2 }), frameId: sourceFrameId };
          });
          return {...prev, slideSettings: newSettings};
      });
  };

  const handleSetGenerateFromSummary = (value: boolean) => {
    setPreviewState(prev => ({ ...prev, generateFromSummary: value }));
  };

  const currentSlideSettings = slideSettings[selectedSlideId] || { frameId: 'none', frameThickness: 2 };
  const currentFrame = FRAME_STYLES.find(f => f.id === currentSlideSettings.frameId) || FRAME_STYLES[0];

  return (
    <div className="flex flex-col lg:flex-row lg:h-[calc(100vh-120px)] bg-white dark:bg-slate-800 rounded-xl shadow-2xl lg:overflow-hidden relative pb-24 lg:pb-0">
      <Modal
        isOpen={errorModal.isOpen}
        onClose={() => setErrorModal({ isOpen: false, message: '' })}
        title="An Error Occurred"
      >
        <ErrorMessageWithLink message={errorModal.message} />
      </Modal>

      {/* LEFT SIDEBAR WRAPPER */}
      <div className="relative flex-shrink-0">
        <div className={`transition-all duration-300 ease-in-out ${isLeftSidebarVisible ? 'w-full lg:w-auto' : 'w-0'} overflow-hidden`}>
          <SlideThumbnailList
            slides={slides}
            selectedSlideId={selectedSlideId}
            onSelectSlide={setSelectedSlideId}
          />
        </div>
        <button
          onClick={() => setIsLeftSidebarVisible(v => !v)}
          className="hidden lg:flex absolute top-1/2 -right-3 -translate-y-1/2 z-20 bg-slate-200 dark:bg-slate-700 hover:bg-sky-500 text-slate-600 dark:text-slate-300 hover:text-white rounded-full h-6 w-6 items-center justify-center shadow-md transition-transform hover:scale-110"
          title={isLeftSidebarVisible ? 'Collapse Sidebar' : 'Expand Sidebar'}
        >
          {isLeftSidebarVisible ? <ChevronLeftIcon /> : <ChevronRightIcon />}
        </button>
      </div>

      {/* Main Slide Editor */}
      <div className="flex-1 p-4 sm:p-6 lg:overflow-y-auto min-w-0 order-first lg:order-none">
        {selectedSlide && (
          <SlideEditor 
            key={selectedSlide.id}
            slide={selectedSlide} 
            theme={activeTheme}
            frame={currentFrame}
            frameThickness={currentSlideSettings.frameThickness}
            isTitleSlide={selectedSlide.data.id === templateData.sections[0].id && !selectedSlide.id.includes('-part-')}
            aiImage={aiGeneratedImages[selectedSlide.id]}
            aiChart={aiGeneratedCharts[selectedSlide.id]}
            uploadedPhotos={uploadedPhotos}
            activePhotoIndex={activePhotoIndex}
            editedImages={editedImages}
            onActivePhotoIndexChange={handleActivePhotoIndexChange}
            isGeneratingImage={isGenerating[selectedSlide.id]}
            onGenerateImage={handleGenerateImage}
            onGenerateMaskedImage={handleGenerateMaskedImage}
            onChartUpdate={(config) => handleChartUpdate(selectedSlide.id, config)}
            slideStyle={slideStyles[selectedSlide.id]}
            onStyleSlide={(style) => handleStyleSlide(selectedSlide.id, style)}
            onStyleText={(style) => handleStyleText(selectedSlide.id, style)}
            onFormatAsTable={(tableData, isWide) => handleFormatAsTable(selectedSlide.id, tableData, isWide)}
            isFullDetail={isFullDetail}
            setIsFullDetail={(value) => setPreviewState(prev => ({ ...prev, isFullDetail: value }))}
            showDataOverlay={slideStyles[selectedSlide.id]?.showDataOverlay}
            onToggleDataOverlay={() => handleToggleDataOverlay(selectedSlide.id)}
            onToggleTextEditingMode={(textBoxes) => handleToggleTextEditingMode(selectedSlide.id, textBoxes)}
            onSetTextBoxes={(textBoxes) => handleSetTextBoxes(selectedSlide.id, textBoxes)}
            />
        )}
      </div>

      {/* RIGHT SIDEBAR WRAPPER */}
      <div className="relative flex-shrink-0">
        <div className={`transition-all duration-300 ease-in-out ${isRightSidebarVisible ? 'w-full lg:w-auto' : 'w-0'} overflow-hidden`}>
          <div className="w-full lg:w-[320px] flex-shrink-0 bg-slate-50 dark:bg-black/20 p-4 h-full lg:overflow-y-auto border-t lg:border-l lg:border-t-0 dark:border-slate-700">
            <Sidebar
              activeTheme={activeTheme}
              setActiveTheme={handleThemeChange}
              activeStyle={activeStyle}
              setActiveStyle={setActiveStyle}
              activeFrame={currentFrame}
              setActiveFrame={(frame) => handleFrameChange(frame.id)}
              frameThickness={currentSlideSettings.frameThickness}
              setFrameThickness={handleThicknessChange}
              onApplyFrameToAll={handleApplyFrameToAll}
              activeBranding={activeBranding}
              setActiveBranding={(value) => setPreviewState(prev => ({ ...prev, activeBranding: value }))}
              generateFromSummary={generateFromSummary}
              setGenerateFromSummary={handleSetGenerateFromSummary}
            />
            <div className="mt-8 space-y-4 hidden lg:block">
                <button
                    onClick={handleGeneratePPT}
                    disabled={isGeneratingPPT}
                    className="w-full bg-green-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-green-700 transition-colors shadow-lg flex items-center justify-center space-x-2 disabled:bg-green-400 disabled:cursor-not-allowed"
                >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path></svg>
                    <span>{isGeneratingPPT ? 'Generating...' : 'Generate PowerPoint'}</span>
                </button>
                <button
                    onClick={onBack}
                    className="w-full bg-slate-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-slate-700 transition-colors"
                >
                    Back to Form
                </button>
            </div>
          </div>
        </div>
        <button
          onClick={() => setIsRightSidebarVisible(v => !v)}
          className="hidden lg:flex absolute top-1/2 -left-3 -translate-y-1/2 z-20 bg-slate-200 dark:bg-slate-700 hover:bg-sky-500 text-slate-600 dark:text-slate-300 hover:text-white rounded-full h-6 w-6 items-center justify-center shadow-md transition-transform hover:scale-110"
          title={isRightSidebarVisible ? 'Collapse Sidebar' : 'Expand Sidebar'}
        >
          {isRightSidebarVisible ? <ChevronRightIcon /> : <ChevronLeftIcon />}
        </button>
      </div>
      
      {/* Mobile & Tablet Action Buttons */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white/90 dark:bg-slate-800/90 backdrop-blur-sm p-3 border-t border-slate-200 dark:border-slate-700 z-10 shadow-[0_-2px_5px_rgba(0,0,0,0.05)]">
        <div className="flex items-center space-x-3">
            <button
                onClick={onBack}
                className="w-full bg-slate-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-slate-700 transition-colors text-sm"
            >
                Back
            </button>
            <button
                onClick={handleGeneratePPT}
                disabled={isGeneratingPPT}
                className="w-full bg-green-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-green-700 transition-colors shadow-lg flex items-center justify-center space-x-2 disabled:bg-green-400 disabled:cursor-not-allowed text-sm"
            >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path></svg>
                <span>{isGeneratingPPT ? 'Generating...' : 'Generate'}</span>
            </button>
        </div>
      </div>
    </div>
  );
};

export default PresentationPreview;