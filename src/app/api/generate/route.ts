import { NextRequest, NextResponse } from 'next/server';
import { geminiPythonService } from '@/lib/gemini-python-style';

export async function POST(request: NextRequest) {
  try {
    console.log('🚀 API /generate called');
    const { prompt } = await request.json();
    
    if (!prompt) {
      console.log('❌ No prompt provided');
      return NextResponse.json({ error: 'Prompt is required' }, { status: 400 });
    }

    console.log('📝 Prompt received:', prompt);
    console.log('🔑 API Key available:', !!process.env.GOOGLE_AI_API_KEY);

    const imageUrl = await geminiPythonService.generateImage(prompt);
    
    console.log('✅ Image generated successfully');
    console.log('🖼️ Response type:', typeof imageUrl);
    console.log('📏 Response length:', imageUrl.length);
    
    return NextResponse.json({ 
      success: true, 
      imageUrl,
      prompt 
    });
  } catch (error) {
    console.error('❌ Error generating image:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to generate image', details: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    );
  }
}
