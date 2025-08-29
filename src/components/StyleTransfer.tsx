'use client';

import React, { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { Button } from './ui/Button';
import { Textarea } from './ui/Textarea';
import { LoadingSpinner } from './ui/LoadingSpinner';
import { ImageDisplay } from './ui/ImageDisplay';
import { Upload, Palette, Download } from 'lucide-react';

export default function StyleTransfer() {
  const [sourceImage, setSourceImage] = useState<string | null>(null);
  const [prompt, setPrompt] = useState('');
  const [styledImage, setStyledImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const onDrop = useCallback((acceptedFiles: File[]) => {
    const file = acceptedFiles[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setSourceImage(reader.result as string);
        setStyledImage(null);
        setError(null);
      };
      reader.readAsDataURL(file);
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.png', '.jpg', '.jpeg', '.gif', '.webp']
    },
    multiple: false
  });

  const styleExamples = [
    'Transform into the artistic style of Van Gogh with swirling brushstrokes and vibrant colors',
    'Apply a watercolor painting style with soft, flowing colors and paper texture',
    'Convert to a black and white film noir style with dramatic lighting and shadows',
    'Transform into Japanese anime art style with bold outlines and cell shading',
    'Apply impressionist painting style like Monet with loose brushwork and light effects',
    'Convert to cyberpunk digital art with neon colors and futuristic elements'
  ];

  const handleStyleTransfer = async () => {
    if (!sourceImage || !prompt.trim()) return;

    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/style-transfer', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          sourceImage,
          prompt,
        }),
      });

      const data = await response.json();

      if (data.success) {
        setStyledImage(data.imageUrl);
      } else {
        setError(data.error || 'Failed to transfer style');
      }
    } catch (err) {
      setError('Network error occurred');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="glass-effect p-6 rounded-xl">
        <div className="flex items-center space-x-2 mb-4">
          <Palette className="h-5 w-5 text-indigo-600" />
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
            Style Transfer
          </h2>
        </div>

        <div
          {...getRootProps()}
          className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors ${
            isDragActive
              ? 'border-indigo-500 bg-indigo-50'
              : 'border-gray-300 hover:border-indigo-500'
          }`}
        >
          <input {...getInputProps()} />
          <Upload className="mx-auto h-12 w-12 text-gray-400 mb-4" />
          {isDragActive ? (
            <p className="text-indigo-600">Drop your image here...</p>
          ) : (
            <div>
              <p className="text-gray-600 mb-2">Upload an image to transform</p>
              <p className="text-sm text-gray-500">Supports PNG, JPG, JPEG, GIF, WebP</p>
            </div>
          )}
        </div>

        {sourceImage && (
          <div className="mt-6">
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-3">
              Source Image
            </h3>
            <ImageDisplay src={sourceImage} alt="Source image" className="max-w-md mx-auto" />
          </div>
        )}

        {sourceImage && (
          <div className="mt-6 space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Describe the artistic style you want to apply
              </label>
              <Textarea
                value={prompt}
                onChange={(e: any) => setPrompt(e.target.value)}
                placeholder="Transform the image into Van Gogh's style with swirling brushstrokes..."
                rows={3}
                className="w-full"
              />
            </div>

            <Button
              onClick={handleStyleTransfer}
              disabled={!sourceImage || !prompt.trim() || isLoading}
              className="w-full"
            >
              {isLoading ? <LoadingSpinner /> : 'Apply Style'}
            </Button>

            {error && (
              <div className="p-3 bg-red-100 border border-red-400 text-red-700 rounded">
                {error}
              </div>
            )}
          </div>
        )}
      </div>

      {sourceImage && (
        <div className="glass-effect p-6 rounded-xl">
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">
            Style Examples
          </h3>
          <div className="grid gap-2">
            {styleExamples.map((example, index) => (
              <button
                key={index}
                onClick={() => setPrompt(example)}
                className="p-2 text-left bg-gray-50 dark:bg-gray-800 rounded hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors text-sm text-gray-600 dark:text-gray-300"
              >
                {example}
              </button>
            ))}
          </div>
        </div>
      )}

      {styledImage && (
        <div className="glass-effect p-6 rounded-xl">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-medium text-gray-900 dark:text-white">
              Styled Image
            </h3>
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                const link = document.createElement('a');
                link.href = styledImage;
                link.download = 'shema-gami-styled.png';
                link.click();
              }}
            >
              <Download className="h-4 w-4 mr-2" />
              Download
            </Button>
          </div>
          <ImageDisplay src={styledImage} alt="Styled image" />
        </div>
      )}
    </div>
  );
}
