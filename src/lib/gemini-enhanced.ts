import { GoogleGenerativeAI } from '@google/generative-ai';

// Initialize the Gemini client
const genAI = new GoogleGenerativeAI(process.env.GOOGLE_AI_API_KEY!);

export class GeminiImageService {
  private model = genAI.getGenerativeModel({ 
    model: 'gemini-2.5-flash-image-preview',
    generationConfig: {
      temperature: 0.7,
      topK: 40,
      topP: 0.95,
      maxOutputTokens: 8192,
    }
  });

  async generateImage(prompt: string): Promise<string> {
    try {
      console.log('Generating image with prompt:', prompt);
      
      const result = await this.model.generateContent([{
        text: `Generate a high-quality image based on this description: ${prompt}`
      }]);
      
      const response = result.response;
      
      for (const candidate of response.candidates || []) {
        for (const part of candidate.content?.parts || []) {
          if (part.inlineData?.data) {
            return `data:${part.inlineData.mimeType || 'image/png'};base64,${part.inlineData.data}`;
          }
        }
      }
      
      throw new Error('No image data received from Gemini API');
    } catch (error) {
      console.error('Error generating image:', error);
      throw new Error(`Failed to generate image: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  async editImage(prompt: string, imageBase64: string): Promise<string> {
    try {
      console.log('Editing image with prompt:', prompt);
      
      // Clean the base64 data
      const cleanBase64 = imageBase64.includes(',') 
        ? imageBase64.split(',')[1] 
        : imageBase64;

      const imageData = {
        inlineData: {
          data: cleanBase64,
          mimeType: 'image/png'
        }
      };

      const result = await this.model.generateContent([
        { text: `Edit the provided image according to this instruction: ${prompt}` },
        imageData
      ]);
      
      const response = result.response;
      
      for (const candidate of response.candidates || []) {
        for (const part of candidate.content?.parts || []) {
          if (part.inlineData?.data) {
            return `data:${part.inlineData.mimeType || 'image/png'};base64,${part.inlineData.data}`;
          }
        }
      }
      
      throw new Error('No edited image data received from Gemini API');
    } catch (error) {
      console.error('Error editing image:', error);
      throw new Error(`Failed to edit image: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  async styleTransfer(sourceImageBase64: string, prompt: string): Promise<string> {
    try {
      console.log('Applying style transfer with prompt:', prompt);
      
      const cleanBase64 = sourceImageBase64.includes(',') 
        ? sourceImageBase64.split(',')[1] 
        : sourceImageBase64;

      const imageData = {
        inlineData: {
          data: cleanBase64,
          mimeType: 'image/png'
        }
      };

      const result = await this.model.generateContent([
        { text: `Transform the provided image with this style: ${prompt}` },
        imageData
      ]);
      
      const response = result.response;
      
      for (const candidate of response.candidates || []) {
        for (const part of candidate.content?.parts || []) {
          if (part.inlineData?.data) {
            return `data:${part.inlineData.mimeType || 'image/png'};base64,${part.inlineData.data}`;
          }
        }
      }
      
      throw new Error('No styled image data received from Gemini API');
    } catch (error) {
      console.error('Error in style transfer:', error);
      throw new Error(`Failed to transfer style: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  async composeImages(images: string[], prompt: string): Promise<string> {
    try {
      console.log('Composing images with prompt:', prompt);
      
      const imageDataArray = images.map((img, index) => {
        const cleanBase64 = img.includes(',') ? img.split(',')[1] : img;
        return {
          inlineData: {
            data: cleanBase64,
            mimeType: 'image/png'
          }
        };
      });

      const content = [
        { text: `Create a new composition using the provided images according to this instruction: ${prompt}` },
        ...imageDataArray
      ];

      const result = await this.model.generateContent(content);
      
      const response = result.response;
      
      for (const candidate of response.candidates || []) {
        for (const part of candidate.content?.parts || []) {
          if (part.inlineData?.data) {
            return `data:${part.inlineData.mimeType || 'image/png'};base64,${part.inlineData.data}`;
          }
        }
      }
      
      throw new Error('No composed image data received from Gemini API');
    } catch (error) {
      console.error('Error composing images:', error);
      throw new Error(`Failed to compose images: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  async generateWithConversation(messages: Array<{text?: string, imageData?: string}>): Promise<string> {
    try {
      const content = messages.map(msg => {
        if (msg.text && msg.imageData) {
          const cleanBase64 = msg.imageData.includes(',') 
            ? msg.imageData.split(',')[1] 
            : msg.imageData;
          return [
            { text: msg.text },
            {
              inlineData: {
                data: cleanBase64,
                mimeType: 'image/png'
              }
            }
          ];
        } else if (msg.text) {
          return { text: msg.text };
        }
        return null;
      }).filter(Boolean).flat();

      const result = await this.model.generateContent(content);
      
      const response = result.response;
      
      for (const candidate of response.candidates || []) {
        for (const part of candidate.content?.parts || []) {
          if (part.inlineData?.data) {
            return `data:${part.inlineData.mimeType || 'image/png'};base64,${part.inlineData.data}`;
          }
        }
      }
      
      throw new Error('No image data received from conversational generation');
    } catch (error) {
      console.error('Error in conversational generation:', error);
      throw new Error(`Failed to generate from conversation: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }
}

export const geminiService = new GeminiImageService();
