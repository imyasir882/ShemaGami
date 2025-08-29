'use client';

import React, { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { Button } from './ui/Button';
import { Textarea } from './ui/Textarea';
import { LoadingSpinner } from './ui/LoadingSpinner';
import { ImageDisplay } from './ui/ImageDisplay';
import { Upload, Edit3, Download } from 'lucide-react';

export default function ImageEditor() {
  const [sourceImage, setSourceImage] = useState<string | null>(null);
  const [prompt, setPrompt] = useState('');
  const [editedImage, setEditedImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const onDrop = useCallback((acceptedFiles: File[]) => {
    const file = acceptedFiles[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setSourceImage(reader.result as string);
        setEditedImage(null);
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

  const exampleEdits = [
    'Add a rainbow in the sky',
    'Change the time to sunset with warm golden lighting',
    'Remove all people from the image',
    'Add a waterfall in the background',
    'Change the season to winter with snow',
    'Transform into a black and white photograph'
  ];

  const handleEdit = async () => {
    if (!sourceImage || !prompt.trim()) return;

    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/edit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          imageData: sourceImage,
          prompt,
        }),
      });

      const data = await response.json();

      if (data.success) {
        setEditedImage(data.imageUrl);
      } else {
        setError(data.error || 'Failed to edit image');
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
          <Edit3 className="h-5 w-5 text-indigo-600" />
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
            Image Editing
          </h2>
        </div>

        {/* Upload Area */}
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
              <p className="text-gray-600 mb-2">Drag & drop an image here, or click to select</p>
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
                What changes would you like to make?
              </label>
              <Textarea
                value={prompt}
                onChange={(e: any) => setPrompt(e.target.value)}
                placeholder="Describe the edits you want to make to the image..."
                rows={3}
                className="w-full"
              />
            </div>

            <Button
              onClick={handleEdit}
              disabled={!sourceImage || !prompt.trim() || isLoading}
              className="w-full"
            >
              {isLoading ? <LoadingSpinner /> : 'Edit Image'}
            </Button>

            {error && (
              <div className="p-3 bg-red-100 border border-red-400 text-red-700 rounded">
                {error}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Example Edits */}
      {sourceImage && (
        <div className="glass-effect p-6 rounded-xl">
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">
            Quick Edit Ideas
          </h3>
          <div className="grid gap-2">
            {exampleEdits.map((example, index) => (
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

      {/* Edited Image */}
      {editedImage && (
        <div className="glass-effect p-6 rounded-xl">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-medium text-gray-900 dark:text-white">
              Edited Image
            </h3>
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                const link = document.createElement('a');
                link.href = editedImage;
                link.download = 'shema-gami-edited.png';
                link.click();
              }}
            >
              <Download className="h-4 w-4 mr-2" />
              Download
            </Button>
          </div>
          <ImageDisplay src={editedImage} alt="Edited image" />
        </div>
      )}
    </div>
  );
}
