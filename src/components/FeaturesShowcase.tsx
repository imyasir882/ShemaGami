'use client';

import { useState } from 'react';
import { Button } from './ui/Button';
import { Card } from './ui/Card';
import { ImageDisplay } from './ui/ImageDisplay';
import { Download, RefreshCw } from 'lucide-react';

const demoImages = [
  {
    prompt: "A photorealistic close-up of a steaming cup of coffee on a wooden table with morning sunlight",
    url: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNTEyIiBoZWlnaHQ9IjUxMiIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9ImEiIHgxPSIwJSIgeTE9IjAlIiB4Mj0iMTAwJSIgeTI9IjEwMCUiPjxzdG9wIG9mZnNldD0iMCUiIHN0eWxlPSJzdG9wLWNvbG9yOiM4YjVjZjY7c3RvcC1vcGFjaXR5OjEiLz48c3RvcCBvZmZzZXQ9IjEwMCUiIHN0eWxlPSJzdG9wLWNvbG9yOiNlZjQ0NDQ7c3RvcC1vcGFjaXR5OjEiLz48L2xpbmVhckdyYWRpZW50PjwvZGVmcz48cmVjdCB3aWR0aD0iNTEyIiBoZWlnaHQ9IjUxMiIgZmlsbD0idXJsKCNhKSIvPjx0ZXh0IHg9IjI1NiIgeT0iMjQwIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMjAiIGZpbGw9IndoaXRlIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIj5Db2ZmZWUgQ3VwPC90ZXh0Pjx0ZXh0IHg9IjI1NiIgeT0iMjgwIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTQiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC44KSIgdGV4dC1hbmNob3I9Im1pZGRsZSI+UGhvdG9yZWFsaXN0aWMgRGVtbzwvdGV4dD48L3N2Zz4=",
    type: "Photorealistic"
  },
  {
    prompt: "A kawaii-style sticker of a happy panda eating bamboo with pastel colors",
    url: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNTEyIiBoZWlnaHQ9IjUxMiIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9ImIiIHgxPSIwJSIgeTE9IjAlIiB4Mj0iMTAwJSIgeTI9IjEwMCUiPjxzdG9wIG9mZnNldD0iMCUiIHN0eWxlPSJzdG9wLWNvbG9yOiNmZGY0ZmY7c3RvcC1vcGFjaXR5OjEiLz48c3RvcCBvZmZzZXQ9IjEwMCUiIHN0eWxlPSJzdG9wLWNvbG9yOiNmZGNkZjA7c3RvcC1vcGFjaXR5OjEiLz48L2xpbmVhckdyYWRpZW50PjwvZGVmcz48cmVjdCB3aWR0aD0iNTEyIiBoZWlnaHQ9IjUxMiIgZmlsbD0idXJsKCNiKSIvPjxjaXJjbGUgY3g9IjI1NiIgY3k9IjIwMCIgcj0iODAiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC42KSIvPjx0ZXh0IHg9IjI1NiIgeT0iMzIwIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMjAiIGZpbGw9IiM4YjVjZjYiIHRleHQtYW5jaG9yPSJtaWRkbGUiPvCfkLwgUGFuZGEgU3RpY2tlcjwvdGV4dD48dGV4dCB4PSIyNTYiIHk9IjM1MCIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjE0IiBmaWxsPSJyZ2JhKDEzOSw5MiwyNDYsMC44KSIgdGV4dC1hbmNob3I9Im1pZGRsZSI+S2F3YWlpIFN0eWxlPC90ZXh0Pjwvc3ZnPg==",
    type: "Kawaii Style"
  },
  {
    prompt: "A modern minimalist logo for a tech startup with geometric shapes",
    url: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNTEyIiBoZWlnaHQ9IjUxMiIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9ImMiIHgxPSIwJSIgeTE9IjAlIiB4Mj0iMTAwJSIgeTI9IjEwMCUiPjxzdG9wIG9mZnNldD0iMCUiIHN0eWxlPSJzdG9wLWNvbG9yOiMzYjgyZjY7c3RvcC1vcGFjaXR5OjEiLz48c3RvcCBvZmZzZXQ9IjEwMCUiIHN0eWxlPSJzdG9wLWNvbG9yOiMxZDRlZDg7c3RvcC1vcGFjaXR5OjEiLz48L2xpbmVhckdyYWRpZW50PjwvZGVmcz48cmVjdCB3aWR0aD0iNTEyIiBoZWlnaHQ9IjUxMiIgZmlsbD0iI2Y5ZmFmYiIvPjxwb2x5Z29uIHBvaW50cz0iMjU2LDE1MCAzMzYsMjAwIDMzNiwzMDAgMjU2LDM1MCAxNzYsMzAwIDE3NiwyMDAiIGZpbGw9InVybCgjYykiLz48dGV4dCB4PSIyNTYiIHk9IjQwMCIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjE4IiBmaWxsPSIjMzc0MTUxIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIj5UZWNoIExvZ288L3RleHQ+PC9zdmc+",
    type: "Logo Design"
  }
];

export default function FeaturesShowcase() {
  const [activeDemo, setActiveDemo] = useState(0);

  return (
    <div className="space-y-8">
      <Card title="Features Showcase" subtitle="Explore the capabilities of ShemaGami">
        <div className="grid md:grid-cols-3 gap-6">
          {demoImages.map((demo, index) => (
            <div
              key={index}
              className={`cursor-pointer rounded-lg border-2 transition-all ${
                activeDemo === index 
                  ? 'border-indigo-500 ring-2 ring-indigo-200' 
                  : 'border-gray-200 hover:border-indigo-300'
              }`}
              onClick={() => setActiveDemo(index)}
            >
              <ImageDisplay src={demo.url} alt={demo.type} className="rounded-t-lg" />
              <div className="p-3">
                <h4 className="font-medium text-gray-900 dark:text-white">{demo.type}</h4>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                  {demo.prompt.substring(0, 60)}...
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
          <h4 className="font-medium text-gray-900 dark:text-white mb-2">
            Current Demo: {demoImages[activeDemo].type}
          </h4>
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
            <strong>Prompt:</strong> {demoImages[activeDemo].prompt}
          </p>
          <div className="flex space-x-2">
            <Button
              size="sm"
              onClick={() => setActiveDemo((prev) => (prev + 1) % demoImages.length)}
            >
              <RefreshCw className="h-4 w-4 mr-2" />
              Next Demo
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                const link = document.createElement('a');
                link.href = demoImages[activeDemo].url;
                link.download = `demo-${demoImages[activeDemo].type.toLowerCase().replace(' ', '-')}.png`;
                link.click();
              }}
            >
              <Download className="h-4 w-4 mr-2" />
              Download
            </Button>
          </div>
        </div>
      </Card>

      <div className="grid md:grid-cols-2 gap-6">
        <Card title="🎨 Generation Capabilities">
          <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
            <li>• Photorealistic scenes and portraits</li>
            <li>• Artistic illustrations and paintings</li>
            <li>• Product photography and mockups</li>
            <li>• Logo design with text rendering</li>
            <li>• Minimalist and negative space designs</li>
            <li>• Comic panels and sequential art</li>
          </ul>
        </Card>

        <Card title="✨ Editing Features">
          <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
            <li>• Add or remove objects seamlessly</li>
            <li>• Semantic inpainting and masking</li>
            <li>• Lighting and atmosphere changes</li>
            <li>• Style transfer between images</li>
            <li>• Multi-image composition</li>
            <li>• Iterative conversational editing</li>
          </ul>
        </Card>
      </div>
    </div>
  );
}
