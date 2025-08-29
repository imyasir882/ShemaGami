'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import StatusDashboard from '@/components/StatusDashboard';

export default function DebugPage() {
  const [testResults, setTestResults] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const runAPITests = async () => {
    setIsLoading(true);
    setTestResults([]);
    
    const tests = [
      {
        name: 'Basic API Key Test',
        test: async () => {
          const response = await fetch('/api/test-api-key');
          return response.json();
        }
      },
      {
        name: 'Text Generation Test',
        test: async () => {
          const response = await fetch('https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=AIzaSyCachb35ov4N276UgjCBCmRK1lfvgt9OGE', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              contents: [{ parts: [{ text: 'Say hello in exactly 3 words' }] }]
            }),
          });
          return response.json();
        }
      },
      {
        name: 'Image Preview Model Test',
        test: async () => {
          const response = await fetch('https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-image-preview:generateContent?key=AIzaSyCachb35ov4N276UgjCBCmRK1lfvgt9OGE', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              contents: [{ parts: [{ text: 'Generate a simple red circle' }] }]
            }),
          });
          if (response.ok) {
            return response.json();
          } else {
            return { error: await response.text(), status: response.status };
          }
        }
      },
      {
        name: 'Available Models List',
        test: async () => {
          const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=AIzaSyCachb35ov4N276UgjCBCmRK1lfvgt9OGE`);
          return response.json();
        }
      },
      {
        name: 'Our Generate API Test',
        test: async () => {
          const response = await fetch('/api/generate', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ prompt: 'A red circle on white background' }),
          });
          return response.json();
        }
      }
    ];

    for (const testCase of tests) {
      try {
        console.log(`🧪 Running ${testCase.name}...`);
        const result = await testCase.test();
        setTestResults(prev => [...prev, {
          name: testCase.name,
          success: true,
          result
        }]);
      } catch (error) {
        setTestResults(prev => [...prev, {
          name: testCase.name,
          success: false,
          error: error instanceof Error ? error.message : 'Unknown error'
        }]);
      }
    }
    
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 p-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-white mb-4">🔧 Gemini API Debug Center</h1>
          <p className="text-blue-200">
            Comprehensive testing to diagnose why image generation isn't working
          </p>
        </div>

        <div className="glass-card p-6 mb-6">
          <h2 className="text-xl font-semibold text-white mb-4">Quick Diagnosis</h2>
          <Button
            onClick={runAPITests}
            disabled={isLoading}
            className="w-full"
          >
            {isLoading ? '🔄 Running Tests...' : '🧪 Run All API Tests'}
          </Button>
        </div>

        {/* Status Dashboard */}
        <StatusDashboard />
        
        {/* Test Results */}

        {testResults.length > 0 && (
          <div className="space-y-4">
            {testResults.map((result, index) => (
              <div key={index} className="glass-card p-4">
                <div className="flex items-center gap-2 mb-2">
                  <span className={result.success ? '✅' : '❌'}>
                    {result.success ? '✅' : '❌'}
                  </span>
                  <h3 className="font-semibold text-white">{result.name}</h3>
                </div>
                
                {result.success ? (
                  <div className="bg-green-900/20 border border-green-500/30 rounded p-3">
                    <pre className="text-green-100 text-sm overflow-auto max-h-40">
                      {JSON.stringify(result.result, null, 2)}
                    </pre>
                  </div>
                ) : (
                  <div className="bg-red-900/20 border border-red-500/30 rounded p-3">
                    <p className="text-red-200 text-sm">{result.error}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        <div className="glass-card p-6 mt-6">
          <h2 className="text-xl font-semibold text-white mb-4">🎯 Expected Issues & Solutions</h2>
          <div className="space-y-3 text-blue-200">
            <div>
              <strong className="text-white">Issue 1:</strong> Gemini 2.5 Flash Image Preview model not available
              <br />
              <span className="text-sm text-blue-300">
                Solution: The model might be in limited preview or requires special access
              </span>
            </div>
            <div>
              <strong className="text-white">Issue 2:</strong> API key doesn't have image generation permissions
              <br />
              <span className="text-sm text-blue-300">
                Solution: Check Google AI Studio for available models and permissions
              </span>
            </div>
            <div>
              <strong className="text-white">Issue 3:</strong> Wrong API endpoint or format
              <br />
              <span className="text-sm text-blue-300">
                Solution: Google's image generation might use a different service (Imagen, Vertex AI)
              </span>
            </div>
          </div>
        </div>

        <div className="glass-card p-6 mt-6">
          <h2 className="text-xl font-semibold text-white mb-4">🔗 Helpful Resources</h2>
          <div className="space-y-2 text-blue-200">
            <p>
              <strong>Google AI Studio:</strong>{' '}
              <a href="https://aistudio.google.com/" target="_blank" className="text-blue-400 hover:text-blue-300">
                Check available models and test your API key
              </a>
            </p>
            <p>
              <strong>Gemini API Docs:</strong>{' '}
              <a href="https://ai.google.dev/gemini-api/docs" target="_blank" className="text-blue-400 hover:text-blue-300">
                Official documentation
              </a>
            </p>
            <p>
              <strong>Imagen API:</strong>{' '}
              <a href="https://cloud.google.com/vertex-ai/docs/generative-ai/image/overview" target="_blank" className="text-blue-400 hover:text-blue-300">
                Google's dedicated image generation service
              </a>
            </p>
          </div>
        </div>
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
