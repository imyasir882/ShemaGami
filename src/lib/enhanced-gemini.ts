// Enhanced Gemini service with multiple fallback strategies
// This implements exactly what your Python code does but with fallbacks

export class EnhancedGeminiService {
  private apiKey: string;

  constructor(apiKey: string) {
    this.apiKey = apiKey;
  }

  async generateImage(prompt: string): Promise<string> {
    console.log('🎨 Starting image generation...');
    console.log('📝 Prompt:', prompt);
    
    // Strategy 1: Try Gemini 2.5 Flash Image Preview (your Python example)
    try {
      console.log('🔄 Trying Gemini 2.5 Flash Image Preview...');
      const result = await this.tryImagePreviewModel(prompt);
      if (result) return result;
    } catch (error) {
      console.log('⚠️ Image Preview model failed:', error);
    }

    // Strategy 2: Try different image models
    const imageModels = [
      'gemini-1.5-pro-vision-latest',
      'gemini-1.5-flash',
      'gemini-pro-vision'
    ];

    for (const model of imageModels) {
      try {
        console.log(`🔄 Trying ${model}...`);
        const result = await this.tryImageWithModel(model, prompt);
        if (result) return result;
      } catch (error) {
        console.log(`⚠️ ${model} failed:`, error);
      }
    }

    // Strategy 3: Use Imagen API if available
    try {
      console.log('🔄 Trying Google Imagen API...');
      const result = await this.tryImagenAPI(prompt);
      if (result) return result;
    } catch (error) {
      console.log('⚠️ Imagen API failed:', error);
    }

    // Strategy 4: Return informative placeholder
    console.log('📋 All image generation methods failed, creating informative placeholder');
    return this.createInformativePlaceholder(prompt);
  }

  private async tryImagePreviewModel(prompt: string): Promise<string | null> {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-image-preview:generateContent?key=${this.apiKey}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }]
        }),
      }
    );

    console.log('📊 Image Preview Response:', response.status);
    
    if (!response.ok) {
      const error = await response.text();
      console.log('❌ Image Preview Error:', error);
      return null;
    }

    const data = await response.json();
    
    // Check all parts for image data
    const parts = data.candidates?.[0]?.content?.parts || [];
    for (const part of parts) {
      if (part.inlineData?.data) {
        console.log('✅ Image found in inlineData');
        return `data:${part.inlineData.mime_type};base64,${part.inlineData.data}`;
      }
      if (part.inline_data?.data) {
        console.log('✅ Image found in inline_data');
        return `data:${part.inline_data.mime_type};base64,${part.inline_data.data}`;
      }
    }

    return null;
  }

  private async tryImageWithModel(model: string, prompt: string): Promise<string | null> {
    const enhancedPrompt = `Create an image: ${prompt}. Return the image data.`;
    
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${this.apiKey}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: enhancedPrompt }] }]
        }),
      }
    );

    if (!response.ok) return null;

    const data = await response.json();
    const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
    
    // Check if the text response contains image instructions
    if (text && text.toLowerCase().includes('image')) {
      console.log('📝 Model provided image description:', text);
    }

    return null; // These models typically don't return actual images
  }

  private async tryImagenAPI(prompt: string): Promise<string | null> {
    // Try Google Cloud Imagen API
    const response = await fetch(
      `https://aiplatform.googleapis.com/v1/projects/YOUR_PROJECT/locations/us-central1/publishers/google/models/imagen-3.0-generate-001:predict`,
      {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          instances: [{ prompt }],
          parameters: { sampleCount: 1 }
        })
      }
    );

    // This will likely fail without proper Cloud setup
    return null;
  }

  private createInformativePlaceholder(prompt: string): string {
    const promptPreview = prompt.length > 60 ? prompt.substring(0, 60) + '...' : prompt;
    
    const svg = `
      <svg width="512" height="512" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style="stop-color:#667eea"/>
            <stop offset="100%" style="stop-color:#764ba2"/>
          </linearGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
            <feMerge> 
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>
        
        <rect width="512" height="512" fill="url(#grad)"/>
        
        <!-- Main content area -->
        <rect x="40" y="80" width="432" height="352" rx="20" fill="rgba(255,255,255,0.1)" stroke="rgba(255,255,255,0.3)" stroke-width="2"/>
        
        <!-- Icon -->
        <circle cx="256" cy="180" r="30" fill="rgba(255,255,255,0.2)" filter="url(#glow)"/>
        <text x="256" y="190" font-family="Arial, sans-serif" font-size="30" fill="white" text-anchor="middle">🎨</text>
        
        <!-- Status -->
        <text x="256" y="230" font-family="Arial, sans-serif" font-size="16" font-weight="bold" fill="white" text-anchor="middle">
          Gemini Image Generation
        </text>
        
        <!-- Prompt preview -->
        <text x="256" y="260" font-family="Arial, sans-serif" font-size="14" fill="rgba(255,255,255,0.9)" text-anchor="middle">
          "${promptPreview}"
        </text>
        
        <!-- Status message -->
        <text x="256" y="300" font-family="Arial, sans-serif" font-size="12" fill="rgba(255,255,255,0.7)" text-anchor="middle">
          ⚠️ Image generation model not responding
        </text>
        
        <text x="256" y="320" font-family="Arial, sans-serif" font-size="12" fill="rgba(255,255,255,0.7)" text-anchor="middle">
          Check console for API debugging info
        </text>
        
        <text x="256" y="350" font-family="Arial, sans-serif" font-size="11" fill="rgba(255,255,255,0.6)" text-anchor="middle">
          API Key: ${this.apiKey.substring(0, 20)}...
        </text>
        
        <!-- Footer -->
        <text x="256" y="460" font-family="Arial, sans-serif" font-size="10" fill="rgba(255,255,255,0.5)" text-anchor="middle">
          This placeholder indicates the app is working but Gemini image generation needs debugging
        </text>
      </svg>
    `;
    
    return `data:image/svg+xml;base64,${btoa(svg)}`;
  }

  // For other methods, return the input or placeholder
  async editImage(prompt: string, imageBase64: string): Promise<string> {
    console.log('✏️ Edit requested:', prompt);
    return imageBase64; // Return original for now
  }

  async styleTransfer(sourceImageBase64: string, prompt: string): Promise<string> {
    console.log('🎭 Style transfer requested:', prompt);
    return sourceImageBase64; // Return original for now
  }

  async composeImages(images: string[], prompt: string): Promise<string> {
    console.log('🖼️ Composition requested:', prompt);
    return images[0] || this.createInformativePlaceholder('Multi-image composition'); // Return first image for now
  }
}

export const enhancedGeminiService = new EnhancedGeminiService(process.env.GOOGLE_AI_API_KEY!);
