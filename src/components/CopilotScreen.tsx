import { motion, AnimatePresence } from 'motion/react';
import { Send, Download, Bot, ChevronRight, Sparkles, AlertCircle, Terminal } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import { getCopilotResponse } from '../services/geminiService';
import { cn } from '../lib/utils';

export default function CopilotScreen() {
  const [messages, setMessages] = useState<{ role: 'user' | 'model', content: string }[]>([
    { role: 'model', content: 'Good morning. You had a solid 7.5 hours of sleep, but I noticed some mask leakage around 3:00 AM. Tap to see details.' },
    { role: 'user', content: "Why was my mask leaking? I didn't take it off." },
    { role: 'model', content: 'Around 3:00 AM, your wearable detected a drop in O2, likely due to your heavy workout yesterday causing deeper sleep. The system automatically increased your CPAP pressure to keep your airway open. The higher pressure caused a slight leak at the edges of your mask.' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;
    
    const userMsg = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setIsLoading(true);

    const response = await getCopilotResponse(userMsg, messages);
    setMessages(prev => [...prev, { role: 'model', content: response }]);
    setIsLoading(false);
  };

  return (
    <div className="flex flex-col h-full space-y-6 pb-32">
      <header className="pt-4 flex items-end justify-between">
        <div>
          <h2 className="text-2xl font-display font-black text-primary tracking-tighter">Therapy Assistant</h2>
          <p className="text-text-muted text-[10px] uppercase font-bold tracking-widest mt-1">Smart Support Copilot</p>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/5 border border-primary/20">
          <Sparkles size={14} className="text-primary" />
          <span className="text-[10px] font-bold text-primary italic uppercase tracking-tighter">SomnoGuard v2.4</span>
        </div>
      </header>

      {/* Primary Chat Interface */}
      <section className="flex-1 min-h-[450px] flex flex-col card !p-0 overflow-hidden shadow-2xl shadow-primary/5 border-primary/10">
        {/* Terminal Header */}
        <div className="px-6 py-4 border-b border-border-color flex items-center justify-between bg-primary">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center border border-white/20 backdrop-blur-sm">
              <Terminal size={20} className="text-secondary" />
            </div>
            <div>
              <p className="text-sm font-black text-white uppercase tracking-widest">System Engine</p>
              <div className="flex items-center gap-1.5">
                <div className="w-1.5 h-1.5 rounded-full bg-status-good animate-pulse shadow-[0_0_8px_rgba(74,175,80,0.8)]" />
                <p className="text-[9px] text-white/60 font-black uppercase tracking-widest">Active Link</p>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-6 w-[1px] bg-white/10" />
            <button className="text-white/40 hover:text-white transition-colors">
              <AlertCircle size={18} />
            </button>
          </div>
        </div>

        {/* Messaging Area */}
        <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar bg-white/40 backdrop-blur-md">
          <AnimatePresence>
            {messages.map((msg, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={cn(
                  "flex gap-4",
                  msg.role === 'user' ? "flex-row-reverse" : ""
                )}
              >
                {msg.role === 'model' && (
                  <div className="w-8 h-8 rounded-lg bg-primary/5 border border-primary/10 flex items-center justify-center flex-shrink-0 mt-1">
                    <Bot size={16} className="text-primary" />
                  </div>
                )}
                <div className={cn(
                  "max-w-[85%] p-4 text-[13px] leading-relaxed relative",
                  msg.role === 'user' 
                    ? "bg-primary text-white rounded-2xl rounded-tr-sm shadow-md" 
                    : "bg-white text-text-main rounded-2xl rounded-tl-sm border border-border-color shadow-sm"
                )}>
                  {msg.role === 'model' && (
                     <div className="absolute -top-4 left-0 text-[8px] font-black uppercase tracking-widest text-primary/40">Response</div>
                  )}
                  {msg.content}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
          {isLoading && (
             <div className="flex gap-2 p-2 px-12">
                <div className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce" />
                <div className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce [animation-delay:0.2s]" />
                <div className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce [animation-delay:0.4s]" />
             </div>
          )}
        </div>

        {/* Input Dock */}
        <div className="p-4 bg-white border-t border-border-color">
          <div className="relative group">
            <div className="absolute inset-0 bg-primary/5 rounded-2xl blur-lg opacity-0 group-focus-within:opacity-100 transition-opacity" />
            <input 
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="How can I help with your sleep?"
              className="w-full bg-bg border border-border-color rounded-2xl py-4 pl-6 pr-14 focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/5 transition-all text-[13px] text-text-main font-bold relative z-10"
            />
            <button 
              onClick={handleSend}
              className="absolute right-2 top-2 w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white shadow-lg active:scale-95 transition-all z-20 hover:bg-primary/95"
            >
              <Send size={18} />
            </button>
          </div>
          <div className="mt-3 flex items-center justify-center gap-4 opacity-30">
            <span className="text-[8px] font-black uppercase tracking-widest">Secure TLS 1.3</span>
            <div className="w-1 h-1 rounded-full bg-text-muted" />
            <span className="text-[8px] font-black uppercase tracking-widest">End-to-End Encryption</span>
          </div>
        </div>
      </section>

      {/* Clinical Export */}
      <section className="pt-2">
        <button className="w-full bg-white border border-border-color hover:border-primary hover:bg-primary/5 py-4 px-6 rounded-2xl flex items-center justify-between transition-all group shadow-sm active:translate-y-0.5">
          <div className="flex items-center gap-4 text-text-main group-hover:text-primary transition-colors">
            <div className="w-10 h-10 rounded-xl bg-bg flex items-center justify-center">
               <Download size={20} className="text-primary" />
            </div>
            <div className="text-left">
              <span className="block text-sm font-black uppercase tracking-tighter">Clinical Summary Export</span>
              <span className="block text-[9px] font-bold text-text-muted mt-0.5">Compliance Grade PDF Report</span>
            </div>
          </div>
          <ChevronRight size={18} className="text-border-color group-hover:text-primary group-hover:translate-x-1 transition-all" />
        </button>
      </section>
    </div>
  );
}
