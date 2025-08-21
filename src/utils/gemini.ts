import { GoogleGenerativeAI } from '@google/generative-ai';

// Initialize the Google Generative AI SDK
export const initializeGemini = (apiKey: string) => {
  const genAI = new GoogleGenerativeAI(apiKey);
  return genAI;
};

// Function to generate content using Gemini
export const generateContent = async (
  apiKey: string,
  prompt: string,
  modelName: string = 'gemini-2.0-flash'
) => {
  try {
    const genAI = initializeGemini(apiKey);
    const model = genAI.getGenerativeModel({ model: modelName });
    
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    
    return {
      success: true,
      data: text,
    };
  } catch (error) {
    console.error('Error generating content with Gemini:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error occurred',
    };
  }
};

// Function to generate image using Gemini Imagen model
export const generateImage = async (
  apiKey: string,
  prompt: string,
) => {
  try {
    const genAI = initializeGemini(apiKey);
    const model = genAI.getGenerativeModel({ model: 'gemini-pro-vision' });
    
    // For image generation we use the generateContentStream method
    // The image generation is still in beta, so we use a different approach
    // Using the text prompt to generate a text description of an image
    const result = await model.generateContent(`Generate a detailed description of this image: ${prompt}`);
    const response = await result.response;
    const text = response.text();
    
    // Since direct image generation is not available in this version of the SDK,
    // we'll return the text description with a placeholder message
    return {
      success: true,
      data: "IMAGE_GENERATION_NOT_AVAILABLE",
      message: "The current version of the Gemini API doesn't support direct image generation through this SDK. Image generation requires access to the Imagen model, which may require special access or a different API endpoint.",
      description: text
    };
  } catch (error) {
    console.error('Error generating image with Gemini:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error occurred',
    };
  }
};
