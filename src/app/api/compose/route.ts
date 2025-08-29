import { NextRequest, NextResponse } from 'next/server';
import { geminiService } from '@/lib/gemini-rest';

export async function POST(request: NextRequest) {
  try {
    const { prompt, images } = await request.json();

    if (!prompt || !images || !Array.isArray(images) || images.length === 0) {
      return NextResponse.json({ error: 'Prompt and images array are required' }, { status: 400 });
    }

    const imageUrl = await geminiService.composeImages(images, prompt);
    
    return NextResponse.json({ 
      success: true, 
      imageUrl,
      prompt 
    });
  } catch (error) {
    console.error('Compose images error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to compose images' },
      { status: 500 }
    );
  }
}
