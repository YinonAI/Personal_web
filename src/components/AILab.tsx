'use client';

import {useState} from 'react';
import {useTranslations} from 'next-intl';
import {Send, Bot, User} from 'lucide-react';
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
        <h2 className="text-3xl font-bold mb-3 text-slate-900 tracking-tight">{t('title')}</h2>
        <div className="w-16 h-1 bg-gradient-to-r from-blue-600 to-cyan-500 mx-auto rounded-full mb-4" />
        <p className="text-slate-600 font-medium">Interactive Vercel AI SDK integration.</p>
      </div>

      <div className="glass-panel rounded-3xl flex flex-col h-[450px]">
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {messages.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-slate-400 gap-4">
              <Bot size={48} className="opacity-20 text-blue-600" />
              <p className="font-medium text-center">Start a conversation to see the AI agent in action.</p>
            </div>
          ) : (
            messages.map(m => (
              <motion.div
                key={m.id}
                initial={{opacity: 0, y: 10}}
                animate={{opacity: 1, y: 0}}
                className={`flex gap-4 ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {m.role !== 'user' && (
                  <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center shrink-0 shadow-sm border border-blue-200">
                    <Bot size={16} className="text-blue-600" />
                  </div>
                )}
                <div className={`max-w-[80%] rounded-2xl p-4 shadow-sm ${
                  m.role === 'user' 
                    ? 'bg-gradient-to-br from-blue-600 to-blue-700 text-white rounded-tr-sm' 
                    : 'bg-white border border-slate-100 text-slate-800 rounded-tl-sm'
                }`}>
                  {m.content}
                </div>
              </motion.div>
            ))
          )}
          {isLoading && (
            <div className="flex gap-4 items-center text-slate-500">
              <Bot size={16} className="text-blue-600 animate-pulse" /> <span className="animate-pulse font-medium text-sm">AI is processing...</span>
            </div>
          )}
        </div>
        
        <form onSubmit={handleSubmit} className="p-4 border-t border-white/60 bg-white/40 rounded-b-3xl">
          <div className="relative flex items-center">
            <input
              className="w-full bg-white text-slate-900 rounded-full pl-6 pr-12 py-3 md:ps-6 md:pr-12 rtl:pr-6 rtl:pl-12 focus:outline-none focus:ring-2 focus:ring-blue-500/50 border border-slate-200 shadow-sm transition-all placeholder:text-slate-400"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={t('chat_placeholder')}
            />
            <button 
              type="submit" 
              disabled={isLoading || !input.trim()}
              className="absolute right-2 rtl:left-2 rtl:right-auto p-2.5 hover-glow bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:hover:bg-blue-600 text-white rounded-full transition-colors"
            >
              <Send size={16} />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
