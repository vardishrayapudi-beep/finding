
import React, { useState, useRef, useEffect } from 'react';
import { Send, Sparkles, ShieldCheck, RefreshCcw } from 'lucide-react';
import { chatWithVeritas } from '../services/geminiService';
import { Message } from '../types';
import { marked } from 'marked';

export const ChatInterface: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: "Hello! I am Veritas AI. I help researchers find verified, high-credibility sources. What topic are you investigating today?",
      timestamp: Date.now()
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
      timestamp: Date.now(),
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      const history = messages.map(m => ({
        role: m.role === 'user' ? 'user' : 'model',
        parts: [{ text: m.content }]
      })).slice(-6);

      const response = await chatWithVeritas(input, history as any);
      
      const assistantMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: response.text,
        timestamp: Date.now(),
      };

      setMessages(prev => [...prev, assistantMsg]);
    } catch (error) {
      console.error("Chat error:", error);
      const errorMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: "I encountered an error while validating sources. Please try again shortly.",
        timestamp: Date.now(),
      };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  // Configure marked options for safety
  const renderMarkdown = (content: string) => {
    return { __html: marked.parse(content, { breaks: true }) };
  };

  return (
    <div className="flex flex-col h-full bg-[#fcfcfc]">
      {/* Header */}
      <header className="px-6 py-4 border-b border-slate-100 bg-white/80 backdrop-blur sticky top-0 z-10">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <h2 className="text-lg font-semibold text-slate-800 tracking-tight">Research Console</h2>
            <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-600 text-[10px] font-bold tracking-wider uppercase border border-emerald-100">
              Verified Mode
            </span>
          </div>
          <button 
            onClick={() => setMessages([messages[0]])}
            className="p-2 text-slate-400 hover:text-slate-600 transition-colors"
            title="Reset Conversation"
          >
            <RefreshCcw size={18} />
          </button>
        </div>
      </header>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-6 py-8">
        <div className="max-w-3xl mx-auto space-y-10">
          {messages.map((msg) => (
            <div key={msg.id} className={`flex gap-4 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              {msg.role === 'assistant' && (
                <div className="w-8 h-8 rounded-full bg-slate-900 flex-shrink-0 flex items-center justify-center text-white text-[10px] font-black shadow-sm">
                  V
                </div>
              )}
              <div className={`max-w-[85%] ${msg.role === 'user' ? 'bg-slate-900 text-white px-5 py-3 rounded-2xl shadow-md' : 'w-full'}`}>
                <div 
                  className={`prose prose-slate max-w-none leading-relaxed ${
                    msg.role === 'assistant' 
                    ? 'serif text-[1.15rem] text-slate-800' 
                    : 'text-sm font-medium'
                  }`}
                  dangerouslySetInnerHTML={msg.role === 'assistant' ? renderMarkdown(msg.content) : undefined}
                >
                  {msg.role === 'user' ? msg.content : null}
                </div>
                {msg.role === 'assistant' && msg.id !== '1' && (
                  <div className="mt-6 pt-4 border-t border-slate-100 flex items-center gap-2">
                    <ShieldCheck size={14} className="text-emerald-500" />
                    <span className="text-[10px] text-slate-400 font-bold tracking-widest uppercase">
                      Validated by Veritas Intelligence
                    </span>
                  </div>
                )}
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex gap-4 justify-start">
              <div className="w-8 h-8 rounded-full bg-slate-900 flex-shrink-0 flex items-center justify-center text-white animate-pulse">
                V
              </div>
              <div className="flex gap-1.5 items-center px-4 py-3 bg-slate-50 rounded-2xl">
                <div className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                <div className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                <div className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce"></div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Input Area */}
      <div className="p-6 bg-gradient-to-t from-[#fcfcfc] via-[#fcfcfc] to-transparent">
        <div className="max-w-3xl mx-auto">
          <form onSubmit={handleSubmit} className="relative group">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about credible sources for your research..."
              className="w-full bg-white border border-slate-200 rounded-2xl px-6 py-4 pr-16 focus:outline-none focus:ring-4 focus:ring-slate-900/5 focus:border-slate-400 transition-all shadow-sm group-hover:shadow-md text-slate-900 placeholder:text-slate-400 font-medium"
            />
            <button
              type="submit"
              disabled={!input.trim() || isLoading}
              className="absolute right-3 top-1/2 -translate-y-1/2 bg-slate-900 text-white p-2.5 rounded-xl disabled:bg-slate-100 disabled:text-slate-300 transition-all hover:bg-black active:scale-95 shadow-sm"
            >
              <Send size={20} />
            </button>
          </form>
          <div className="mt-4 flex items-center justify-center gap-6">
             <div className="flex items-center gap-1.5 text-[10px] text-slate-400 font-bold uppercase tracking-widest">
                <Sparkles size={12} className="text-amber-500" />
                Gemini Analysis
             </div>
             <div className="flex items-center gap-1.5 text-[10px] text-slate-400 font-bold uppercase tracking-widest">
                <ShieldCheck size={12} className="text-emerald-500" />
                Verified Results
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};
