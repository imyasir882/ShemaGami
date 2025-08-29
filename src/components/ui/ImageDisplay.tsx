import React from 'react';

interface ImageDisplayProps {
  src: string;
  alt: string;
  className?: string;
}

export const ImageDisplay: React.FC<ImageDisplayProps> = ({ 
  src, 
  alt, 
  className = '' 
}) => {
  return (
    <div className={`relative overflow-hidden rounded-lg ${className}`}>
      <img
        src={src}
        alt={alt}
        className="w-full h-auto max-w-full object-contain"
        loading="lazy"
      />
    </div>
  );
};
