export interface GeneratedImage {
  id: string;
  url: string;
  prompt: string;
  createdAt: Date;
  type: 'generated' | 'edited' | 'styled' | 'composed';
}

export interface ImageGenerationRequest {
  prompt: string;
  aspectRatio?: '1:1' | '16:9' | '9:16' | '4:3';
  style?: string;
}

export interface ImageEditRequest {
  prompt: string;
  imageData: string;
  operation: 'edit' | 'inpaint' | 'remove' | 'add';
}

export interface StyleTransferRequest {
  sourceImage: string;
  prompt: string;
  styleDescription?: string;
}

export interface MultiImageRequest {
  images: string[];
  prompt: string;
  compositionType: 'blend' | 'composite' | 'collage';
}

export interface ApiResponse {
  success: boolean;
  imageUrl?: string;
  error?: string;
}
