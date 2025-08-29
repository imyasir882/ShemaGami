'use client';

import React from 'react';

interface CodeBlockProps {
  code: string;
  language?: string;
}

export function CodeBlock({ code, language = 'text' }: CodeBlockProps) {
  const copyToClipboard = () => {
    navigator.clipboard.writeText(code);
  };

  // Simple syntax highlighting for common languages
  const highlightCode = (code: string, lang: string) => {
    if (lang === 'javascript' || lang === 'js' || lang === 'typescript' || lang === 'ts') {
      return code
        .replace(/\b(const|let|var|function|class|import|export|return|if|else|for|while|try|catch)\b/g, '<span class="text-purple-400">$1</span>')
        .replace(/\b(true|false|null|undefined)\b/g, '<span class="text-blue-400">$1</span>')
        .replace(/"([^"]*)"/g, '<span class="text-green-400">"$1"</span>')
        .replace(/'([^']*)'/g, '<span class="text-green-400">\'$1\'</span>')
        .replace(/\/\/.*$/gm, '<span class="text-gray-500">$&</span>')
        .replace(/\/\*[\s\S]*?\*\//g, '<span class="text-gray-500">$&</span>');
    } else if (lang === 'python' || lang === 'py') {
      return code
        .replace(/\b(def|class|import|from|return|if|elif|else|for|while|try|except|with|as)\b/g, '<span class="text-purple-400">$1</span>')
        .replace(/\b(True|False|None)\b/g, '<span class="text-blue-400">$1</span>')
        .replace(/"([^"]*)"/g, '<span class="text-green-400">"$1"</span>')
        .replace(/'([^']*)'/g, '<span class="text-green-400">\'$1\'</span>')
        .replace(/#.*$/gm, '<span class="text-gray-500">$&</span>');
    } else if (lang === 'css') {
      return code
        .replace(/([a-zA-Z-]+)(\s*:\s*)/g, '<span class="text-blue-400">$1</span>$2')
        .replace(/:(.*?);/g, ': <span class="text-green-400">$1</span>;')
        .replace(/\/\*[\s\S]*?\*\//g, '<span class="text-gray-500">$&</span>');
    }
    
    return code;
  };

  return (
    <div className="relative group my-4">
      <div className="flex items-center justify-between bg-gray-800 px-4 py-2 rounded-t-lg border border-gray-700">
        <span className="text-sm text-gray-300 font-mono">{language}</span>
        <button
          onClick={copyToClipboard}
          className="text-xs text-gray-400 hover:text-gray-200 opacity-0 group-hover:opacity-100 transition-opacity"
        >
          Copy
        </button>
      </div>
      <pre className="bg-gray-900 border border-gray-700 border-t-0 rounded-b-lg p-4 overflow-x-auto">
        <code 
          className="text-sm text-gray-100 font-mono"
          dangerouslySetInnerHTML={{ 
            __html: highlightCode(code, language) 
          }}
        />
      </pre>
    </div>
  );
}

interface FormattedMessageProps {
  content: string;
}

export function FormattedMessage({ content }: FormattedMessageProps) {
  // Split content into code blocks and regular text
  const parts = content.split(/(```[\w]*\n[\s\S]*?```)/g);
  
  return (
    <div className="space-y-2">
      {parts.map((part, index) => {
        if (part.startsWith('```')) {
          const match = part.match(/```(\w*)\n([\s\S]*?)```/);
          if (match) {
            const [, language, code] = match;
            return <CodeBlock key={index} code={code.trim()} language={language || 'text'} />;
          }
        }
        
        // Regular text with basic markdown formatting
        const formattedText = part
          .replace(/\*\*(.*?)\*\*/g, '<strong class="font-bold text-white">$1</strong>')
          .replace(/\*(.*?)\*/g, '<em class="italic">$1</em>')
          .replace(/`([^`]+)`/g, '<code class="bg-gray-700 px-1 py-0.5 rounded text-blue-300 font-mono text-sm">$1</code>')
          .replace(/^#{1}\s+(.*$)/gm, '<h1 class="text-xl font-bold text-white mt-4 mb-2">$1</h1>')
          .replace(/^#{2}\s+(.*$)/gm, '<h2 class="text-lg font-bold text-white mt-3 mb-2">$1</h2>')
          .replace(/^#{3}\s+(.*$)/gm, '<h3 class="text-md font-bold text-white mt-2 mb-1">$1</h3>')
          .replace(/^\-\s+(.*$)/gm, '<li class="ml-4">• $1</li>')
          .replace(/\n\n/g, '<br/><br/>');

        return (
          <div 
            key={index} 
            className="text-gray-100 leading-relaxed"
            dangerouslySetInnerHTML={{ __html: formattedText }}
          />
        );
      })}
    </div>
  );
}
