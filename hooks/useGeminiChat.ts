import { useState, useCallback } from 'react';
import { Section, Photo, ChartData, FieldType, SlideStyle } from '../types';
import { 
    chatWithGemini, 
    ChatResponse, 
    generateChartFunctionDeclaration, 
    editChartFunctionDeclaration, 
    generate3dChartFunctionDeclaration, 
    styleSlideFunctionDeclaration, 
    styleTextFunctionDeclaration,
    generateImageFunctionDeclaration,
    editImageFunctionDeclaration,
    formatAsTableFunctionDeclaration
} from '../services/geminiService';
import { FunctionDeclaration } from '@google/genai';

interface Message {
    role: 'user' | 'model';
    parts: { text: string }[];
}

interface useGeminiChatProps {
    slideContent: Section;
    onContentChange: (newContent: Section) => void;
    onGenerateImage: (prompt: string, options?: { photoToEditId?: string; style?: string; aspectRatio?: any; }) => void;
    onGenerateMaskedImage: (prompt: string, mask: string, options: { photoToEditId?: string }) => void;
    onChartUpdate: (config: ChartData) => void;
    aiImage?: string;
    aiChart?: { config: ChartData };
    activePhoto?: Photo | null;
    highlightMask: string | null;
    onStyleSlide: (style: { backgroundColor?: string; pattern?: string; backgroundImagePrompt?: string }) => void;
    onStyleText: (style: { target: 'title' | 'body'; fontFamily?: string; fontSize?: string; color?: string; textAlign?: 'left' | 'center' | 'right' | 'justify', fontWeight?: string; }) => void;
    onFormatAsTable: (tableData: { headers: string[], rows: string[][] }, isWide: boolean) => void;
    visualsCount: number;
    theme: any;
    slideStyle?: SlideStyle;
}

export const useGeminiChat = ({
    slideContent, onContentChange, onGenerateImage, onGenerateMaskedImage, onChartUpdate, 
    aiImage, aiChart, activePhoto, highlightMask, onStyleSlide, onStyleText,
    onFormatAsTable, visualsCount, theme, slideStyle
}: useGeminiChatProps) => {
    const [messages, setMessages] = useState<Message[]>([]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleSend = useCallback(async () => {
        if (!input.trim()) return;

        const userMessage: Message = { role: 'user', parts: [{ text: input }] };
        const updatedMessages = [...messages, userMessage];
        setMessages(updatedMessages);
        setInput('');
        setIsLoading(true);

        const hasImageOnSlide = !!(aiImage || activePhoto || slideStyle?.background?.imageUrl);
        
        // Handle masked editing as a priority
        if (highlightMask && (aiImage || activePhoto || (slideStyle?.layout === 'background-only' && slideStyle?.background?.imageUrl))) {
            const toolMessage: Message = { role: 'model', parts: [{ text: `Applying edit: "${input}" to the highlighted area...` }] };
            setMessages(prev => [...prev, toolMessage]);
            setIsLoading(false); // UI will show "Generating..." on the slide itself.
            
            // Convert display mask (semi-transparent red) to API mask (black and white)
            const maskImg = new Image();
            maskImg.onload = () => {
                const canvas = document.createElement('canvas');
                canvas.width = maskImg.width;
                canvas.height = maskImg.height;
                const ctx = canvas.getContext('2d');
                if (ctx) {
                    ctx.fillStyle = 'black';
                    ctx.fillRect(0, 0, canvas.width, canvas.height);
                    ctx.drawImage(maskImg, 0, 0);
                    
                    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
                    const data = imageData.data;
                    for (let i = 0; i < data.length; i += 4) {
                        // If pixel has any red component from the highlight, make it pure white
                        if (data[i] > 0) { 
                            data[i] = 255;     // R
                            data[i+1] = 255; // G
                            data[i+2] = 255; // B
                        }
                    }
                    ctx.putImageData(imageData, 0, 0);
                    const apiMask = canvas.toDataURL('image/png');
                    onGenerateMaskedImage(input, apiMask, { photoToEditId: activePhoto?.id });
                }
            };
            maskImg.src = highlightMask;
            return;
        }
        
        // Sanitize a deep copy of slide content to remove heavy base64 data, reducing token usage.
        const sanitizedContent = JSON.parse(JSON.stringify(slideContent));
        const sanitizedFields = sanitizedContent.fields.map((field: any) => {
            if (field.type === FieldType.PHOTOS && Array.isArray(field.value)) {
                const photos = (field.value as Photo[]).map(p => ({
                    id: p.id,
                    name: p.name,
                    // Replace heavy dataUrl with a placeholder string.
                    dataUrl: `[Image data for photo: ${p.name}]` 
                }));
                return { ...field, value: photos };
            }
            return field;
        });
        
        const hasChartOnSlide = !!aiChart;
        const hasMultipleImages = visualsCount > 1;

        let visualContext = 'There is no image or chart on the slide yet.';
        if (hasChartOnSlide) {
            visualContext = `A 2D chart is currently displayed with this configuration: ${JSON.stringify(aiChart.config)}. You can edit its 2D properties using 'edit_chart', generate a 3D version using 'generate_3d_chart' by passing the current chart's data, or replace it by generating a new image.`;
        } else if (slideStyle?.background?.imageUrl) {
            visualContext = `A full-slide background image is currently displayed. You can edit it using the 'edit_slide_image' function or replace it by generating a new image or chart.`;
        } else if (hasImageOnSlide) {
            if (hasMultipleImages) {
                let activeImageDescription = "An AI-generated image is currently displayed.";
                if (activePhoto) {
                    activeImageDescription = `A user-uploaded photo named "${activePhoto.name}" is currently displayed.`;
                }
                visualContext = `The slide contains multiple images. ${activeImageDescription} You can edit ONLY THIS CURRENTLY DISPLAYED IMAGE using the 'edit_slide_image' function. Do not attempt to edit other images. You can also replace it by generating a new image or chart.`;
            } else {
                visualContext = "An image is currently displayed. You can edit it using the 'edit_slide_image' function or replace it by generating a new image or chart.";
            }
        }
        
        const isDarkTheme = theme.text.includes('white') || theme.text.includes('slate-100') || theme.text.includes('slate-200') || theme.text.includes('slate-300');

        const context = `You are an AI assistant helping to edit a presentation slide. 
The current theme is "${theme.name}". ${isDarkTheme ? 'This is a dark theme, so use light colors for text on charts for good contrast (e.g., "#FFFFFF" or "#E2E8F0").' : 'This is a light theme, so use dark colors for text on charts (e.g., "#334155").'}
The current slide is titled "${slideContent.title}". 
The text content is: ${JSON.stringify(sanitizedFields)}.
${visualContext}
You can:
1. Modify the text content by responding ONLY with the modified JSON for the 'fields' array.
2. Generate a 2D chart (pie, bar, line, doughnut) to visualize data using 'generate_chart'.
3. Generate a 3D-style chart as an image using 'generate_3d_chart'. When calling this function, the 'prompt' argument you create MUST explicitly state "Do not write any text on the image."
4. Generate a new image using 'generate_slide_image'. When calling this function, the 'prompt' argument you create MUST explicitly state "Do not write any text on the image."
5. If a 2D chart exists, edit it with 'edit_chart'. You can change colors, titles, the legend position, and toggle data labels on chart segments.
6. If an image exists, edit it with 'edit_slide_image'.
7. Change the slide's overall background with 'style_slide' (e.g., color, pattern, or generated image). This does not affect the main content image.
8. Change the style of the title or body text with 'style_text' (e.g., font, color, size).
9. Format the bullet point text into a table using 'format_slide_as_table'. Decide if the table should be wide or not.
Do not combine operations in one response.
If the user's request falls outside of these capabilities, you must apologize and explicitly state that you are not programmed to perform that task. For example, say "I'm sorry, I'm not programmed to do that."`;
        
        const historyForApi: Message[] = [
            { role: 'user', parts: [{text: context}]},
            { role: 'model', parts: [{text: "Understood. I will follow your instructions."}]},
            ...updatedMessages
        ];
        
        const availableTools: FunctionDeclaration[] = [
            generateImageFunctionDeclaration,
            generateChartFunctionDeclaration,
            generate3dChartFunctionDeclaration,
            styleSlideFunctionDeclaration,
            styleTextFunctionDeclaration,
            formatAsTableFunctionDeclaration,
        ];
        if (hasImageOnSlide) {
          availableTools.push(editImageFunctionDeclaration);
        }
        if (hasChartOnSlide) {
            availableTools.push(editChartFunctionDeclaration);
        }
        const tools = [{ functionDeclarations: availableTools }];

        try {
            const response: ChatResponse = await chatWithGemini(historyForApi, tools);
            
            setIsLoading(false);
            
            if (response.functionCalls) {
                for (const fc of response.functionCalls) {
                    if (fc.name === 'generate_slide_image' && fc.args.prompt) {
                        const toolMessage: Message = { role: 'model', parts: [{ text: `Understood. Generating a new image of: "${fc.args.prompt}"` }] };
                        setMessages(prev => [...prev, toolMessage]);
                        onGenerateImage(fc.args.prompt, { style: fc.args.style, aspectRatio: fc.args.aspectRatio });
                    } else if (fc.name === 'edit_slide_image' && fc.args.prompt) {
                        const toolMessage: Message = { role: 'model', parts: [{ text: `Got it. Editing the image to: "${fc.args.prompt}"` }] };
                        setMessages(prev => [...prev, toolMessage]);
                        onGenerateImage(`EDIT::${fc.args.prompt}`, { photoToEditId: activePhoto?.id });
                    } else if (fc.name === 'generate_chart') {
                        const toolMessage: Message = { role: 'model', parts: [{ text: `Creating a ${fc.args.chartType} chart titled "${fc.args.title}"...` }] };
                        setMessages(prev => [...prev, toolMessage]);
                        onChartUpdate(fc.args);
                    } else if (fc.name === 'edit_chart' && aiChart?.config) {
                        const toolMessage: Message = { role: 'model', parts: [{ text: `Understood. Applying edits to the chart.` }] };
                        setMessages(prev => [...prev, toolMessage]);
                        
                        const { datasetIndex, datasetLabel, datasetColor, ...globalArgs } = fc.args;
                        const newConfig = { ...aiChart.config, ...globalArgs };

                        if (datasetIndex !== undefined && newConfig.datasets && newConfig.datasets[datasetIndex]) {
                            if (datasetLabel) {
                                newConfig.datasets[datasetIndex].label = datasetLabel;
                            }
                            if (datasetColor) {
                                newConfig.datasets[datasetIndex].borderColor = datasetColor;
                                newConfig.datasets[datasetIndex].backgroundColor = datasetColor;
                            }
                        }
                        
                        onChartUpdate(newConfig);
                    } else if (fc.name === 'generate_3d_chart') {
                        const { chartType, labels, data, title, style } = fc.args;
                        const toolMessage: Message = { role: 'model', parts: [{ text: `Understood. Generating a 3D-style ${chartType} chart titled "${title}"...` }] };
                        setMessages(prev => [...prev, toolMessage]);

                        const dataString = labels.map((label: string, index: number) => `${label}: ${data[index]}`).join(', ');
                        const prompt = `Generate a professional, clean, 3D-style ${chartType} chart with the title "${title}". The chart should clearly represent the following data: ${dataString}. The chart should be the main focus of the image, on a simple, uncluttered background. IMPORTANT: Do not write any text on the image, including style names.`;

                        onGenerateImage(prompt, { style: style });
                    } else if (fc.name === 'style_slide') {
                        const toolMessage: Message = { role: 'model', parts: [{ text: `Understood. Applying background styles.` }] };
                        setMessages(prev => [...prev, toolMessage]);
                        onStyleSlide(fc.args);
                    } else if (fc.name === 'style_text') {
                        const toolMessage: Message = { role: 'model', parts: [{ text: `OK. Applying text styles to the ${fc.args.target}.` }] };
                        setMessages(prev => [...prev, toolMessage]);
                        onStyleText(fc.args as any);
                    } else if (fc.name === 'format_slide_as_table') {
                        const toolMessage: Message = { role: 'model', parts: [{ text: `Understood. Formatting content into a ${fc.args.isWide ? 'wide' : 'standard'} table.` }] };
                        setMessages(prev => [...prev, toolMessage]);
                        onFormatAsTable({ headers: fc.args.headers, rows: fc.args.rows }, fc.args.isWide);
                    }
                }
            } else if (response.text) {
                const modelMessage: Message = { role: 'model', parts: [{ text: "Content updated based on your request. Check the slide preview for changes." }] };
                const cleanedResponse = response.text.replace(/```json/g, '').replace(/```/g, '').trim();

                if (cleanedResponse.startsWith('[') && cleanedResponse.endsWith(']')) {
                    try {
                        const newFields = JSON.parse(cleanedResponse);
                        if (Array.isArray(newFields)) {
                            onContentChange({ ...slideContent, fields: newFields });
                            setMessages(prev => [...prev, modelMessage]);
                        } else {
                            throw new Error("Parsed content is not a valid JSON array.");
                        }
                    } catch (e) {
                        console.error("Failed to parse AI response as JSON", e);
                        const errorMessage: Message = { role: 'model', parts: [{ text: response.text }] };
                        setMessages(prev => [...prev, errorMessage]);
                    }
                } else {
                    const conversationalMessage: Message = { role: 'model', parts: [{ text: response.text }] };
                    setMessages(prev => [...prev, conversationalMessage]);
                }
            } else {
                const errorMessage: Message = { role: 'model', parts: [{ text: "I'm sorry, I couldn't process that request." }] };
                setMessages(prev => [...prev, errorMessage]);
            }
        } catch (error: any) {
            setIsLoading(false);
            console.error("Error in chat hook:", error);
            const errorMessage: Message = { role: 'model', parts: [{ text: error.message || "An unexpected error occurred." }] };
            setMessages(prev => [...prev, errorMessage]);
        }

    }, [input, messages, onContentChange, slideContent, onGenerateImage, onGenerateMaskedImage, onChartUpdate, aiImage, aiChart, activePhoto, highlightMask, onStyleSlide, onStyleText, onFormatAsTable, visualsCount, theme, slideStyle]);
  
    return { messages, input, setInput, isLoading, handleSend };
}