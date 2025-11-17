import { GoogleGenAI, GenerateContentResponse, FunctionDeclaration, Modality, Type } from "@google/genai";
import { auth } from '../firebase';
import { checkAndRecordApiRequest, RateLimitError } from '../utils/rateLimiter';

let cachedClient: GoogleGenAI | null = null;
let cachedApiKey: string | undefined | null = null;

const VALID_IMAGE_MODELS = [
    'imagen-4.0-ultra-generate-001',
    'imagen-4.0-generate-001',
    'imagen-4.0-fast-generate-001',
    'gemini-2.5-flash-image'
];

const getAiClient = (): GoogleGenAI => {
    const customApiKey = localStorage.getItem('customApiKey');
    const apiKey = customApiKey || process.env.API_KEY;

    if (cachedClient && cachedApiKey === apiKey) {
        return cachedClient;
    }

    if (!apiKey) {
        throw new Error("API Key is not configured. Please set a custom key in the settings page.");
    }

    cachedApiKey = apiKey;
    cachedClient = new GoogleGenAI({ apiKey });
    return cachedClient;
};


export const generateImageWithGemini = async (prompt: string, style: string, aspectRatio: '16:9' | '1:1' | '9:16' | '4:3' | '3:4' = '16:9'): Promise<string> => {
  const userId = auth.currentUser?.uid;
  if (!userId) {
      throw new Error("User not authenticated for API request.");
  }
  const { allowed, retryAfter } = checkAndRecordApiRequest(userId);
  if (!allowed) {
      throw new RateLimitError(`You have exceeded the request limit (15 per minute). Please try again in ${retryAfter} seconds.`, retryAfter!);
  }
  
  const ai = getAiClient();
  let model = localStorage.getItem('imageModel') || 'gemini-2.5-flash-image';
  
  if (!VALID_IMAGE_MODELS.includes(model)) {
    console.warn(`Invalid model "${model}" found in localStorage. Falling back to default.`);
    model = 'gemini-2.5-flash-image';
    localStorage.setItem('imageModel', model);
  }

  try {
    const fullPrompt = prompt + (style ? `, in a ${style} style.` : '');

    if (model === 'gemini-2.5-flash-image') {
      const response: GenerateContentResponse = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: { parts: [{ text: fullPrompt }] },
        config: { responseModalities: [Modality.IMAGE] },
      });

      if (!response.candidates || response.candidates.length === 0) {
        throw new Error("Image generation was blocked, likely due to safety settings. Please adjust your prompt.");
      }

      const imagePartResponse = response.candidates[0].content?.parts?.find(part => part.inlineData);
      if (imagePartResponse?.inlineData) {
        const base64ImageBytes: string = imagePartResponse.inlineData.data;
        const mimeType = imagePartResponse.inlineData.mimeType;
        return `data:${mimeType};base64,${base64ImageBytes}`;
      }
      throw new Error("The model response did not contain image data.");

    } else {
        const response = await ai.models.generateImages({
          model: model as any, // Cast as any to allow different imagen versions
          prompt: fullPrompt,
          config: {
            numberOfImages: 1,
            outputMimeType: 'image/png',
            aspectRatio: aspectRatio,
          },
        });

        if (!response.generatedImages || response.generatedImages.length === 0) {
          throw new Error("Image generation was blocked, likely due to safety settings. Please adjust your prompt.");
        }

        const firstImageResult = response.generatedImages[0];
        if (!firstImageResult.image?.imageBytes) {
            throw new Error("The model response did not contain image data. Please try again.");
        }
        
        const base64ImageBytes: string = firstImageResult.image.imageBytes;
        return `data:image/png;base64,${base64ImageBytes}`;
    }

  } catch (error) {
    console.error("Error generating image with Gemini:", error);
    if (error instanceof Error) {
        if (error.message && (error.message.includes('"code":500') || error.message.includes('"code":503')) && error.message.toLowerCase().includes('overloaded')) {
             throw new Error("The AI model is currently experiencing high demand. Please wait a moment and try again.");
        }
        if (error.message && (error.message.includes('"code":429') || error.message.includes('RESOURCE_EXHAUSTED'))) {
            throw new Error(`The daily usage limit for the "${model}" model has been reached. Please try again tomorrow, select a different model in Settings, or add your own API Key. For more details on API quotas, visit https://ai.google.dev/gemini-api/docs/rate-limits`);
        }
         if (error.message.includes('API key not valid')) {
            throw new Error("Your custom API Key is not valid. Please check it in the settings or clear it to use the default key.");
        }
        throw error;
    }
    throw new Error("Failed to generate image. An unknown error occurred.");
  }
};

const fileToGenerativePart = (dataUrl: string) => {
    const match = dataUrl.match(/^data:(.+);base64,(.+)$/);
    if (!match) {
        throw new Error('Invalid data URL');
    }
    const mimeType = match[1];
    const data = match[2];
    return {
        inlineData: {
            mimeType,
            data
        }
    };
};

export const editImageWithGemini = async (base64ImageData: string, prompt: string): Promise<string> => {
    const userId = auth.currentUser?.uid;
    if (!userId) {
        throw new Error("User not authenticated for API request.");
    }
    const { allowed, retryAfter } = checkAndRecordApiRequest(userId);
    if (!allowed) {
        throw new RateLimitError(`You have exceeded the request limit (15 per minute). Please try again in ${retryAfter} seconds.`, retryAfter!);
    }

    const ai = getAiClient();
    try {
        const imagePart = fileToGenerativePart(base64ImageData);
        const textPart = { text: prompt };

        const response: GenerateContentResponse = await ai.models.generateContent({
            model: 'gemini-2.5-flash-image',
            contents: {
                parts: [imagePart, textPart],
            },
            config: {
                responseModalities: [Modality.IMAGE],
            },
        });

        if (!response.candidates || response.candidates.length === 0) {
            const blockReason = response.promptFeedback?.blockReason;
            if (blockReason) {
                throw new Error(`Image editing was blocked: ${blockReason}. Please adjust your prompt.`);
            }
            throw new Error("The model did not generate an image. Please try a different prompt.");
        }
        
        if (response.candidates[0].finishReason === 'SAFETY') {
            throw new Error("Image editing was blocked due to safety settings. Please modify your prompt.");
        }

        const imagePartResponse = response.candidates[0].content?.parts?.find(part => part.inlineData);

        if (imagePartResponse?.inlineData) {
            const base64ImageBytes: string = imagePartResponse.inlineData.data;
            const mimeType = imagePartResponse.inlineData.mimeType;
            return `data:${mimeType};base64,${base64ImageBytes}`;
        }
        
        throw new Error("The model response did not contain an image. Please try again.");

    } catch (error) {
        console.error("Error editing image with Gemini:", error);
        if (error instanceof Error) {
            if (error.message && (error.message.includes('"code":500') || error.message.includes('"code":503')) && error.message.toLowerCase().includes('overloaded')) {
                 throw new Error("The AI model is currently experiencing high demand. Please wait a moment and try again.");
            }
            if (error.message && (error.message.includes('"code":429') || error.message.includes('RESOURCE_EXHAUSTED'))) {
                throw new Error("The AI image editor has reached its daily usage limit. Please try again tomorrow or add your own API Key in Settings. For more details on API quotas, visit https://ai.google.dev/gemini-api/docs/rate-limits");
            }
            if (error.message.includes('API key not valid')) {
                throw new Error("Your custom API Key is not valid. Please check it in the settings or clear it to use the default key.");
            }
            throw error;
        }
        throw new Error("Failed to edit image. An unknown error occurred.");
    }
};

export const editImageWithMask = async (base64ImageData: string, prompt: string, maskBase64: string): Promise<string> => {
    const userId = auth.currentUser?.uid;
    if (!userId) {
        throw new Error("User not authenticated for API request.");
    }
    const { allowed, retryAfter } = checkAndRecordApiRequest(userId);
    if (!allowed) {
        throw new RateLimitError(`You have exceeded the request limit (15 per minute). Please try again in ${retryAfter} seconds.`, retryAfter!);
    }

    const ai = getAiClient();
    try {
        const imagePart = fileToGenerativePart(base64ImageData);
        const textPart = { text: prompt };
        const maskPart = fileToGenerativePart(maskBase64);

        const response: GenerateContentResponse = await ai.models.generateContent({
            model: 'gemini-2.5-flash-image',
            contents: {
                parts: [imagePart, textPart, maskPart],
            },
            config: {
                responseModalities: [Modality.IMAGE],
            },
        });

        if (!response.candidates || response.candidates.length === 0) {
            const blockReason = response.promptFeedback?.blockReason;
            if (blockReason) {
                throw new Error(`Image editing was blocked: ${blockReason}. Please adjust your prompt.`);
            }
            throw new Error("The model did not generate an image. Please try a different prompt.");
        }

        const imagePartResponse = response.candidates[0].content?.parts?.find(part => part.inlineData);

        if (imagePartResponse?.inlineData) {
            const base64ImageBytes: string = imagePartResponse.inlineData.data;
            const mimeType = imagePartResponse.inlineData.mimeType;
            return `data:${mimeType};base64,${base64ImageBytes}`;
        }
        
        throw new Error("The model response did not contain an image. Please try again.");

    } catch (error) {
        console.error("Error editing image with mask and Gemini:", error);
        if (error instanceof Error) {
            if (error.message && (error.message.includes('"code":500') || error.message.includes('"code":503')) && error.message.toLowerCase().includes('overloaded')) {
                 throw new Error("The AI model is currently experiencing high demand. Please wait a moment and try again.");
            }
            if (error.message && (error.message.includes('"code":429') || error.message.includes('RESOURCE_EXHAUSTED'))) {
                throw new Error("The AI image editor has reached its daily usage limit. Please try again tomorrow or add your own API Key in Settings. For more details on API quotas, visit https://ai.google.dev/gemini-api/docs/rate-limits");
            }
            if (error.message.includes('API key not valid')) {
                throw new Error("Your custom API Key is not valid. Please check it in the settings or clear it to use the default key.");
            }
            throw error;
        }
        throw new Error("Failed to edit image. An unknown error occurred.");
    }
};

export const generateImageFunctionDeclaration: FunctionDeclaration = {
    name: 'generate_slide_image',
    description: 'Generates a new image for the presentation slide using advanced image generation models. This will replace any existing AI-generated image or chart on the slide.',
    parameters: {
        type: Type.OBJECT,
        properties: {
            prompt: {
                type: Type.STRING,
                description: 'A detailed text description of the image to generate. For example, "a vibrant photo of a church community helping in a garden".'
            },
            style: {
                type: Type.STRING,
                description: `Optional. The artistic style of the image. Examples: 'Photorealistic', 'Anime', 'Watercolor', 'Minimalist', 'Pixel Art'. If not specified, a default style will be used.`
            },
            aspectRatio: {
                type: Type.STRING,
                description: `Optional. The aspect ratio of the generated image. Supported values are "16:9" (widescreen), "1:1" (square), "9:16" (portrait), "4:3" (standard), and "3:4" (portrait). If not specified, a default ratio will be used.`
            }
        },
        required: ['prompt']
    }
};

export const editImageFunctionDeclaration: FunctionDeclaration = {
    name: 'edit_slide_image',
    description: 'Edits the existing image on the slide by applying a user-described change. Use this to add, remove, or modify elements in the current image. This cannot be used on charts.',
    parameters: {
        type: Type.OBJECT,
        properties: {
            prompt: {
                type: Type.STRING,
                description: 'A detailed text description of the change to make to the image. For example, "add a sunset in the background" or "make the person smile".'
            }
        },
        required: ['prompt']
    }
};

export const generateChartFunctionDeclaration: FunctionDeclaration = {
    name: 'generate_chart',
    description: "Generates a 2D chart or graph (e.g., pie, bar, line, doughnut) to visually represent numerical data from the slide. Can generate multiple lines or bar series if multiple datasets are provided.",
    parameters: {
        type: Type.OBJECT,
        properties: {
            chartType: {
                type: Type.STRING,
                description: "The type of chart to generate. Supported values are 'pie', 'bar', 'line', 'doughnut'."
            },
            labels: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: "An array of strings for the chart labels (e.g., category names on the x-axis)."
            },
            datasets: {
                type: Type.ARRAY,
                description: "An array of dataset objects to plot. Each object should have a 'label' (for the legend) and a 'data' array of numbers.",
                items: {
                    type: Type.OBJECT,
                    properties: {
                        label: { type: Type.STRING, description: "The name of this data series." },
                        data: { type: Type.ARRAY, items: { type: Type.NUMBER } }
                    },
                    required: ['label', 'data']
                }
            },
            title: {
                type: Type.STRING,
                description: "A descriptive title for the chart."
            }
        },
        required: ['chartType', 'labels', 'datasets', 'title']
    }
};

export const generate3dChartFunctionDeclaration: FunctionDeclaration = {
  name: 'generate_3d_chart',
  description: "Generates a 3D-style chart or graph (e.g., pie, bar) as an image. Use this when the user specifically asks for a '3D' version of a chart. This will replace any existing visual on the slide.",
  parameters: {
    type: Type.OBJECT,
    properties: {
      chartType: {
        type: Type.STRING,
        description: "The type of chart. e.g., 'pie', 'bar', 'line'."
      },
      labels: {
        type: Type.ARRAY,
        items: { type: Type.STRING },
        description: "The labels for the chart data."
      },
      data: {
        type: Type.ARRAY,
        items: { type: Type.NUMBER },
        description: "The numerical data for the chart."
      },
      title: {
        type: Type.STRING,
        description: "The title of the chart."
      },
      style: {
        type: Type.STRING,
        description: "Optional. The artistic style for the generated 3D chart image. Examples: 'Photorealistic', 'Cartoon', 'Minimalist', 'Steampunk'."
      }
    },
    required: ['chartType', 'labels', 'data', 'title']
  }
};

export const editChartFunctionDeclaration: FunctionDeclaration = {
  name: 'edit_chart',
  description: 'Edits the existing 2D chart on the slide. Use this to change global properties like titles and fonts, or edit a specific dataset (line/bar series) by providing its `datasetIndex`.',
  parameters: {
    type: Type.OBJECT,
    properties: {
      title: {
        type: Type.STRING,
        description: 'The new title for the chart.'
      },
      fontColor: {
        type: Type.STRING,
        description: 'A hex color code (e.g., "#334155") for the text labels and title.'
      },
      legendPosition: {
        type: Type.STRING,
        description: 'The position of the legend. Supported values: "top", "bottom", "left", "right".'
      },
      showDataLabels: {
        type: Type.BOOLEAN,
        description: 'Set to true to display the numerical value on each segment of the chart. Set to false to hide them.'
      },
      legendFontSize: {
        type: Type.NUMBER,
        description: 'The font size for the chart legend/key, in pixels. e.g., 16.'
      },
      datasetIndex: {
        type: Type.NUMBER,
        description: "The index (0-based) of the dataset to modify. Required if you're changing a dataset's label or color."
      },
      datasetLabel: {
        type: Type.STRING,
        description: "The new label for the specified dataset."
      },
      datasetColor: {
        type: Type.STRING,
        description: "The new hex color code for the specified dataset (e.g., '#4BC0C0')."
      }
    },
  }
};

export const styleSlideFunctionDeclaration: FunctionDeclaration = {
    name: 'style_slide',
    description: "Styles the slide's background. This does NOT affect the main content image. Use this to set a background color, apply a pre-defined pattern, or generate a new background image from a prompt.",
    parameters: {
        type: Type.OBJECT,
        properties: {
            backgroundColor: {
                type: Type.STRING,
                description: 'A CSS color value (e.g., "lightblue", "#FF0000") for the slide background.'
            },
            pattern: {
                type: Type.STRING,
                description: 'The name of a pattern to apply. Supported values: "stripes", "dots", "checkered".'
            },
            backgroundImagePrompt: {
                type: Type.STRING,
                description: 'A text prompt to generate a new background image. e.g., "a subtle watercolor texture" or "a dark blue starry night".'
            }
        }
    }
};

export const styleTextFunctionDeclaration: FunctionDeclaration = {
    name: 'style_text',
    description: "Styles the text on the slide. You can target the 'title' or the 'body' content.",
    parameters: {
        type: Type.OBJECT,
        properties: {
            target: {
                type: Type.STRING,
                description: "The text element to style. Supported values: 'title', 'body'."
            },
            fontFamily: {
                type: Type.STRING,
                description: 'A CSS font-family value (e.g., "Arial", "Times New Roman").'
            },
            fontSize: {
                type: Type.STRING,
                description: 'A CSS font-size value in pixels (e.g., "24px").'
            },
            color: {
                type: Type.STRING,
                description: 'A CSS color value (e.g., "red", "#0000FF").'
            },
            textAlign: {
                type: Type.STRING,
                description: "The text alignment. Supported values: 'left', 'center', 'right', 'justify'."
            },
            fontWeight: {
                type: Type.STRING,
                description: "The font weight. e.g., 'bold', 'normal'."
            }
        },
        required: ['target']
    }
};

export const formatAsTableFunctionDeclaration: FunctionDeclaration = {
    name: 'format_slide_as_table',
    description: "Formats the slide's bullet point text content into a table. This replaces the existing bullet points.",
    parameters: {
        type: Type.OBJECT,
        properties: {
            headers: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: 'An array of strings for the table headers.'
            },
            rows: {
                type: Type.ARRAY,
                items: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING }
                },
                description: "An array of arrays, where each inner array represents a row of cells in the table."
            },
            isWide: {
                type: Type.BOOLEAN,
                description: "Set to 'true' if the table has many columns or a lot of text, requiring it to take up the full slide width. If 'false', the table will appear on the left, leaving space for a visual on the right."
            }
        },
        required: ['headers', 'rows', 'isWide']
    }
};

export interface ChatResponse {
    text: string | null;
    functionCalls: { name: string; args: any }[] | null;
}

export const chatWithGemini = async (
    contents: { role: string; parts: { text: string }[] }[],
    tools?: { functionDeclarations: FunctionDeclaration[] }[]
): Promise<ChatResponse> => {
  const userId = auth.currentUser?.uid;
  if (!userId) {
      throw new Error("User not authenticated for API request.");
  }
  const { allowed, retryAfter } = checkAndRecordApiRequest(userId);
  if (!allowed) {
      throw new RateLimitError(`You have exceeded the request limit (15 per minute). Please try again in ${retryAfter} seconds.`, retryAfter!);
  }

  const ai = getAiClient();
  try {
     const response: GenerateContentResponse = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: contents,
        config: {
          tools: tools,
        },
     });

     const functionCalls = response.functionCalls?.map(fc => ({ name: fc.name, args: fc.args })) || null;

     return {
         text: response.text || null,
         functionCalls: functionCalls,
     };
  } catch (error) {
    console.error("Error chatting with Gemini:", error);
    if (error instanceof RateLimitError) throw error;
    
    if (error instanceof Error && error.message && (error.message.includes('"code":500') || error.message.includes('"code":503')) && error.message.toLowerCase().includes('overloaded')) {
        throw new Error("The AI is currently experiencing high demand. Please wait a moment and try again.");
    }
    if (error instanceof Error && (error.message.includes('"code":429') || error.message.includes('RESOURCE_EXHAUSTED'))) {
        throw new Error("The AI chat assistant has reached its daily usage limit. Please try again tomorrow or add your own API Key in Settings. For more details on API quotas, visit https://ai.google.dev/gemini-api/docs/rate-limits");
    }
     if (error instanceof Error && error.message.includes('API key not valid')) {
        throw new Error("Your custom API Key is not valid. Please check it in the settings or clear it to use the default key.");
    }

    throw new Error("An error occurred while communicating with the AI.");
  }
};