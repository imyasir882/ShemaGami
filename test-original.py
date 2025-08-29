# Exact replica of your Python code for testing
# Run this with: python test-original.py

import google.generativeai as genai
import os
from PIL import Image
from io import BytesIO

# Configure the API key
API_KEY = "AIzaSyCachb35ov4N276UgjCBCmRK1lfvgt9OGE"
genai.configure(api_key=API_KEY)

def generate_image(prompt):
    """
    Exact replica of your Python function
    """
    print(f"🎨 Generating image for prompt: {prompt}")
    
    try:
        # Create the client
        client = genai.GenerativeModel("gemini-2.5-flash-image-preview")
        
        # Your exact code
        response = client.generate_content(prompt)
        
        print("📊 Response received, checking parts...")
        
        # Your exact loop
        for part in response.candidates[0].content.parts:
            if part.text is not None:
                print(f"📝 Text part: {part.text}")
            else:
                print("🖼️ Found image data!")
                image = Image.open(BytesIO(part.inline_data.data))
                image.save('generated_image.png')
                print("✅ Image saved as 'generated_image.png'")
                return True
                
    except Exception as e:
        print(f"❌ Error: {type(e).__name__}: {e}")
        return False

def test_basic_gemini():
    """Test if Gemini works at all"""
    try:
        client = genai.GenerativeModel("gemini-1.5-flash")
        response = client.generate_content("Say hello")
        print(f"✅ Basic Gemini works: {response.text}")
        return True
    except Exception as e:
        print(f"❌ Basic Gemini failed: {e}")
        return False

def list_available_models():
    """List all available models"""
    try:
        models = genai.list_models()
        print("📋 Available models:")
        for model in models:
            print(f"  - {model.name}")
            if 'image' in model.name.lower() or 'vision' in model.name.lower():
                print(f"    🖼️ IMAGE MODEL: {model.name}")
    except Exception as e:
        print(f"❌ Failed to list models: {e}")

if __name__ == "__main__":
    print("🧪 Testing original Python implementation...")
    
    # Test 1: Basic functionality
    print("\n1️⃣ Testing basic Gemini...")
    test_basic_gemini()
    
    # Test 2: List models
    print("\n2️⃣ Listing available models...")
    list_available_models()
    
    # Test 3: Your exact image generation
    print("\n3️⃣ Testing your exact image generation code...")
    success = generate_image("A simple red circle on white background")
    
    if success:
        print("🎉 SUCCESS: Image generation worked!")
    else:
        print("😞 FAILED: Image generation did not work")
    
    print("\n✅ Test complete!")
