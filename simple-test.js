// Simple API test
const API_KEY = 'AIzaSyCachb35ov4N276UgjCBCmRK1lfvgt9OGE';

async function testAPI() {
  console.log('🧪 Testing Gemini API...');
  
  try {
    // Test regular Gemini first
    const textResponse = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${API_KEY}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: 'Say hello' }] }]
        }),
      }
    );

    console.log('📊 Text API Status:', textResponse.status);
    
    if (textResponse.ok) {
      const textData = await textResponse.json();
      console.log('✅ Text works:', textData.candidates?.[0]?.content?.parts?.[0]?.text);
    } else {
      console.log('❌ Text API Error:', await textResponse.text());
    }

    // Test image generation model
    console.log('\n🎨 Testing Image Generation...');
    
    const imageResponse = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-image-preview:generateContent?key=${API_KEY}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: 'Generate a red circle' }] }]
        }),
      }
    );

    console.log('📊 Image API Status:', imageResponse.status);
    
    if (imageResponse.ok) {
      const imageData = await imageResponse.json();
      console.log('📄 Response structure:', Object.keys(imageData));
      
      if (imageData.candidates?.[0]?.content?.parts) {
        imageData.candidates[0].content.parts.forEach((part, i) => {
          console.log(`Part ${i}:`, Object.keys(part));
          if (part.inlineData) console.log('  ✅ Image data found!');
        });
      }
    } else {
      console.log('❌ Image API Error:', await imageResponse.text());
    }
    
  } catch (error) {
    console.log('💥 Error:', error.message);
  }
}

testAPI();
