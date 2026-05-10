'use client';

import {useState} from 'react';
import {useTranslations} from 'next-intl';
import {Send, Terminal, Activity} from 'lucide-react';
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
    <div id="ai-lab" className="w-full">
      <div className="mb-8">
        <h2 className="text-2xl font-bold mb-2 text-text-primary" style={{fontFamily: 'var(--font-outfit)'}}>
          {t('title')}
        </h2>
        <p className="text-sm text-text-secondary">Interactive LLM integration via Vercel AI SDK.</p>
      </div>

      <div className="bg-white border border-stone-200 rounded-lg flex flex-col h-[400px] shadow-sm">
        {/* Header */}
        <div className="px-4 py-3 border-b border-stone-100 flex items-center justify-between bg-stone-50/50 rounded-t-lg">
          <div className="flex items-center gap-2">
            <Terminal size={14} className="text-stone-400" />
            <span className="text-xs font-mono font-medium text-text-secondary">agent_session_x86</span>
          </div>
          <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-evergreen-900 bg-evergreen-50 px-2 py-0.5 rounded border border-evergreen-100">
            <span className="w-1.5 h-1.5 bg-evergreen-600 rounded-full animate-pulse" />
            Connected
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-bg-primary/30">
          {messages.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-stone-400 gap-3">
              <Activity size={24} className="text-stone-300" />
              <p className="font-mono text-xs text-center">System ready. Awaiting input...</p>
            </div>
          ) : (
            messages.map(m => (
              <motion.div
                key={m.id}
                initial={{opacity: 0, y: 5}}
                animate={{opacity: 1, y: 0}}
                className={`flex gap-3 ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div className={`max-w-[85%] rounded px-4 py-2.5 text-sm ${
                  m.role === 'user' 
                    ? 'bg-evergreen-900 text-white shadow-sm' 
                    : 'bg-white border border-stone-200 text-text-primary shadow-sm'
                }`}>
                  {m.content}
                </div>
              </motion.div>
            ))
          )}
          {isLoading && (
            <div className="flex gap-2 items-center p-2">
              <span className="w-1.5 h-1.5 bg-stone-400 rounded-full animate-bounce" style={{animationDelay: '0ms'}} />
              <span className="w-1.5 h-1.5 bg-stone-400 rounded-full animate-bounce" style={{animationDelay: '150ms'}} />
              <span className="w-1.5 h-1.5 bg-stone-400 rounded-full animate-bounce" style={{animationDelay: '300ms'}} />
            </div>
          )}
        </div>
        
        {/* Input */}
        <form onSubmit={handleSubmit} className="p-3 border-t border-stone-200 bg-white rounded-b-lg">
          <div className="relative flex items-center">
            <input
              className="w-full bg-stone-50 text-sm text-text-primary rounded-md pl-3 pr-10 py-2.5 rtl:pr-3 rtl:pl-10 focus:outline-none focus:ring-1 focus:ring-evergreen-900 border border-stone-200 placeholder:text-stone-400 transition-all font-mono"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="> enter command..."
            />
            <button 
              type="submit" 
              disabled={isLoading || !input.trim()}
              className="absolute right-1.5 rtl:left-1.5 rtl:right-auto p-1.5 bg-evergreen-900 hover:bg-evergreen-800 disabled:bg-stone-300 text-white rounded transition-colors"
            >
              <Send size={14} />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
