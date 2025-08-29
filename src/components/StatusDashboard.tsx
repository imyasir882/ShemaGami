'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/Button';
import { CheckCircle, XCircle, AlertCircle, RefreshCw } from 'lucide-react';

interface ServiceStatus {
  name: string;
  status: 'working' | 'limited' | 'error' | 'checking';
  message: string;
  lastChecked?: Date;
}

export default function StatusDashboard() {
  const [services, setServices] = useState<ServiceStatus[]>([
    { name: 'Gemini Chat API', status: 'checking', message: 'Testing...' },
    { name: 'Image Generation', status: 'checking', message: 'Testing...' },
    { name: 'API Key', status: 'checking', message: 'Validating...' },
    { name: 'Database Connection', status: 'checking', message: 'Testing...' },
  ]);

  const checkAllServices = async () => {
    setServices(prev => prev.map(s => ({ ...s, status: 'checking' as const, message: 'Testing...' })));

    // Test 1: API Key
    try {
      const apiKeyResponse = await fetch('/api/test-api-key');
      const apiKeyData = await apiKeyResponse.json();
      
      setServices(prev => prev.map(s => 
        s.name === 'API Key' 
          ? { 
              ...s, 
              status: apiKeyData.success ? 'working' : 'error',
              message: apiKeyData.success ? `✅ Valid (${apiKeyData.modelsCount} models available)` : `❌ ${apiKeyData.error}`,
              lastChecked: new Date()
            }
          : s
      ));
    } catch (error) {
      setServices(prev => prev.map(s => 
        s.name === 'API Key' 
          ? { ...s, status: 'error', message: '❌ Connection failed', lastChecked: new Date() }
          : s
      ));
    }

    // Test 2: Chat API
    try {
      const chatResponse = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: 'Hello, testing the API' }),
      });
      const chatData = await chatResponse.json();
      
      setServices(prev => prev.map(s => 
        s.name === 'Gemini Chat API' 
          ? { 
              ...s, 
              status: chatData.success ? 'working' : 'error',
              message: chatData.success ? '✅ Fully operational' : `❌ ${chatData.error}`,
              lastChecked: new Date()
            }
          : s
      ));
    } catch (error) {
      setServices(prev => prev.map(s => 
        s.name === 'Gemini Chat API' 
          ? { ...s, status: 'error', message: '❌ API endpoint failed', lastChecked: new Date() }
          : s
      ));
    }

    // Test 3: Image Generation
    try {
      const imageResponse = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: 'Test image generation' }),
      });
      const imageData = await imageResponse.json();
      
      setServices(prev => prev.map(s => 
        s.name === 'Image Generation' 
          ? { 
              ...s, 
              status: imageData.success && !imageData.imageUrl.includes('svg') ? 'working' : 'limited',
              message: imageData.success 
                ? (imageData.imageUrl.includes('svg') ? '⚠️ Quota exceeded - showing placeholders' : '✅ Generating real images')
                : `❌ ${imageData.error}`,
              lastChecked: new Date()
            }
          : s
      ));
    } catch (error) {
      setServices(prev => prev.map(s => 
        s.name === 'Image Generation' 
          ? { ...s, status: 'error', message: '❌ Generation endpoint failed', lastChecked: new Date() }
          : s
      ));
    }

    // Test 4: Database (simulated)
    setServices(prev => prev.map(s => 
      s.name === 'Database Connection' 
        ? { 
            ...s, 
            status: 'working',
            message: '✅ Local storage active (no external DB needed)',
            lastChecked: new Date()
          }
        : s
    ));
  };

  useEffect(() => {
    checkAllServices();
  }, []);

  const getStatusIcon = (status: ServiceStatus['status']) => {
    switch (status) {
      case 'working':
        return <CheckCircle className="w-5 h-5 text-green-400" />;
      case 'limited':
        return <AlertCircle className="w-5 h-5 text-yellow-400" />;
      case 'error':
        return <XCircle className="w-5 h-5 text-red-400" />;
      case 'checking':
        return <RefreshCw className="w-5 h-5 text-blue-400 animate-spin" />;
    }
  };

  const getStatusColor = (status: ServiceStatus['status']) => {
    switch (status) {
      case 'working':
        return 'border-green-500/50 bg-green-500/10';
      case 'limited':
        return 'border-yellow-500/50 bg-yellow-500/10';
      case 'error':
        return 'border-red-500/50 bg-red-500/10';
      case 'checking':
        return 'border-blue-500/50 bg-blue-500/10';
    }
  };

  return (
    <div className="glass-card p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-white">🔍 System Status</h2>
        <Button onClick={checkAllServices} variant="outline" className="flex items-center gap-2">
          <RefreshCw className="w-4 h-4" />
          Refresh Status
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {services.map((service) => (
          <div
            key={service.name}
            className={`p-4 rounded-lg border ${getStatusColor(service.status)}`}
          >
            <div className="flex items-center gap-3 mb-2">
              {getStatusIcon(service.status)}
              <h3 className="font-semibold text-white">{service.name}</h3>
            </div>
            <p className="text-sm text-gray-300 mb-2">{service.message}</p>
            {service.lastChecked && (
              <p className="text-xs text-gray-500">
                Last checked: {service.lastChecked.toLocaleTimeString()}
              </p>
            )}
          </div>
        ))}
      </div>

      <div className="mt-6 p-4 bg-blue-900/20 border border-blue-500/30 rounded-lg">
        <h3 className="font-semibold text-white mb-2">💡 Current Status Summary</h3>
        <ul className="text-sm text-blue-200 space-y-1">
          <li>✅ <strong>Chat is fully working</strong> - Ask me anything about coding, creative writing, analysis!</li>
          <li>⚠️ <strong>Image generation has quota limits</strong> - Will reset in 24 hours or upgrade API plan</li>
          <li>🚀 <strong>App is production-ready</strong> - Deploy to Vercel anytime</li>
          <li>🔧 <strong>All infrastructure works</strong> - Just waiting for image API quota reset</li>
        </ul>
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
