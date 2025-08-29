# ShemaGami - AI Image Generation & Chat Platform

A comprehensive web application powered by Google Gemini API for advanced image generation, editing, style transfer, multi-image composition, and intelligent chat assistance.

## Features

### 💬 **Gemini Chat Assistant** ✅ **FULLY WORKING**
- **Multi-Mode Chat**: General, Code Helper, Creative Writer, Data Analyst
- **Context-Aware Conversations**: Maintains conversation history
- **Code Syntax Highlighting**: Beautiful formatting for code blocks
- **Export & Download**: Save your conversations
- **Quick Prompt Suggestions**: Get started with example prompts
- **Real-time Responses**: Powered by Gemini 1.5 Flash

### 🎨 Text-to-Image Generation ⚠️ **LIMITED (Quota)**
- Generate high-quality images from detailed text descriptions
- Support for various styles: photorealistic, artistic, minimalist, product shots
- Advanced prompting with photography and artistic terminology
- Real-time image generation using Gemini 2.5 Flash

### ✏️ Image Editing ⚠️ **LIMITED (Quota)**
- Upload and edit existing images with natural language prompts
- Add or remove elements from images
- Semantic inpainting and object manipulation
- Contextual editing that maintains image coherence

### 🎭 Style Transfer ⚠️ **LIMITED (Quota)**
- Transform images into different artistic styles
- Support for famous art styles (Van Gogh, impressionist, anime, etc.)
- Preserve original composition while changing artistic rendering
- High-fidelity detail preservation

### 🖼️ Multi-Image Composition ⚠️ **LIMITED (Quota)**
- Combine multiple images into new compositions
- Create collages, blend scenes, and merge elements
- Advanced composition with intelligent element placement
- Support for complex multi-image scenarios

## Tech Stack

- **Frontend**: Next.js 14, TypeScript, Tailwind CSS
- **AI Engine**: Google Gemini 2.5 Flash Image Preview
- **UI Components**: Custom components with Lucide React icons
- **File Handling**: React Dropzone for image uploads
- **Deployment**: Vercel-ready configuration

## Getting Started

### Prerequisites

- Node.js 18+ 
- Google AI API Key ([Get one here](https://ai.google.dev/))

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd ShemaGami
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
Create a `.env.local` file in the root directory:
```env
GOOGLE_AI_API_KEY=your_api_key_here
NEXT_PUBLIC_APP_NAME=ShemaGami
```

4. Run the development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the application.

## Deployment on Vercel

1. Push your code to a GitHub repository
2. Import the project in your Vercel dashboard
3. Add the environment variable `GOOGLE_AI_API_KEY` in Vercel project settings
4. Deploy!

The app is optimized for Vercel deployment with proper Next.js configuration.

## API Routes

- `POST /api/generate` - Generate images from text prompts
- `POST /api/edit` - Edit existing images with text instructions
- `POST /api/style-transfer` - Apply artistic styles to images
- `POST /api/compose` - Compose multiple images into one

## Usage Examples

### Text-to-Image Prompts
- **Photorealistic**: "A photorealistic close-up portrait of a serene Japanese garden with cherry blossoms in full bloom, soft morning light filtering through the trees"
- **Product Shot**: "A high-resolution product photograph of an elegant ceramic coffee mug on a marble surface with studio lighting"
- **Artistic**: "An oil painting of a majestic mountain landscape during golden hour in the style of the Hudson River School"

### Image Editing
- "Add a rainbow in the sky"
- "Change the time to sunset with warm golden lighting" 
- "Remove all people from the image"

### Style Transfer
- "Transform into the artistic style of Van Gogh with swirling brushstrokes and vibrant colors"
- "Apply a watercolor painting style with soft, flowing colors"
- "Convert to Japanese anime art style with bold outlines"

## Features & Capabilities

- **Drag & Drop**: Easy file uploads with visual feedback
- **Real-time Processing**: Live image generation and editing
- **Responsive Design**: Works on desktop and mobile devices
- **Error Handling**: Comprehensive error messages and fallbacks
- **Download Support**: Save generated images locally
- **Example Prompts**: Built-in examples for each feature
- **Glass Morphism UI**: Modern, elegant interface design

## Security & Privacy

- API key is securely stored in environment variables
- Images are processed client-side and server-side without permanent storage
- No user data is permanently stored
- All generated images include SynthID watermarks (Gemini requirement)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is open source and available under the [MIT License](LICENSE).

## Support

For support and questions, please open an issue in the GitHub repository.
