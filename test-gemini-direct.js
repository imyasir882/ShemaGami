// Direct API test to verify Gemini Image Generation works

const API_KEY = 'AIzaSyCachb35ov4N276UgjCBCmRK1lfvgt9OGE';

async function testGeminiImageGeneration() {
  console.log('🧪 Testing direct Gemini API call...');
  
  const requestBody = {
    contents: [{
      parts: [{ text: 'Create a simple red circle on white background' }]
    }]
  };

  try {
    console.log('📡 Making API request to Gemini...');
    
    const { default: fetch } = await import('node-fetch');
    
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash-thinking-exp:generateContent?key=${API_KEY}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(requestBody),
      }
    );

    console.log('📊 Response status:', response.status);
    console.log('📋 Response headers:', Object.fromEntries(response.headers.entries()));

    if (!response.ok) {
      const errorText = await response.text();
      console.error('❌ API Error:', errorText);
      return;
    }

    const data = await response.json();
    console.log('✅ API Response received');
    console.log('📄 Response keys:', Object.keys(data));

    if (data.candidates && data.candidates[0]) {
      console.log('� Candidate content:', JSON.stringify(data.candidates[0], null, 2));
    }

  } catch (error) {
    console.error('💥 Network/parsing error:', error);
  }
}

// Alternative test with image preview model
async function testImagePreviewModel() {
  console.log('🎨 Testing Gemini 2.5 Flash Image Preview model...');
  
  const requestBody = {
    contents: [{
      parts: [{ text: 'Generate a beautiful sunset over mountains' }]
    }]
  };

  try {
    const { default: fetch } = await import('node-fetch');
    
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-image-preview:generateContent?key=${API_KEY}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(requestBody),
      }
    );

    console.log('📊 Image Preview Model Status:', response.status);

    if (!response.ok) {
      const errorText = await response.text();
      console.error('❌ Image Preview Error:', errorText);
      return;
    }

    const data = await response.json();
    console.log('📄 Image Preview Response keys:', Object.keys(data));
    
    if (data.candidates && data.candidates[0]) {
      console.log('🎯 First candidate structure:', Object.keys(data.candidates[0]));
      console.log('📋 Content structure:', Object.keys(data.candidates[0].content || {}));
      console.log('🧩 Parts:', data.candidates[0].content?.parts?.map(p => Object.keys(p)) || []);
    }

  } catch (error) {
    console.error('💥 Image Preview Error:', error);
  }
}

// Run both tests
async function runAllTests() {
  await testGeminiImageGeneration();
  console.log('\n' + '='.repeat(50) + '\n');
  await testImagePreviewModel();
}

runAllTests().catch(console.error);
