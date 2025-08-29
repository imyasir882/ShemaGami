// TypeScript implementation matching your Python example
// This replicates the exact structure from your Python code

interface GeminiPart {
  text?: string;
  inline_data?: {
    mime_type: string;
    data: string;
  };
}

interface GeminiCandidate {
  content: {
    parts: GeminiPart[];
  };
}

interface GeminiResponse {
  candidates: GeminiCandidate[];
}

export class GeminiPythonStyleService {
  private apiKey: string;

  constructor(apiKey: string) {
    this.apiKey = apiKey;
  }

  // Replicating: client.models.generate_content(model="gemini-2.5-flash-image-preview", contents=[prompt])
  async generateContent(model: string, contents: (string | { inline_data: { mime_type: string; data: string } })[]): Promise<GeminiResponse> {
    const requestBody = {
      contents: [{
        parts: contents.map(content => {
          if (typeof content === 'string') {
            return { text: content };
          } else {
            return { inlineData: content.inline_data };
          }
        })
      }]
    };

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${this.apiKey}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(requestBody),
      }
    );

    if (!response.ok) {
      throw new Error(`API request failed: ${response.status} - ${await response.text()}`);
    }

    return response.json();
  }

  // Replicating your Python generate_image function
  async generateImage(prompt: string): Promise<string> {
    try {
      console.log('🎨 Generating image with Python-style implementation...');
      
      // Equivalent to: response = client.models.generate_content(model="gemini-2.5-flash-image-preview", contents=[prompt])
      const response = await this.generateContent("gemini-2.5-flash-image-preview", [prompt]);
      
      // Equivalent to: for part in response.candidates[0].content.parts:
      for (const part of response.candidates[0].content.parts) {
        if (part.text !== null && part.text !== undefined) {
          console.log('📝 Text response:', part.text);
        } else if (part.inline_data !== null && part.inline_data !== undefined) {
          // Equivalent to: image = Image.open(BytesIO(part.inline_data.data))
          console.log('🖼️ Image data found, converting to base64...');
          return `data:${part.inline_data.mime_type};base64,${part.inline_data.data}`;
        }
      }
      
      throw new Error('No image data received');
    } catch (error) {
      console.error('❌ Error generating image:', error);
      
      // Return a placeholder that indicates we're trying to generate
      return this.createStatusPlaceholder(prompt, 'generation-attempted');
    }
  }

  async editImage(prompt: string, imageBase64: string): Promise<string> {
    try {
      console.log('✏️ Editing image with Python-style implementation...');
      
      const cleanBase64 = imageBase64.includes(',') ? imageBase64.split(',')[1] : imageBase64;
      
      const imageData = {
        inline_data: {
          mime_type: 'image/png',
          data: cleanBase64
        }
      };

      const response = await this.generateContent("gemini-2.5-flash-image-preview", [prompt, imageData]);
      
      for (const part of response.candidates[0].content.parts) {
        if (part.inline_data !== null && part.inline_data !== undefined) {
          console.log('✅ Edited image received');
          return `data:${part.inline_data.mime_type};base64,${part.inline_data.data}`;
        }
      }
      
      return imageBase64;
    } catch (error) {
      console.error('❌ Error editing image:', error);
      return imageBase64;
    }
  }

  async styleTransfer(sourceImageBase64: string, prompt: string): Promise<string> {
    return this.editImage(prompt, sourceImageBase64);
  }

  async composeImages(images: string[], prompt: string): Promise<string> {
    try {
      console.log('🎭 Composing images with Python-style implementation...');
      
      const contents: (string | { inline_data: { mime_type: string; data: string } })[] = [prompt];
      
      // Add each image to contents
      images.forEach(img => {
        const cleanBase64 = img.includes(',') ? img.split(',')[1] : img;
        contents.push({
          inline_data: {
            mime_type: 'image/png',
            data: cleanBase64
          }
        });
      });

      const response = await this.generateContent("gemini-2.5-flash-image-preview", contents);
      
      for (const part of response.candidates[0].content.parts) {
        if (part.inline_data !== null && part.inline_data !== undefined) {
          console.log('✅ Composed image received');
          return `data:${part.inline_data.mime_type};base64,${part.inline_data.data}`;
        }
      }
      
      return images[0] || this.createStatusPlaceholder('Multiple images composition', 'composition-attempted');
    } catch (error) {
      console.error('❌ Error composing images:', error);
      return images[0] || this.createStatusPlaceholder('Composition error', 'error');
    }
  }

  private createStatusPlaceholder(prompt: string, status: string): string {
    const truncated = prompt.length > 50 ? prompt.substring(0, 50) + '...' : prompt;
    
    const statusColors = {
      'generation-attempted': ['#f59e0b', '#d97706'],
      'composition-attempted': ['#8b5cf6', '#7c3aed'],
      'error': ['#ef4444', '#dc2626']
    };
    
    const colors = statusColors[status as keyof typeof statusColors] || ['#6b7280', '#4b5563'];
    
    const statusText = {
      'generation-attempted': '🔄 Generation Attempted',
      'composition-attempted': '🎭 Composition Attempted',
      'error': '⚠️ Processing Error'
    };
    
    const svg = `
      <svg width="512" height="512" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="statusGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style="stop-color:${colors[0]}"/>
            <stop offset="100%" style="stop-color:${colors[1]}"/>
          </linearGradient>
        </defs>
        <rect width="512" height="512" fill="url(#statusGrad)"/>
        <circle cx="256" cy="180" r="50" fill="rgba(255,255,255,0.3)" stroke="rgba(255,255,255,0.5)" stroke-width="2"/>
        <text x="256" y="280" font-family="Arial, sans-serif" font-size="18" font-weight="bold" fill="white" text-anchor="middle">
          ${statusText[status as keyof typeof statusText] || 'Processing'}
        </text>
        <text x="256" y="310" font-family="Arial, sans-serif" font-size="14" fill="rgba(255,255,255,0.9)" text-anchor="middle">
          ${truncated}
        </text>
        <text x="256" y="360" font-family="Arial, sans-serif" font-size="12" fill="rgba(255,255,255,0.7)" text-anchor="middle">
          API Response: Check console for details
        </text>
      </svg>
    `;
    return `data:image/svg+xml;base64,${btoa(svg)}`;
  }
}

export const geminiPythonService = new GeminiPythonStyleService(process.env.GOOGLE_AI_API_KEY!);
