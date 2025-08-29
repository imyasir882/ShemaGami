import { NextRequest, NextResponse } from 'next/server';
import { geminiService } from '@/lib/gemini-rest';

export async function POST(request: NextRequest) {
  try {
    const { prompt, imageData } = await request.json();

    if (!prompt || !imageData) {
      return NextResponse.json({ error: 'Prompt and image data are required' }, { status: 400 });
    }

    const imageUrl = await geminiService.editImage(prompt, imageData);
    
    return NextResponse.json({ 
      success: true, 
      imageUrl,
      prompt 
    });
  } catch (error) {
    console.error('Edit image error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to edit image' },
      { status: 500 }
    );
  }
}
