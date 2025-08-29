import { NextResponse } from 'next/server';

export async function GET() {
  try {
    const apiKey = process.env.GOOGLE_AI_API_KEY;
    
    if (!apiKey) {
      return NextResponse.json({ 
        success: false, 
        error: 'GOOGLE_AI_API_KEY not found in environment variables' 
      });
    }

    // Test basic API connectivity
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`
    );

    if (!response.ok) {
      const errorText = await response.text();
      return NextResponse.json({
        success: false,
        error: 'API key authentication failed',
        details: errorText,
        status: response.status
      });
    }

    const models = await response.json();
    
    return NextResponse.json({
      success: true,
      apiKeyPresent: true,
      apiKeyPrefix: apiKey.substring(0, 20) + '...',
      modelsCount: models.models?.length || 0,
      availableModels: models.models?.map((m: any) => m.name) || [],
      imageModelsAvailable: models.models?.filter((m: any) => 
        m.name.toLowerCase().includes('image') || 
        m.name.toLowerCase().includes('vision') ||
        m.name.toLowerCase().includes('preview')
      ).map((m: any) => m.name) || []
    });

  } catch (error) {
    return NextResponse.json({
      success: false,
      error: 'Failed to test API key',
      details: error instanceof Error ? error.message : 'Unknown error'
    });
  }
}
