import { NextRequest, NextResponse } from 'next/server';

interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

export async function POST(request: NextRequest) {
  try {
    const { message, systemPrompt, mode, history } = await request.json();
    
    if (!message) {
      return NextResponse.json({ error: 'Message is required' }, { status: 400 });
    }

    const apiKey = process.env.GOOGLE_AI_API_KEY;
    if (!apiKey) {
      return NextResponse.json({ error: 'API key not configured' }, { status: 500 });
    }

    console.log(`💬 Chat request [${mode}]:`, message);

    // Enhanced prompt construction based on mode
    let enhancedPrompt = message;
    
    if (systemPrompt) {
      enhancedPrompt = `${systemPrompt}\n\nUser: ${message}\n\nAssistant:`;
    }

    // Add conversation context if available
    if (history && history.length > 0) {
      const contextMessages = history.slice(-5).map((msg: ChatMessage) => 
        `${msg.role === 'user' ? 'User' : 'Assistant'}: ${msg.content}`
      ).join('\n');
      
      enhancedPrompt = `Previous conversation:\n${contextMessages}\n\n${enhancedPrompt}`;
    }

    // Use the reliable Gemini 1.5 Flash model for text generation
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          contents: [{
            parts: [{ text: enhancedPrompt }]
          }],
          generationConfig: {
            temperature: mode === 'creative' ? 0.9 : mode === 'code' ? 0.3 : 0.7,
            topK: 40,
            topP: 0.95,
            maxOutputTokens: mode === 'analysis' ? 4096 : 2048,
          },
          safetySettings: [
            {
              category: "HARM_CATEGORY_HARASSMENT",
              threshold: "BLOCK_MEDIUM_AND_ABOVE"
            },
            {
              category: "HARM_CATEGORY_HATE_SPEECH",
              threshold: "BLOCK_MEDIUM_AND_ABOVE"
            },
            {
              category: "HARM_CATEGORY_SEXUALLY_EXPLICIT",
              threshold: "BLOCK_MEDIUM_AND_ABOVE"
            },
            {
              category: "HARM_CATEGORY_DANGEROUS_CONTENT",
              threshold: "BLOCK_MEDIUM_AND_ABOVE"
            }
          ]
        }),
      }
    );

    if (!response.ok) {
      const errorText = await response.text();
      console.error('❌ Gemini API error:', errorText);
      return NextResponse.json(
        { error: 'Failed to get response from Gemini', details: errorText },
        { status: 500 }
      );
    }

    const data = await response.json();
    const responseText = data.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!responseText) {
      console.error('❌ No response text received:', data);
      return NextResponse.json(
        { error: 'No response received from Gemini' },
        { status: 500 }
      );
    }

    console.log('✅ Chat response generated successfully');
    
    // Format response based on mode
    let formattedResponse = responseText.trim();
    
    if (mode === 'code') {
      // Enhance code responses
      formattedResponse = `${formattedResponse}\n\n💡 **Tip**: Copy any code blocks above and test them in your environment. Need more help? Ask me to explain any part!`;
    } else if (mode === 'creative') {
      // Add creative flair
      formattedResponse = `${formattedResponse}\n\n✨ **Creative Note**: Feel free to ask me to refine, expand, or take this in a different direction!`;
    } else if (mode === 'analysis') {
      // Add analytical summary
      formattedResponse = `${formattedResponse}\n\n📊 **Summary**: This analysis covers the key points above. Would you like me to dive deeper into any specific aspect?`;
    }
    
    return NextResponse.json({
      success: true,
      response: formattedResponse,
      mode
    });

  } catch (error) {
    console.error('❌ Error in chat endpoint:', error);
    return NextResponse.json(
      { 
        error: 'Internal server error', 
        details: error instanceof Error ? error.message : 'Unknown error' 
      },
      { status: 500 }
    );
  }
}
