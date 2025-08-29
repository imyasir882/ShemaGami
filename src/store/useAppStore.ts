import { create } from 'zustand';
import { GeneratedImage } from '@/types';

interface AppState {
  images: GeneratedImage[];
  currentImage: GeneratedImage | null;
  isLoading: boolean;
  error: string | null;
  addImage: (image: GeneratedImage) => void;
  setCurrentImage: (image: GeneratedImage | null) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  clearImages: () => void;
}

export const useAppStore = create<AppState>((set) => ({
  images: [],
  currentImage: null,
  isLoading: false,
  error: null,
  
  addImage: (image) => set((state) => ({ 
    images: [image, ...state.images],
    currentImage: image 
  })),
  
  setCurrentImage: (image) => set({ currentImage: image }),
  
  setLoading: (isLoading) => set({ isLoading }),
  
  setError: (error) => set({ error }),
  
  clearImages: () => set({ images: [], currentImage: null }),
}));
