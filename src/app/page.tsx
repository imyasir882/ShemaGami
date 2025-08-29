'use client';

import { useState } from 'react';
import ImageGenerator from '@/components/ImageGenerator';
import ImageEditor from '@/components/ImageEditor';
import StyleTransfer from '@/components/StyleTransfer';
import MultiImageComposer from '@/components/MultiImageComposer';
import GeminiChat from '@/components/GeminiChat';
import { Sparkles, Edit3, Palette, Layers, MessageCircle } from 'lucide-react';

type Tab = 'generate' | 'edit' | 'style' | 'compose' | 'chat';

export default function Home() {
  const [activeTab, setActiveTab] = useState<Tab>('chat'); // Start with chat since it works

  const tabs = [
    { id: 'chat' as Tab, label: 'Chat', icon: MessageCircle, description: 'AI Assistant' },
    { id: 'generate' as Tab, label: 'Generate', icon: Sparkles, description: 'Text to Image' },
    { id: 'edit' as Tab, label: 'Edit', icon: Edit3, description: 'Image Editing' },
    { id: 'style' as Tab, label: 'Style', icon: Palette, description: 'Style Transfer' },
    { id: 'compose' as Tab, label: 'Compose', icon: Layers, description: 'Multi-Image' },
  ];

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="border-b border-white/10 bg-white/5 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-2">
              <Sparkles className="h-8 w-8 text-indigo-600" />
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                ShemaGami
              </h1>
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex items-center gap-2 text-sm">
                <span className="text-green-400">💬 Chat: ✅</span>
                <span className="text-yellow-400">🎨 Images: ⚠️ Limited</span>
              </div>
              <a 
                href="/chat" 
                className="text-sm text-green-400 hover:text-green-300 underline font-medium"
              >
                🚀 Enhanced Chat
              </a>
              <a 
                href="/debug" 
                className="text-sm text-indigo-400 hover:text-indigo-300 underline"
              >
                🔧 Debug Console
              </a>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                Powered by Google Gemini AI
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation Tabs */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex space-x-1 bg-white/10 backdrop-blur-sm rounded-xl p-1 mb-8">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 px-4 py-3 rounded-lg text-sm font-medium transition-all ${
                  activeTab === tab.id
                    ? 'bg-white text-gray-900 shadow-sm'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-white/50'
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Tab Content */}
        <div className="animate-fade-in">
          {activeTab === 'chat' && <GeminiChat />}
          {activeTab === 'generate' && <ImageGenerator />}
          {activeTab === 'edit' && <ImageEditor />}
          {activeTab === 'style' && <StyleTransfer />}
          {activeTab === 'compose' && <MultiImageComposer />}
        </div>
      </div>
    </div>
  );
}
