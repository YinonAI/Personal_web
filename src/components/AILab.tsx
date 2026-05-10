'use client';

import {useState} from 'react';
import {useTranslations} from 'next-intl';
import {Send, Bot, Sparkles} from 'lucide-react';
import {motion} from 'framer-motion';

export default function AILab() {
  const t = useTranslations('AILab');
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<{id: string, role: string, content: string}[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;
    
    const userMessage = { id: Date.now().toString(), role: 'user', content: input };
    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    setInput('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: newMessages })
      });

      if (!response.body) throw new Error('No body');

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let aiContent = '';
      
      const aiMessageId = (Date.now() + 1).toString();
      setMessages(prev => [...prev, { id: aiMessageId, role: 'assistant', content: '' }]);

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        aiContent += decoder.decode(value, {stream: true});
        setMessages(prev => {
          const updated = [...prev];
          const lastIndex = updated.length - 1;
          updated[lastIndex] = { ...updated[lastIndex], content: aiContent };
          return updated;
        });
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full relative z-10">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-extrabold mb-3 text-white tracking-tight" style={{fontFamily: 'var(--font-outfit)'}}>
          {t('title')}
        </h2>
        <div className="section-line mx-auto mb-4" />
        <p className="text-[#6b6f85] font-medium">Interactive Vercel AI SDK integration.</p>
      </div>

      <div className="glass-panel rounded-3xl flex flex-col h-[450px]">
        {/* Chat Header */}
        <div className="px-6 py-4 border-b border-white/[0.06] flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-blue-600 flex items-center justify-center">
            <Sparkles size={14} className="text-white" />
          </div>
          <div>
            <div className="text-sm font-semibold text-white">AI Assistant</div>
            <div className="text-xs text-emerald-400 flex items-center gap-1.5">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Online
            </div>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {messages.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-[#6b6f85] gap-4">
              <div className="w-16 h-16 rounded-2xl bg-white/[0.03] border border-white/[0.06] flex items-center justify-center">
                <Bot size={32} className="text-purple-500/40" />
              </div>
              <p className="font-medium text-center text-sm">Start a conversation to see the AI agent in action.</p>
            </div>
          ) : (
            messages.map(m => (
              <motion.div
                key={m.id}
                initial={{opacity: 0, y: 10}}
                animate={{opacity: 1, y: 0}}
                className={`flex gap-3 ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {m.role !== 'user' && (
                  <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-purple-500 to-blue-600 flex items-center justify-center shrink-0 mt-1">
                    <Bot size={14} className="text-white" />
                  </div>
                )}
                <div className={`max-w-[80%] rounded-2xl p-4 text-sm leading-relaxed ${
                  m.role === 'user' 
                    ? 'bg-gradient-to-br from-blue-600 to-purple-600 text-white rounded-tr-sm' 
                    : 'bg-white/[0.04] border border-white/[0.06] text-[#e0e0ea] rounded-tl-sm'
                }`}>
                  {m.content}
                </div>
              </motion.div>
            ))
          )}
          {isLoading && (
            <div className="flex gap-3 items-center">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-purple-500 to-blue-600 flex items-center justify-center">
                <Bot size={14} className="text-white animate-pulse" />
              </div>
              <div className="flex gap-1.5 p-3">
                <span className="w-2 h-2 bg-purple-400/40 rounded-full animate-bounce" style={{animationDelay: '0ms'}} />
                <span className="w-2 h-2 bg-purple-400/40 rounded-full animate-bounce" style={{animationDelay: '150ms'}} />
                <span className="w-2 h-2 bg-purple-400/40 rounded-full animate-bounce" style={{animationDelay: '300ms'}} />
              </div>
            </div>
          )}
        </div>
        
        {/* Input */}
        <form onSubmit={handleSubmit} className="p-4 border-t border-white/[0.06]">
          <div className="relative flex items-center">
            <input
              className="w-full bg-white/[0.04] text-white rounded-xl pl-5 pr-12 py-3.5 md:ps-5 md:pr-12 rtl:pr-5 rtl:pl-12 focus:outline-none focus:ring-2 focus:ring-purple-500/30 border border-white/[0.06] transition-all placeholder:text-[#6b6f85] text-sm"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={t('chat_placeholder')}
            />
            <button 
              type="submit" 
              disabled={isLoading || !input.trim()}
              className="absolute right-2 rtl:left-2 rtl:right-auto p-2.5 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 disabled:opacity-30 text-white rounded-lg transition-all duration-300"
            >
              <Send size={14} />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
