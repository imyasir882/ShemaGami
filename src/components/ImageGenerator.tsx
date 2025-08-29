'use client';

import { useState } from 'react';
import { Button } from './ui/Button';
import { Textarea } from './ui/Textarea';
import { LoadingSpinner } from './ui/LoadingSpinner';
import { ImageDisplay } from './ui/ImageDisplay';
import { Sparkles, Download, Copy } from 'lucide-react';

export default function ImageGenerator() {
  const [prompt, setPrompt] = useState('');
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const examplePrompts = [
    'A photorealistic close-up portrait of a serene Japanese garden with cherry blossoms in full bloom, soft morning light filtering through the trees',
    'A minimalist, modern living room with floor-to-ceiling windows, neutral tones, and clean geometric furniture',
    'Create a vibrant, kawaii-style sticker of a happy corgi wearing sunglasses with a transparent background',
    'A high-resolution product photograph of an elegant ceramic coffee mug on a marble surface with studio lighting',
    'A futuristic cityscape at night with neon lights and flying cars in a cyberpunk art style',
    'An oil painting of a majestic mountain landscape during golden hour in the style of the Hudson River School'
  ];

  const handleGenerate = async () => {
    if (!prompt.trim()) return;

    setIsLoading(true);
    setError(null);
    
    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ prompt }),
      });

      const data = await response.json();
      
      if (data.success) {
        setGeneratedImage(data.imageUrl);
      } else {
        setError(data.error || 'Failed to generate image');
      }
    } catch (err) {
      setError('Network error occurred');
    } finally {
      setIsLoading(false);
    }
  };

  const handleExampleClick = (examplePrompt: string) => {
    setPrompt(examplePrompt);
  };

  const handleCopyPrompt = async (text: string) => {
    await navigator.clipboard.writeText(text);
  };

  return (
    <div className="space-y-6">
      <div className="glass-effect p-6 rounded-xl">
        <div className="flex items-center space-x-2 mb-4">
          <Sparkles className="h-5 w-5 text-indigo-600" />
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
            Text to Image Generation
          </h2>
        </div>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Describe the image you want to create
            </label>
            <Textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Enter a detailed description of the image you want to generate..."
              rows={4}
              className="w-full"
            />
          </div>

          <Button 
            onClick={handleGenerate} 
            disabled={!prompt.trim() || isLoading}
            className="w-full"
          >
            {isLoading ? <LoadingSpinner /> : 'Generate Image'}
          </Button>

          {error && (
            <div className="p-3 bg-red-100 border border-red-400 text-red-700 rounded">
              {error}
            </div>
          )}
        </div>
      </div>

      {/* Example Prompts */}
      <div className="glass-effect p-6 rounded-xl">
        <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">
          Example Prompts
        </h3>
        <div className="grid gap-3">
          {examplePrompts.map((example, index) => (
            <div 
              key={index}
              className="p-3 bg-gray-50 dark:bg-gray-800 rounded-lg cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors group"
              onClick={() => handleExampleClick(example)}
            >
              <div className="flex items-start justify-between">
                <p className="text-sm text-gray-600 dark:text-gray-300 flex-1">
                  {example}
                </p>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleCopyPrompt(example);
                  }}
                  className="ml-2 p-1 text-gray-400 hover:text-gray-600 opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <Copy className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Generated Image */}
      {generatedImage && (
        <div className="glass-effect p-6 rounded-xl">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-medium text-gray-900 dark:text-white">
              Generated Image
            </h3>
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                const link = document.createElement('a');
                link.href = generatedImage;
                link.download = 'shema-gami-generated.png';
                link.click();
              }}
            >
              <Download className="h-4 w-4 mr-2" />
              Download
            </Button>
          </div>
          <ImageDisplay src={generatedImage} alt="Generated image" />
        </div>
      )}
    </div>
  );
}
