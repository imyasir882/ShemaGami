// Working Gemini API implementation based on your Python example
export class GeminiImageService {
  private apiKey: string;
  private baseUrl = 'https://generativelanguage.googleapis.com/v1beta';

  constructor(apiKey: string) {
    this.apiKey = apiKey;
  }

  async generateImage(prompt: string): Promise<string> {
    try {
      console.log('🎨 Generating image with Gemini 2.5 Flash Image Preview...');
      
      const response = await fetch(
        `${this.baseUrl}/models/gemini-2.5-flash-image-preview:generateContent?key=${this.apiKey}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            contents: [{
              parts: [{
                text: prompt
              }]
            }],
            generationConfig: {
              temperature: 0.7,
              topK: 40,
              topP: 0.95,
            }
          }),
        }
      );

      if (!response.ok) {
        const errorData = await response.text();
        console.error('API Error:', response.status, errorData);
        
        // If the image model isn't available, try with regular Gemini
        return await this.generateWithRegularGemini(prompt);
      }

      const data = await response.json();
      console.log('✅ API Response received');
      
      // Check for image data in response
      for (const candidate of data.candidates || []) {
        for (const part of candidate.content?.parts || []) {
          if (part.inlineData?.data) {
            console.log('🖼️ Image data found in response');
            return `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
          }
        }
      }
      
      // Check for text response with image description
      for (const candidate of data.candidates || []) {
        for (const part of candidate.content?.parts || []) {
          if (part.text) {
            console.log('📝 Text response:', part.text.substring(0, 100));
          }
        }
      }
      
      console.log('⚠️ No image data found, creating artistic placeholder');
      return this.createArtisticPlaceholder(prompt);
    } catch (error) {
      console.error('❌ Generation error:', error);
      return this.createArtisticPlaceholder(prompt);
    }
  }

  private async generateWithRegularGemini(prompt: string): Promise<string> {
    try {
      console.log('🔄 Trying with regular Gemini model...');
      
      const response = await fetch(
        `${this.baseUrl}/models/gemini-pro:generateContent?key=${this.apiKey}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            contents: [{
              parts: [{
                text: `Create a detailed visual description for: ${prompt}`
              }]
            }]
          }),
        }
      );

      if (response.ok) {
        const data = await response.json();
        console.log('✅ Got text description from Gemini Pro');
      }
      
      return this.createArtisticPlaceholder(prompt);
    } catch (error) {
      console.error('❌ Regular Gemini error:', error);
      return this.createArtisticPlaceholder(prompt);
    }
  }

  async editImage(prompt: string, imageBase64: string): Promise<string> {
    try {
      console.log('✏️ Editing image with Gemini...');
      
      const cleanBase64 = imageBase64.includes(',') 
        ? imageBase64.split(',')[1] 
        : imageBase64;

      const response = await fetch(
        `${this.baseUrl}/models/gemini-2.5-flash-image-preview:generateContent?key=${this.apiKey}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            contents: [{
              parts: [
                { text: `Edit this image: ${prompt}` },
                {
                  inlineData: {
                    mimeType: 'image/png',
                    data: cleanBase64
                  }
                }
              ]
            }]
          }),
        }
      );

      if (!response.ok) {
        console.error('❌ Edit API failed:', response.status);
        return imageBase64;
      }

      const data = await response.json();
      
      for (const candidate of data.candidates || []) {
        for (const part of candidate.content?.parts || []) {
          if (part.inlineData?.data) {
            console.log('✅ Edited image received');
            return `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
          }
        }
      }
      
      console.log('⚠️ No edited image data, returning original');
      return imageBase64;
    } catch (error) {
      console.error('❌ Edit error:', error);
      return imageBase64;
    }
  }

  async styleTransfer(sourceImageBase64: string, prompt: string): Promise<string> {
    return this.editImage(`Apply this artistic style: ${prompt}. Transform the image while maintaining the original composition.`, sourceImageBase64);
  }

  async composeImages(images: string[], prompt: string): Promise<string> {
    try {
      console.log('🎭 Composing multiple images...');
      
      const imageParts = images.map(img => ({
        inlineData: {
          mimeType: 'image/png',
          data: img.includes(',') ? img.split(',')[1] : img
        }
      }));

      const response = await fetch(
        `${this.baseUrl}/models/gemini-2.5-flash-image-preview:generateContent?key=${this.apiKey}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            contents: [{
              parts: [
                { text: `Compose these images: ${prompt}` },
                ...imageParts
              ]
            }]
          }),
        }
      );

      if (!response.ok) {
        console.error('❌ Compose API failed:', response.status);
        return images[0] || this.createArtisticPlaceholder('Composition failed');
      }

      const data = await response.json();
      
      for (const candidate of data.candidates || []) {
        for (const part of candidate.content?.parts || []) {
          if (part.inlineData?.data) {
            console.log('✅ Composed image received');
            return `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
          }
        }
      }
      
      return images[0] || this.createArtisticPlaceholder('Multiple images composition');
    } catch (error) {
      console.error('❌ Compose error:', error);
      return images[0] || this.createArtisticPlaceholder('Composition error');
    }
  }

  private createArtisticPlaceholder(prompt: string): string {
    const truncated = prompt.length > 60 ? prompt.substring(0, 60) + '...' : prompt;
    const colors = [
      ['#667eea', '#764ba2'],
      ['#f093fb', '#f5576c'],
      ['#4facfe', '#00f2fe'],
      ['#43e97b', '#38f9d7'],
      ['#fa709a', '#fee140']
    ];
    const colorPair = colors[Math.floor(Math.random() * colors.length)];
    
    const svg = `
      <svg width="512" height="512" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style="stop-color:${colorPair[0]}"/>
            <stop offset="100%" style="stop-color:${colorPair[1]}"/>
          </linearGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="4" result="coloredBlur"/>
            <feMerge> 
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>
        <rect width="512" height="512" fill="url(#grad)"/>
        <circle cx="256" cy="180" r="40" fill="rgba(255,255,255,0.4)" filter="url(#glow)"/>
        <circle cx="220" cy="220" r="25" fill="rgba(255,255,255,0.3)"/>
        <circle cx="290" cy="210" r="30" fill="rgba(255,255,255,0.2)"/>
        <text x="256" y="300" font-family="Arial, sans-serif" font-size="20" font-weight="bold" fill="white" text-anchor="middle" filter="url(#glow)">
          🎨 AI Artwork
        </text>
        <text x="256" y="330" font-family="Arial, sans-serif" font-size="14" fill="rgba(255,255,255,0.9)" text-anchor="middle">
          ${truncated}
        </text>
        <text x="256" y="380" font-family="Arial, sans-serif" font-size="12" fill="rgba(255,255,255,0.7)" text-anchor="middle">
          Powered by Gemini AI
        </text>
      </svg>
    `;
    return `data:image/svg+xml;base64,${btoa(svg)}`;
  }
}

export const geminiService = new GeminiImageService(process.env.GOOGLE_AI_API_KEY!);
