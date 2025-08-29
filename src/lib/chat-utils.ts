// Advanced chat utilities for enhanced Gemini interactions

export class GeminiChatUtils {
  static formatResponse(text: string): string {
    // Enhanced formatting for better display
    return text
      .replace(/```(\w+)?\n([\s\S]*?)```/g, '<pre class="code-block"><code>$2</code></pre>')
      .replace(/`([^`]+)`/g, '<code class="inline-code">$1</code>')
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*(.*?)\*/g, '<em>$1</em>')
      .replace(/^#{1}\s+(.*$)/gm, '<h1>$1</h1>')
      .replace(/^#{2}\s+(.*$)/gm, '<h2>$1</h2>')
      .replace(/^#{3}\s+(.*$)/gm, '<h3>$1</h3>')
      .replace(/^\-\s+(.*$)/gm, '<li>$1</li>')
      .replace(/(<li>[\s\S]*<\/li>)/g, '<ul>$1</ul>');
  }

  static getPromptSuggestions(): Array<{category: string, prompts: string[]}> {
    return [
      {
        category: "💻 Programming Help",
        prompts: [
          "Debug this JavaScript error: [paste your error]",
          "Explain how async/await works in JavaScript",
          "Create a Python function to handle file uploads",
          "What's the difference between React hooks and class components?",
          "Help me optimize this SQL query",
          "Write unit tests for this function"
        ]
      },
      {
        category: "🎨 Creative Writing",
        prompts: [
          "Write a short story about AI and creativity",
          "Create a compelling product description for my app",
          "Help me write a professional email",
          "Generate ideas for a blog post about technology",
          "Write a poem about the beauty of code",
          "Create engaging social media captions"
        ]
      },
      {
        category: "📊 Analysis & Research",
        prompts: [
          "Analyze the pros and cons of different web frameworks",
          "Summarize the latest trends in AI development",
          "Compare different database solutions for my project",
          "Explain the impact of quantum computing on encryption",
          "Research market opportunities in AI image generation",
          "Break down this complex technical concept"
        ]
      },
      {
        category: "🚀 Project Planning",
        prompts: [
          "Help me plan a web application architecture",
          "Create a project timeline for an AI startup",
          "What technologies should I use for real-time chat?",
          "Design a database schema for user management",
          "Plan a deployment strategy for my Next.js app",
          "Create a checklist for launching a SaaS product"
        ]
      },
      {
        category: "🎯 Learning & Education",
        prompts: [
          "Explain machine learning concepts for beginners",
          "What are the best practices for API design?",
          "How do I get started with TypeScript?",
          "Teach me about cloud computing fundamentals",
          "What's new in modern JavaScript (ES2024)?",
          "Explain microservices architecture"
        ]
      }
    ];
  }

  static createSystemPrompt(userMessage: string, context?: string): string {
    return `You are an expert AI assistant integrated into ShemaGami, a web application for AI-powered image generation and chat. 

Current context: The user is interacting with you through a Next.js web app that uses Google Gemini AI. The image generation features are currently limited due to API quotas, but the chat functionality is fully operational.

${context ? `Additional context: ${context}` : ''}

User message: ${userMessage}

Please provide a helpful, detailed, and well-formatted response. Use markdown formatting where appropriate, and be conversational yet professional.`;
  }

  static extractCodeBlocks(text: string): Array<{language: string, code: string}> {
    const codeBlockRegex = /```(\w+)?\n([\s\S]*?)```/g;
    const blocks: Array<{language: string, code: string}> = [];
    let match;

    while ((match = codeBlockRegex.exec(text)) !== null) {
      blocks.push({
        language: match[1] || 'text',
        code: match[2].trim()
      });
    }

    return blocks;
  }

  static generateSessionId(): string {
    return `chat_${Date.now()}_${Math.random().toString(36).substring(2, 15)}`;
  }
}

export interface ChatSession {
  id: string;
  title: string;
  messages: Array<{
    id: string;
    role: 'user' | 'assistant';
    content: string;
    timestamp: Date;
  }>;
  createdAt: Date;
  updatedAt: Date;
}

export class ChatSessionManager {
  private static STORAGE_KEY = 'gemini_chat_sessions';

  static saveSessions(sessions: ChatSession[]): void {
    if (typeof window !== 'undefined') {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(sessions));
    }
  }

  static loadSessions(): ChatSession[] {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem(this.STORAGE_KEY);
      if (stored) {
        return JSON.parse(stored).map((session: any) => ({
          ...session,
          createdAt: new Date(session.createdAt),
          updatedAt: new Date(session.updatedAt),
          messages: session.messages.map((msg: any) => ({
            ...msg,
            timestamp: new Date(msg.timestamp)
          }))
        }));
      }
    }
    return [];
  }

  static createSession(title: string): ChatSession {
    return {
      id: GeminiChatUtils.generateSessionId(),
      title: title || 'New Chat',
      messages: [],
      createdAt: new Date(),
      updatedAt: new Date()
    };
  }

  static updateSession(sessions: ChatSession[], sessionId: string, updates: Partial<ChatSession>): ChatSession[] {
    return sessions.map(session => 
      session.id === sessionId 
        ? { ...session, ...updates, updatedAt: new Date() }
        : session
    );
  }
}
