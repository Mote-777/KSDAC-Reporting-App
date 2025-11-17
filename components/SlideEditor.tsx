import React, { useState, useMemo, useRef, useEffect } from 'react';
import { Section, FieldType, Photo, Field, ChartData, SlideStyle, TextBox } from '../types';
import ChatWithAI from './ChatWithAI';
import { EyeOpenIcon, EyeClosedIcon, EditTextIcon } from './icons/EditorIcons';
import EditableTextBox from './EditableTextBox';

interface SlideEditorProps {
  slide: { id: string; title: string; data: Section };
  theme: { primary: string; secondary: string; text: string; accent: string; textOnPrimary: string; pptx?: { isGradient?: boolean, primary: string, textOnPrimary: string, text: string } };
  frame: { id: string, name: string, className: string };
  frameThickness: number;
  isTitleSlide: boolean;
  aiImage?: string;
  aiChart?: { data: string, config: ChartData };
  uploadedPhotos: Photo[];
  activePhotoIndex: number;
  editedImages: Record<string, string>;
  onActivePhotoIndexChange: (index: number) => void;
  isGeneratingImage: boolean;
  onGenerateImage: (slideId: string, prompt: string, options?: { photoToEditId?: string; source?: string; style?: string; aspectRatio?: '16:9' | '1:1' | '9:16' | '4:3' | '3:4'; }) => void;
  onGenerateMaskedImage: (slideId: string, prompt: string, mask: string, options: { photoToEditId?: string }) => void;
  onChartUpdate: (config: ChartData) => void;
  slideStyle?: SlideStyle;
  onStyleSlide: (style: { backgroundColor?: string; pattern?: string; backgroundImagePrompt?: string }) => void;
  onStyleText: (style: { target: 'title' | 'body'; fontFamily?: string; fontSize?: string; color?: string; textAlign?: 'left' | 'center' | 'right' | 'justify', fontWeight?: string; }) => void;
  onFormatAsTable: (tableData: { headers: string[], rows: string[][] }, isWide: boolean) => void;
  isFullDetail: boolean;
  setIsFullDetail: (value: boolean) => void;
  showDataOverlay?: boolean;
  onToggleDataOverlay: () => void;
  onToggleTextEditingMode: (textBoxes?: TextBox[]) => void;
  onSetTextBoxes: (textBoxes: TextBox[]) => void;
}

const renderFieldContent = (field: Field, section: Section) => {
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

const getPatternStyle = (pattern?: string): React.CSSProperties => {
    switch (pattern) {
        case 'stripes':
            return { backgroundImage: 'linear-gradient(45deg, rgba(0,0,0,0.05) 25%, transparent 25%, transparent 50%, rgba(0,0,0,0.05) 50%, rgba(0,0,0,0.05) 75%, transparent 75%, transparent)', backgroundSize: '20px 20px' };
        case 'dots':
            return { backgroundImage: 'radial-gradient(rgba(0,0,0,0.05) 20%, transparent 20%)', backgroundSize: '15px 15px' };
        case 'checkered':
            return { backgroundImage: 'linear-gradient(45deg, rgba(0,0,0,0.05) 25%, transparent 25%), linear-gradient(-45deg, rgba(0,0,0,0.05) 25%, transparent 25%)', backgroundSize: '20px 20px' };
        default:
            return {};
    }
}

// Component to render the text content of a slide (title, list, or table)
const SlideTextContent: React.FC<{
    content: Section;
    theme: any;
    slideStyle?: SlideStyle;
    isTableLayout: boolean;
    tableData: { headers: string[], rows: string[][] } | undefined;
    isWideTable: boolean;
}> = ({ content, theme, slideStyle, isTableLayout, tableData, isWideTable }) => {
    const contentTextColor = theme.pptx ? `#${theme.pptx.text}` : 'inherit';
    const titleColor = slideStyle?.titleStyle?.color || theme.accent;

    return (
        <div className={isWideTable ? 'w-full' : 'w-full md:w-1/2 flex flex-col pb-4 md:pb-0 md:pr-4'}>
            <h3 className={`text-2xl font-bold mb-4 ${titleColor.startsWith('#') ? '' : titleColor}`} style={{...slideStyle?.titleStyle, color: titleColor.startsWith('#') ? titleColor : undefined }}>{content.title}</h3>
            {isTableLayout && tableData ? (
                <div className="overflow-auto">
                <table className="w-full text-left text-sm border-collapse border border-slate-300 dark:border-slate-600">
                        <thead style={{backgroundColor: theme.pptx ? `#${theme.pptx.primary}` : 'inherit', color: theme.pptx ? `#${theme.pptx.textOnPrimary}` : 'inherit'}}>
                            <tr>
                                {tableData.headers.map((header, i) => (
                                    <th key={i} className="p-2 font-semibold border border-slate-300 dark:border-slate-600">{header}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {tableData.rows.map((row, i) => (
                                <tr key={i} className="bg-transparent">
                                    {row.map((cell, j) => (
                                        <td 
                                            key={j} 
                                            className="p-2 border border-slate-300 dark:border-slate-600" 
                                            style={{ ...slideStyle?.bodyStyle, color: slideStyle?.bodyStyle?.color || contentTextColor }}
                                        >
                                            {cell}
                                        </td>
                                    ))}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            ) : (
                <ul className="list-disc list-inside space-y-2 overflow-y-auto" style={{ ...slideStyle?.bodyStyle, color: slideStyle?.bodyStyle?.color || contentTextColor }}>
                    {content.fields.filter(f => f.type !== FieldType.PHOTOS).map(f => (
                        <li key={f.id} className="text-sm">
                            <span className="font-semibold">{f.label}:</span> {renderFieldContent(f, content)}
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
};


const SlideEditor: React.FC<SlideEditorProps> = ({ 
    slide, theme, frame, frameThickness, isTitleSlide, aiImage, aiChart,
    uploadedPhotos, activePhotoIndex, editedImages, onActivePhotoIndexChange,
    isGeneratingImage, onGenerateImage, onGenerateMaskedImage, onChartUpdate,
    slideStyle, onStyleSlide, onStyleText, onFormatAsTable,
    isFullDetail, setIsFullDetail,
    showDataOverlay, onToggleDataOverlay,
    onToggleTextEditingMode, onSetTextBoxes,
}) => {
  const [content, setContent] = useState(slide.data);
  
  const [isHighlighting, setIsHighlighting] = useState(false);
  const [highlightMask, setHighlightMask] = useState<string | null>(null);
  const [brushSize, setBrushSize] = useState(30);
  
  const imageContainerRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const highlightCanvasRef = useRef<HTMLCanvasElement>(null);
  const brushCanvasRef = useRef<HTMLCanvasElement>(null);
  const isDrawing = useRef(false);
  
  const isTextEditingMode = !!slideStyle?.isTextEditingMode;

  const handleToggleAndInitTextEditing = () => {
    if (!isTextEditingMode) {
        const initialTextBoxes: TextBox[] = [];
        // Use existing text boxes if they are there, otherwise create new ones.
        if (slideStyle?.textBoxes && slideStyle.textBoxes.length > 0) {
            initialTextBoxes.push(...slideStyle.textBoxes);
        } else {
            initialTextBoxes.push({
                id: `textbox-title-${Date.now()}`,
                text: slide.title,
                x: 5,
                y: 5,
                width: 80, // A more reasonable default for a title
                style: {
                    fontSize: '32px',
                    fontWeight: 'bold',
                    color: '#FFFFFF',
                    textShadow: '2px 2px 4px rgba(0,0,0,0.7)',
                }
            });

            let yPos = 18;
            slide.data.fields
                .filter(f => f.type !== FieldType.PHOTOS && f.type !== FieldType.SUBHEADER)
                .forEach((field, index) => {
                    const fieldText = `<strong>${field.label}:</strong> ${renderFieldContent(field, slide.data)}`;
                    const textLength = fieldText.replace(/<[^>]*>?/gm, '').length;
                    const calculatedWidth = Math.min(80, Math.max(20, textLength * 0.8));

                    initialTextBoxes.push({
                        id: `textbox-${field.id}-${index}`,
                        text: fieldText,
                        x: 5,
                        y: yPos,
                        width: calculatedWidth,
                        style: {
                            fontSize: '16px',
                            color: '#FFFFFF',
                            textShadow: '1px 1px 2px rgba(0,0,0,0.7)',
                        }
                    });
                    yPos += 7;
                });
        }
        onToggleTextEditingMode(initialTextBoxes);
    } else {
        onToggleTextEditingMode();
    }
  };


  const handleUpdateTextBox = (updatedTextBox: TextBox) => {
      if (!slideStyle?.textBoxes) return;
      const newTextBoxes = slideStyle.textBoxes.map(tb => tb.id === updatedTextBox.id ? updatedTextBox : tb);
      onSetTextBoxes(newTextBoxes);
  };

  const handleDeleteTextBox = (textBoxId: string) => {
      if (!slideStyle?.textBoxes) return;
      const newTextBoxes = slideStyle.textBoxes.filter(tb => tb.id !== textBoxId);
      onSetTextBoxes(newTextBoxes);
  };

  useEffect(() => {
    const imageContainer = imageContainerRef.current;
    const highlightCanvas = highlightCanvasRef.current;
    const brushCanvas = brushCanvasRef.current;
    const image = imageRef.current;
    if (!imageContainer || !highlightCanvas || !brushCanvas || !isHighlighting || !image) return;

    const syncCanvasSize = () => {
      const { width, height } = image.getBoundingClientRect();
      highlightCanvas.width = width;
      highlightCanvas.height = height;
      brushCanvas.width = width;
      brushCanvas.height = height;
      if (highlightMask) {
        const ctx = highlightCanvas.getContext('2d');
        if (ctx) {
          const img = new Image();
          img.onload = () => {
            ctx.clearRect(0, 0, width, height);
            ctx.drawImage(img, 0, 0, width, height);
          }
          img.src = highlightMask;
        }
      }
    };
    
    syncCanvasSize();
    const resizeObserver = new ResizeObserver(syncCanvasSize);
    resizeObserver.observe(image);

    const getMousePos = (e: MouseEvent) => {
        const rect = brushCanvas.getBoundingClientRect();
        return {
            x: e.clientX - rect.left,
            y: e.clientY - rect.top,
        };
    };

    // --- New Handlers ---

    // Draws the red circle on the highlight canvas
    const drawOnHighlightCanvas = (e: MouseEvent) => {
        const highlightCtx = highlightCanvas.getContext('2d');
        if (!highlightCtx) return;
        const { x, y } = getMousePos(e);
        highlightCtx.beginPath();
        highlightCtx.arc(x, y, brushSize / 2, 0, 2 * Math.PI);
        highlightCtx.fillStyle = 'rgba(255, 0, 0, 0.5)';
        highlightCtx.fill();
    };

    // Draws the brush cursor preview
    const drawBrushCursor = (e: MouseEvent) => {
        const brushCtx = brushCanvas.getContext('2d');
        if (!brushCtx) return;
        const { x, y } = getMousePos(e);
        brushCtx.clearRect(0, 0, brushCanvas.width, brushCanvas.height);
        brushCtx.beginPath();
        brushCtx.arc(x, y, brushSize / 2, 0, 2 * Math.PI);
        brushCtx.fillStyle = 'rgba(255, 0, 0, 0.3)';
        brushCtx.fill();
        brushCtx.strokeStyle = 'rgba(255, 0, 0, 0.8)';
        brushCtx.stroke();
    };

    // Clears the brush cursor when mouse leaves
    const clearBrushCursor = () => {
        const brushCtx = brushCanvas.getContext('2d');
        brushCtx?.clearRect(0, 0, brushCanvas.width, brushCanvas.height);
    };

    // The mousemove handler for when we are actively drawing
    const handleDrawingMove = (e: MouseEvent) => {
        if (!isDrawing.current) return;
        drawOnHighlightCanvas(e);
    };
    
    // The mouseup handler that stops drawing and finalizes the mask
    const stopDrawing = () => {
        if (!isDrawing.current) return;
        isDrawing.current = false;
        
        window.removeEventListener('mousemove', handleDrawingMove);
        window.removeEventListener('mouseup', stopDrawing);
        
        const displayImage = imageRef.current;
        const sourceImageSrc = displayImage?.src;

        if (!displayImage || !highlightCanvas || !sourceImageSrc) return;

        const sourceImage = new Image();
        sourceImage.onload = () => {
            const naturalWidth = sourceImage.naturalWidth;
            const naturalHeight = sourceImage.naturalHeight;

            const scaledCanvas = document.createElement('canvas');
            scaledCanvas.width = naturalWidth;
            scaledCanvas.height = naturalHeight;
            const scaledCtx = scaledCanvas.getContext('2d');
            if (!scaledCtx) return;

            const isObjectCover = slideStyle?.layout === 'background-only';

            const containerWidth = displayImage.offsetWidth;
            const containerHeight = displayImage.offsetHeight;
            
            const containerAspect = containerWidth / containerHeight;
            const imageAspect = naturalWidth / naturalHeight;

            if (isObjectCover) {
                let sx = 0, sy = 0, sWidth = naturalWidth, sHeight = naturalHeight;

                if (imageAspect > containerAspect) { // image wider than container, cropped left/right
                    sHeight = naturalHeight;
                    sWidth = sHeight * containerAspect;
                    sx = (naturalWidth - sWidth) / 2;
                } else { // image taller than container, cropped top/bottom
                    sWidth = naturalWidth;
                    sHeight = sWidth / containerAspect;
                    sy = (naturalHeight - sHeight) / 2;
                }
                
                // Draw the on-screen canvas (containing the highlight) onto the correctly
                // positioned and scaled sub-rectangle of the full-resolution canvas.
                scaledCtx.drawImage(
                    highlightCanvas,
                    0, 0, highlightCanvas.width, highlightCanvas.height,
                    sx, sy, sWidth, sHeight
                );
            } else { // object-contain logic
                let dx = 0, dy = 0, dWidth = containerWidth, dHeight = containerHeight;

                if (imageAspect > containerAspect) { // image wider than container, letterboxed top/bottom
                    const scale = containerWidth / naturalWidth;
                    dHeight = naturalHeight * scale;
                    dy = (containerHeight - dHeight) / 2;
                } else { // image taller than container, letterboxed left/right
                    const scale = containerHeight / naturalHeight;
                    dWidth = naturalWidth * scale;
                    dx = (containerWidth - dWidth) / 2;
                }
                
                // Crop the highlight from the on-screen canvas (only the part that covers the image)
                // and stretch it to fill the entire full-resolution canvas.
                scaledCtx.drawImage(
                    highlightCanvas,
                    dx, dy, dWidth, dHeight,
                    0, 0, naturalWidth, naturalHeight
                );
            }


            setHighlightMask(scaledCanvas.toDataURL('image/png'));
        };
        sourceImage.crossOrigin = "anonymous";
        sourceImage.src = sourceImageSrc;
    };
    
    // The mousedown handler that starts the drawing process
    const startDrawing = (e: MouseEvent) => {
        e.preventDefault(); // Prevents image dragging
        isDrawing.current = true;
        drawOnHighlightCanvas(e); // Draw the first dot
        
        window.addEventListener('mousemove', handleDrawingMove);
        window.addEventListener('mouseup', stopDrawing);
    };
    
    // Attach initial listeners
    imageContainer.addEventListener('mousedown', startDrawing);
    imageContainer.addEventListener('mousemove', drawBrushCursor);
    imageContainer.addEventListener('mouseleave', clearBrushCursor);

    // Cleanup function
    return () => {
      resizeObserver.disconnect();
      imageContainer.removeEventListener('mousedown', startDrawing);
      imageContainer.removeEventListener('mousemove', drawBrushCursor);
      imageContainer.removeEventListener('mouseleave', clearBrushCursor);
      // Ensure global listeners are cleaned up on component unmount/re-render
      window.removeEventListener('mousemove', handleDrawingMove);
      window.removeEventListener('mouseup', stopDrawing);
    };
  }, [isHighlighting, brushSize, slideStyle]);


  const clearHighlight = () => {
    const canvas = highlightCanvasRef.current;
    if (canvas) {
        const ctx = canvas.getContext('2d');
        ctx?.clearRect(0, 0, canvas.width, canvas.height);
    }
    setHighlightMask(null);
  };

  const hasUploadedPhotos = uploadedPhotos && uploadedPhotos.length > 0;
  
  const allImagesForSlide = useMemo(() => {
    const images: {type: 'photo' | 'ai' | 'chart', dataUrl: string, photo?: Photo}[] = [];
    if(hasUploadedPhotos) {
        uploadedPhotos.forEach(p => images.push({type: 'photo', dataUrl: editedImages[p.id] || p.dataUrl, photo: p}));
    }
    if (aiChart) images.push({type: 'chart', dataUrl: aiChart.data });
    else if (aiImage) images.push({type: 'ai', dataUrl: aiImage });
    
    return images;
  }, [uploadedPhotos, editedImages, aiImage, aiChart, hasUploadedPhotos]);

  const activeImage = allImagesForSlide[activePhotoIndex];
  
  const layout = slideStyle?.layout || 'default';
  
  let imageToDisplay = activeImage?.dataUrl;
  if (!imageToDisplay && layout === 'background-only' && slideStyle?.background?.imageUrl) {
    imageToDisplay = slideStyle.background.imageUrl;
  }
 
  if (!content) return null;

  const handleNextPhoto = () => {
      onActivePhotoIndexChange((activePhotoIndex + 1) % allImagesForSlide.length);
  };

  const handlePrevPhoto = () => {
      onActivePhotoIndexChange((activePhotoIndex - 1 + allImagesForSlide.length) % allImagesForSlide.length);
  };

  const isGradientTheme = theme.pptx?.isGradient;
  
  const thicknessInPx = frameThickness * 4;
  const frameStyle: React.CSSProperties = {};
  if (frame.id !== 'none') {
      frameStyle.padding = `${thicknessInPx}px`;
      if (frame.id === 'polaroid') {
          frameStyle.paddingBottom = `${thicknessInPx * 4}px`;
      }
  }

    const tableData = slideStyle?.tableData;

    const isTableLayout = layout === 'full-width-table' || layout === 'split-view-table';
    const isWideTable = layout === 'full-width-table';


  const slideContainerStyle: React.CSSProperties = {};
    if (slideStyle?.background) {
        if (slideStyle.background.imageUrl) {
            slideContainerStyle.backgroundImage = `url(${slideStyle.background.imageUrl})`;
            slideContainerStyle.backgroundSize = 'cover';
            slideContainerStyle.backgroundPosition = 'center';
        } else if (slideStyle.background.color) {
            slideContainerStyle.backgroundColor = slideStyle.background.color;
        }
        Object.assign(slideContainerStyle, getPatternStyle(slideStyle.background.pattern));
    }
    const hasCustomBackground = slideStyle?.background?.imageUrl || slideStyle?.background?.color;
    const slideContainerClasses = `flex-grow flex ${isWideTable ? 'flex-col' : 'flex-col md:flex-row'} ${layout === 'background-only' ? '' : 'p-4'} ${!hasCustomBackground ? (isGradientTheme ? theme.primary : theme.secondary) : ''} ${isGradientTheme ? theme.textOnPrimary : theme.text}`;


  return (
    <div className="h-full flex flex-col">
      <h2 className="text-xl font-bold mb-4 text-slate-800 dark:text-slate-100" style={isTitleSlide ? slideStyle?.titleStyle : {}}>{slide.title}</h2>
      
      <div className="relative flex-grow md:aspect-video bg-white dark:bg-slate-700 rounded-lg shadow-inner overflow-hidden flex flex-col">
        {/* Highlight to Edit UI */}
        {imageToDisplay && !aiChart && (
            <div className="absolute top-2 right-2 z-20">
                <div className="flex items-center gap-2 p-1.5 bg-slate-800/70 rounded-lg backdrop-blur-sm">
                    <button onClick={() => { setIsHighlighting(!isHighlighting); if (isHighlighting) clearHighlight(); }} className={`px-3 py-1 text-xs font-semibold rounded-md transition-colors ${isHighlighting ? 'bg-sky-500 text-white' : 'bg-slate-200 text-slate-800 hover:bg-slate-300'}`}>
                        {isHighlighting ? 'Done' : 'Edit Area'}
                    </button>
                    {isHighlighting && (
                        <>
                            <input type="range" min="10" max="100" value={brushSize} onChange={e => setBrushSize(Number(e.target.value))} className="w-20" title="Brush Size" />
                            <button onClick={clearHighlight} className="px-3 py-1 text-xs font-semibold rounded-md bg-red-500 text-white hover:bg-red-600" title="Clear Highlight">Clear</button>
                        </>
                    )}
                </div>
            </div>
        )}
        
        {!isTitleSlide && (
             <>
                <button
                    onClick={() => setIsFullDetail(!isFullDetail)}
                    title="Toggle Full Detail Mode"
                    className={`absolute bottom-2 left-2 z-20 p-2 rounded-full transition-all duration-300 ${isFullDetail || layout === 'background-only' ? 'bg-amber-400 text-amber-900 shadow-lg scale-110' : 'bg-slate-500/50 text-white hover:bg-slate-500'}`}
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                        <path d="M5 4a2 2 0 012-2h6a2 2 0 012 2v1h-1.618a1 1 0 00-.95.69l-1 2a1 1 0 00.95.69h2.118v1.618a1 1 0 00.69.95l2 1a1 1 0 00.69-.95V4a4 4 0 00-4-4H7a4 4 0 00-4 4v6.118a1 1 0 00.95.69l2-1a1 1 0 00.95-.69V9H5V4z" />
                        <path d="M15 11a1 1 0 00-1 1v1.618a1 1 0 00-.95.69l-2 1a1 1 0 00-.69.95V18a2 2 0 01-2 2H3a2 2 0 01-2-2v-6a2 2 0 012-2h1.118a1 1 0 00.69-.95l1-2a1 1 0 00-.95-.69H3V3a1 1 0 10-2 0v6a4 4 0 004 4h6.118a1 1 0 00.95-.69l1-2a1 1 0 00-.95-.69H13v-1.618a1 1 0 00-.69-.95l-1-2a1 1 0 00.95-.69H15v1z" />
                    </svg>
                </button>

                {layout === 'background-only' && !isTextEditingMode && (
                    <button
                        onClick={onToggleDataOverlay}
                        title={showDataOverlay ? "Hide Original Data" : "Show Original Data"}
                        className="absolute top-2 left-2 z-30 p-2 rounded-full bg-slate-500/50 text-white hover:bg-slate-500 transition-colors"
                    >
                        {showDataOverlay ? <EyeOpenIcon /> : <EyeClosedIcon />}
                    </button>
                )}
                 {layout === 'background-only' && (
                    <button
                        onClick={handleToggleAndInitTextEditing}
                        title={isTextEditingMode ? "Finish Text Editing" : "Edit Text Overlay"}
                        className={`absolute top-2 left-14 z-30 p-2 rounded-full transition-all duration-300 ${isTextEditingMode ? 'bg-sky-500 text-white shadow-lg scale-110' : 'bg-slate-500/50 text-white hover:bg-slate-500'}`}
                    >
                        <EditTextIcon />
                    </button>
                )}
            </>
        )}
        {isTitleSlide ? (
             <div className={`flex-grow flex flex-col justify-center items-center p-8 ${!hasCustomBackground ? theme.primary : ''} ${theme.textOnPrimary}`} style={slideContainerStyle}>
                <h1 className="text-4xl font-bold text-center" style={slideStyle?.titleStyle}>{content.title}</h1>
                <p className="text-2xl mt-4 opacity-80 text-center" style={slideStyle?.bodyStyle}>
                  {
                  (() => {
                    const churchNameField = content.fields.find(f => f.label.toLowerCase().includes('church name'));
                    const value = churchNameField?.value;
                    return Array.isArray(value) ? '' : String(value || '');
                  })()
                  }
                </p>
             </div>
        ) : (
             <div className={slideContainerClasses} style={slideContainerStyle}>
                {layout !== 'background-only' && (
                    <SlideTextContent 
                        content={content} 
                        theme={theme} 
                        slideStyle={slideStyle} 
                        isTableLayout={isTableLayout} 
                        tableData={tableData}
                        isWideTable={isWideTable} 
                    />
                )}
                
                <div ref={imageContainerRef} className={`w-full ${layout === 'background-only' ? 'h-full' : 'md:w-1/2'} flex items-center justify-center ${layout === 'background-only' ? (isGeneratingImage ? 'bg-black/40' : 'bg-black/0 hover:bg-black/40') : 'bg-black/20'} ${layout !== 'background-only' ? 'rounded-md' : ''} relative group min-h-[200px] sm:min-h-[250px] transition-colors`}
                    style={{ cursor: isHighlighting ? 'none' : 'default' }}>
                    
                    {isGeneratingImage ? (
                        <div className="text-center p-4">
                            <div className="w-12 h-12 mx-auto border-2 border-slate-400 border-t-sky-500 rounded-full animate-spin"></div>
                            <p className="mt-2 text-white animate-pulse">{layout === 'background-only' ? 'Generating...' : 'Generating...'}</p>
                        </div>
                    ) : imageToDisplay ? (
                        <>
                            <div className={`relative ${layout === 'background-only' ? 'w-full h-full' : frame.className}`} style={layout === 'background-only' ? {} : frameStyle}>
                                <img 
                                    ref={imageRef}
                                    src={imageToDisplay} 
                                    alt="Slide visual" 
                                    className={`block ${layout === 'background-only' ? 'w-full h-full object-cover' : 'max-w-full max-h-full object-contain'}`}
                                    style={layout === 'background-only' ? {} : { borderRadius: frame.className.includes('rounded') ? '0.375rem' : '0' }}
                                />
                                 <canvas ref={highlightCanvasRef} className="absolute top-0 left-0 pointer-events-none" />
                                 <canvas ref={brushCanvasRef} className="absolute top-0 left-0 pointer-events-none" />
                            </div>
                            {isTextEditingMode && slideStyle?.textBoxes && (
                                <div className="absolute inset-0 w-full h-full pointer-events-none">
                                    {slideStyle.textBoxes.map(tb => (
                                        <EditableTextBox 
                                            key={tb.id}
                                            textBox={tb}
                                            containerRef={imageContainerRef}
                                            onUpdate={handleUpdateTextBox}
                                            onDelete={handleDeleteTextBox}
                                        />
                                    ))}
                                </div>
                            )}
                            {!isHighlighting && !isTextEditingMode && (
                                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-opacity flex items-center justify-center">
                                    {(activeImage?.type === 'ai' || (layout === 'background-only' && !aiChart)) && (
                                        <button
                                            onClick={() => {
                                                if (layout === 'background-only') {
                                                    onGenerateImage(slide.id, 'regenerate full detail');
                                                } else {
                                                    onGenerateImage(slide.id, `A different professional visual for a report section titled "${slide.title}"`, { source: 'generate-with-ai-button' });
                                                }
                                            }}
                                            className="opacity-0 group-hover:opacity-100 transition-opacity bg-white/90 text-slate-800 font-semibold py-2 px-4 rounded-lg flex items-center space-x-2 shadow-lg"
                                        >
                                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M4 2a1 1 0 011 1v2.101a7.002 7.002 0 0111.601 2.566 1 1 0 11-1.885.666A5.002 5.002 0 005.999 7H9a1 1 0 110 2H4a1 1 0 01-1-1V3a1 1 0 011-1zm.008 9.057a1 1 0 011.276.61A5.002 5.002 0 0014.001 13H11a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0v-2.101a7.002 7.002 0 01-11.601-2.566 1 1 0 01.61-1.276z" clipRule="evenodd" /></svg>
                                            <span>Regenerate</span>
                                        </button>
                                    )}
                                </div>
                            )}
                            {allImagesForSlide.length > 1 && (
                                <>
                                    <button onClick={handlePrevPhoto} className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/50 hover:bg-white/80 rounded-full p-2 text-slate-800 opacity-0 group-hover:opacity-100 transition-opacity">
                                        &#x25C0;
                                    </button>
                                    <button onClick={handleNextPhoto} className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/50 hover:bg-white/80 rounded-full p-2 text-slate-800 opacity-0 group-hover:opacity-100 transition-opacity">
                                        &#x25B6;
                                    </button>
                                    <div className="absolute bottom-2 left-1/2 -translate-x-1/2 bg-black/50 text-white text-xs rounded-full px-2 py-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                        {activePhotoIndex + 1} / {allImagesForSlide.length}
                                    </div>
                                </>
                            )}
                        </>
                    ) : (
                        <div className="text-center p-4">
                            {layout !== 'full-width-table' && (
                                <button
                                    onClick={() => onGenerateImage(slide.id, `A professional visual for a report section titled "${slide.title}"`, { source: 'generate-with-ai-button' })}
                                    className="bg-sky-500 hover:bg-sky-600 text-white font-semibold py-2 px-4 rounded-lg transition-colors"
                                >
                                    {isFullDetail || layout === 'background-only' ? '✨ Generate Full Detail with AI' : '✨ Generate with AI'}
                                </button>
                             )}
                        </div>
                    )}
                </div>
                {layout === 'background-only' && showDataOverlay && !isTextEditingMode && (
                    <div className="absolute inset-0 bg-black/80 backdrop-blur-sm p-6 flex flex-col z-20 transition-opacity duration-300">
                        <style>{`.animate-fade-in-fast { animation: fadeIn 0.3s ease-in-out; } @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }`}</style>
                        <div className="overflow-y-auto animate-fade-in-fast">
                            <SlideTextContent 
                                content={content} 
                                theme={{ ...theme, text: 'text-white', accent: 'text-sky-300', pptx: { ...theme.pptx, text: 'FFFFFF', primary: '1E3A8A' } }}
                                slideStyle={slideStyle} 
                                isTableLayout={isTableLayout} 
                                tableData={tableData}
                                isWideTable={isWideTable} 
                            />
                        </div>
                    </div>
                )}
             </div>
        )}
      </div>
      <div className="mt-4">
         <ChatWithAI 
            slideContent={content} 
            onContentChange={setContent} 
            onGenerateImage={(prompt, options) => onGenerateImage(slide.id, prompt, options)}
            onGenerateMaskedImage={(prompt, mask, options) => {
                onGenerateMaskedImage(slide.id, prompt, mask, options);
                clearHighlight();
                setIsHighlighting(false);
            }}
            onChartUpdate={onChartUpdate}
            aiImage={aiImage}
            aiChart={aiChart}
            activePhoto={activeImage?.type === 'photo' ? activeImage.photo : null}
            highlightMask={highlightMask}
            onStyleSlide={onStyleSlide}
            onStyleText={onStyleText}
            onFormatAsTable={onFormatAsTable}
            visualsCount={allImagesForSlide.length}
            theme={theme}
            slideStyle={slideStyle}
         />
      </div>
    </div>
  );
};

export default SlideEditor;