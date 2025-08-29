// Direct REST API implementation for Gemini image generation
// This bypasses library limitations and uses the full API capabilities

interface GeminiImageResponse {
  candidates: Array<{
    content: {
      parts: Array<{
        text?: string;
        inlineData?: {
          mimeType: string;
          data: string;
        };
      }>;
    };
  }>;
}

export class GeminiDirectService {
  private apiKey: string;
  private baseUrl = 'https://generativelanguage.googleapis.com/v1beta';

  constructor(apiKey: string) {
    this.apiKey = apiKey;
  }

  private async makeRequest(modelName: string, requestBody: any): Promise<GeminiImageResponse> {
    const response = await fetch(
      `${this.baseUrl}/models/${modelName}:generateContent?key=${this.apiKey}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(requestBody),
      }
    );

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`API request failed: ${response.status} - ${errorText}`);
    }

    return response.json();
  }

  async generateImage(prompt: string): Promise<string> {
    try {
      const requestBody = {
        contents: [
          {
            parts: [
              {
                text: `Generate a high-quality image based on this description: ${prompt}`
              }
            ]
          }
        ],
        generationConfig: {
          temperature: 0.7,
          topK: 40,
          topP: 0.95,
        }
      };

      const response = await this.makeRequest('gemini-2.5-flash', requestBody);
      
      // Extract image data from response
      for (const candidate of response.candidates) {
        for (const part of candidate.content.parts) {
          if (part.inlineData?.data) {
            return `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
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
      const cleanBase64 = imageBase64.includes(',') 
        ? imageBase64.split(',')[1] 
        : imageBase64;

      const requestBody = {
        contents: [
          {
            parts: [
              {
                text: `Edit the provided image according to this instruction: ${prompt}`
              },
              {
                inlineData: {
                  mimeType: 'image/png',
                  data: cleanBase64
                }
              }
            ]
          }
        ]
      };

      const response = await this.makeRequest('gemini-2.5-flash', requestBody);
      
      for (const candidate of response.candidates) {
        for (const part of candidate.content.parts) {
          if (part.inlineData?.data) {
            return `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
          }
        }
      }
      
      throw new Error('No edited image received from Gemini API');
    } catch (error) {
      console.error('Error editing image:', error);
      throw new Error(`Failed to edit image: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  async styleTransfer(sourceImageBase64: string, prompt: string): Promise<string> {
    try {
      const cleanBase64 = sourceImageBase64.includes(',') 
        ? sourceImageBase64.split(',')[1] 
        : sourceImageBase64;

      const requestBody = {
        contents: [
          {
            parts: [
              {
                text: `Transform the provided image with this artistic style: ${prompt}. Maintain the original composition but apply the requested artistic style.`
              },
              {
                inlineData: {
                  mimeType: 'image/png',
                  data: cleanBase64
                }
              }
            ]
          }
        ]
      };

      const response = await this.makeRequest('gemini-2.5-flash', requestBody);
      
      for (const candidate of response.candidates) {
        for (const part of candidate.content.parts) {
          if (part.inlineData?.data) {
            return `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
          }
        }
      }
      
      throw new Error('No styled image received from Gemini API');
    } catch (error) {
      console.error('Error in style transfer:', error);
      throw new Error(`Failed to apply style: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  async composeImages(images: string[], prompt: string): Promise<string> {
    try {
      const imageParts = images.map(img => {
        const cleanBase64 = img.includes(',') ? img.split(',')[1] : img;
        return {
          inlineData: {
            mimeType: 'image/png',
            data: cleanBase64
          }
        };
      });

      const requestBody = {
        contents: [
          {
            parts: [
              {
                text: `Create a new composition using the provided images according to this instruction: ${prompt}`
              },
              ...imageParts
            ]
          }
        ]
      };

      const response = await this.makeRequest('gemini-2.5-flash', requestBody);
      
      for (const candidate of response.candidates) {
        for (const part of candidate.content.parts) {
          if (part.inlineData?.data) {
            return `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
          }
        }
      }
      
      throw new Error('No composed image received from Gemini API');
    } catch (error) {
      console.error('Error composing images:', error);
      throw new Error(`Failed to compose images: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }
}

export const geminiService = new GeminiDirectService(process.env.GOOGLE_AI_API_KEY!);
