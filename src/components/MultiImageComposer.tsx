'use client';

import React, { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { Button } from './ui/Button';
import { Textarea } from './ui/Textarea';
import { LoadingSpinner } from './ui/LoadingSpinner';
import { ImageDisplay } from './ui/ImageDisplay';
import { Upload, Layers, Download, X } from 'lucide-react';

export default function MultiImageComposer() {
  const [uploadedImages, setUploadedImages] = useState<string[]>([]);
  const [prompt, setPrompt] = useState('');
  const [composedImage, setComposedImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const onDrop = useCallback((acceptedFiles: File[]) => {
    acceptedFiles.forEach((file) => {
      const reader = new FileReader();
      reader.onload = () => {
        setUploadedImages((prev) => [...prev, reader.result as string]);
        setComposedImage(null);
        setError(null);
      };
      reader.readAsDataURL(file);
    });
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.png', '.jpg', '.jpeg', '.gif', '.webp']
    },
    multiple: true
  });

  const compositionExamples = [
    'Create a new image by combining the elements from the provided images into a surreal landscape',
    'Blend the architectural elements from all images into a futuristic cityscape',
    'Compose a collage-style artwork using elements from each image with artistic transitions',
    'Merge the characters from different images into a single group portrait',
    'Create a fantasy scene by combining elements from all images in a magical setting',
    'Design a modern poster layout incorporating elements from all the provided images'
  ];

  const removeImage = (index: number) => {
    setUploadedImages((prev) => prev.filter((_, i) => i !== index));
  };

  const handleCompose = async () => {
    if (uploadedImages.length < 2 || !prompt.trim()) return;

    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/compose', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          images: uploadedImages,
          prompt,
        }),
      });

      const data = await response.json();

      if (data.success) {
        setComposedImage(data.imageUrl);
      } else {
        setError(data.error || 'Failed to compose images');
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
          <Layers className="h-5 w-5 text-indigo-600" />
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
            Multi-Image Composition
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
            <p className="text-indigo-600">Drop your images here...</p>
          ) : (
            <div>
              <p className="text-gray-600 mb-2">Upload multiple images to compose (2 or more)</p>
              <p className="text-sm text-gray-500">Supports PNG, JPG, JPEG, GIF, WebP</p>
            </div>
          )}
        </div>

        {uploadedImages.length > 0 && (
          <div className="mt-6">
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-3">
              Uploaded Images ({uploadedImages.length})
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {uploadedImages.map((image, index) => (
                <div key={index} className="relative group">
                  <ImageDisplay
                    src={image}
                    alt={`Upload ${index + 1}`}
                    className="aspect-square object-cover"
                  />
                  <button
                    onClick={() => removeImage(index)}
                    className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-600"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {uploadedImages.length >= 2 && (
          <div className="mt-6 space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                How would you like to compose these images?
              </label>
              <Textarea
                value={prompt}
                onChange={(e: any) => setPrompt(e.target.value)}
                placeholder="Describe how you want to combine and compose the images..."
                rows={3}
                className="w-full"
              />
            </div>

            <Button
              onClick={handleCompose}
              disabled={uploadedImages.length < 2 || !prompt.trim() || isLoading}
              className="w-full"
            >
              {isLoading ? <LoadingSpinner /> : 'Compose Images'}
            </Button>

            {error && (
              <div className="p-3 bg-red-100 border border-red-400 text-red-700 rounded">
                {error}
              </div>
            )}
          </div>
        )}
      </div>

      {uploadedImages.length >= 2 && (
        <div className="glass-effect p-6 rounded-xl">
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">
            Composition Ideas
          </h3>
          <div className="grid gap-2">
            {compositionExamples.map((example, index) => (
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

      {composedImage && (
        <div className="glass-effect p-6 rounded-xl">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-medium text-gray-900 dark:text-white">
              Composed Image
            </h3>
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                const link = document.createElement('a');
                link.href = composedImage;
                link.download = 'shema-gami-composed.png';
                link.click();
              }}
            >
              <Download className="h-4 w-4 mr-2" />
              Download
            </Button>
          </div>
          <ImageDisplay src={composedImage} alt="Composed image" />
        </div>
      )}
    </div>
  );
}
