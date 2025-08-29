import { NextRequest, NextResponse } from 'next/server';
import { geminiService } from '@/lib/gemini-rest';

export async function POST(request: NextRequest) {
  try {
    const { prompt, sourceImage } = await request.json();

    if (!prompt || !sourceImage) {
      return NextResponse.json({ error: 'Prompt and source image are required' }, { status: 400 });
    }

    const imageUrl = await geminiService.styleTransfer(sourceImage, prompt);
    
    return NextResponse.json({ 
      success: true, 
      imageUrl,
      prompt 
    });
  } catch (error) {
    console.error('Style transfer error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to transfer style' },
      { status: 500 }
    );
  }
}
