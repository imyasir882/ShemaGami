'use client';

import { useState } from 'react';
import GeminiChat from '@/components/GeminiChat';
import { Button } from '@/components/ui/Button';
import { Code, BookOpen, Lightbulb, Zap, FileText, Calculator } from 'lucide-react';

export default function EnhancedChatPage() {
  const [chatMode, setChatMode] = useState<'general' | 'code' | 'creative' | 'analysis'>('general');

  const modes = [
    {
      id: 'general',
      label: 'General Chat',
      icon: Zap,
      description: 'Ask anything - I\'m here to help!',
      systemPrompt: 'You are a helpful AI assistant. Provide clear, concise, and helpful responses.',
      placeholder: 'Ask me anything...'
    },
    {
      id: 'code',
      label: 'Code Helper',
      icon: Code,
      description: 'Programming assistance and debugging',
      systemPrompt: 'You are an expert programming assistant. Help with code, debugging, architecture, and best practices. Always provide working code examples when relevant.',
      placeholder: 'Describe your coding challenge or paste your code for review...'
    },
    {
      id: 'creative',
      label: 'Creative Writer',
      icon: FileText,
      description: 'Creative writing and content generation',
      systemPrompt: 'You are a creative writing assistant. Help with storytelling, content creation, copywriting, and creative expression.',
      placeholder: 'What would you like me to help you write?'
    },
    {
      id: 'analysis',
      label: 'Data Analyst',
      icon: Calculator,
      description: 'Research, analysis, and insights',
      systemPrompt: 'You are a research and analysis expert. Provide thorough analysis, insights, and data-driven recommendations.',
      placeholder: 'What would you like me to analyze or research?'
    }
  ];

  const quickActions = {
    general: [
      "What's the weather like for coding today?",
      "Explain artificial intelligence in simple terms",
      "Help me brainstorm ideas for my next project",
      "What are the latest tech trends I should know about?"
    ],
    code: [
      "Review this code for bugs and improvements",
      "Explain how to implement authentication in Next.js",
      "Help me optimize this database query",
      "What's the best way to handle errors in React?"
    ],
    creative: [
      "Write a compelling product description",
      "Create a story about a programmer's adventure",
      "Help me write better documentation",
      "Generate creative names for my startup"
    ],
    analysis: [
      "Analyze the pros and cons of microservices",
      "Research the current state of AI image generation",
      "Compare different cloud hosting options",
      "What are the market opportunities in AI tools?"
    ]
  };

  return (
    <div className="max-w-6xl mx-auto p-6">
      {/* Mode Selection */}
      <div className="glass-card p-6 mb-6">
        <h2 className="text-2xl font-bold text-white mb-4">🧠 Enhanced Gemini Chat Modes</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {modes.map((mode) => {
            const Icon = mode.icon;
            return (
              <button
                key={mode.id}
                onClick={() => setChatMode(mode.id as any)}
                className={`p-4 rounded-xl border transition-all text-left ${
                  chatMode === mode.id
                    ? 'bg-blue-500/20 border-blue-400 ring-2 ring-blue-400/50'
                    : 'bg-white/5 border-white/20 hover:bg-white/10'
                }`}
              >
                <Icon className={`w-8 h-8 mb-3 ${
                  chatMode === mode.id ? 'text-blue-400' : 'text-white'
                }`} />
                <h3 className="font-semibold text-white mb-1">{mode.label}</h3>
                <p className="text-sm text-blue-200">{mode.description}</p>
              </button>
            );
          })}
        </div>

        {/* Quick Actions */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-3">
            ⚡ Quick Start Prompts for {modes.find(m => m.id === chatMode)?.label}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            {quickActions[chatMode].map((prompt, index) => (
              <button
                key={index}
                onClick={() => {
                  // We'll pass this to the chat component
                  const event = new CustomEvent('usePrompt', { detail: prompt });
                  window.dispatchEvent(event);
                }}
                className="p-3 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-left text-sm text-blue-200 transition-all"
              >
                "{prompt}"
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Chat Interface */}
      <div className="glass-card p-1">
        <GeminiChat 
          key={chatMode} // Force re-render when mode changes
          systemPrompt={modes.find(m => m.id === chatMode)?.systemPrompt}
          placeholder={modes.find(m => m.id === chatMode)?.placeholder}
          mode={chatMode}
        />
      </div>

      <style jsx>{`
        .glass-card {
          background: rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.2);
          border-radius: 16px;
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
        }
      `}</style>
    </div>
  );
}
