import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Loader2 } from 'lucide-react';
import { sendCustomerCareMessage } from '../services/ai';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onOpen: () => void;
}

export function SupportChatbox({ isOpen, onClose, onOpen }: Props) {
  const [messages, setMessages] = useState<{role: 'user'|'ai', text: string}[]>([
    { role: 'ai', text: 'Welcome to VogueAI. How may our concierge assist you today?' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;
    
    const userMsg = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsLoading(true);

    try {
      const reply = await sendCustomerCareMessage(userMsg);
      setMessages(prev => [...prev, { role: 'ai', text: reply }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'ai', text: 'Our concierge is currently unavailable. Please try again shortly.' }]);
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) {
    return (
      <button
        onClick={onOpen}
        className="fixed bottom-6 right-6 bg-stone-900 text-white p-4 rounded-full shadow-2xl hover:scale-105 transition-transform z-40"
      >
        <MessageSquare className="w-6 h-6" />
      </button>
    );
  }

  return (
    <div className="fixed bottom-6 right-6 w-80 sm:w-96 bg-white shadow-2xl border border-stone-200 z-50 overflow-hidden flex flex-col h-[500px] max-h-[80vh]">
      <div className="bg-stone-900 text-white p-5 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <MessageSquare className="w-5 h-5" />
          <h3 className="font-serif italic text-lg tracking-wide">Concierge</h3>
        </div>
        <button onClick={onClose} className="hover:bg-stone-800 p-1.5 rounded-full transition-colors">
          <X className="w-4 h-4" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-5 space-y-5 bg-[#fcfcfc]">
        {messages.map((msg, idx) => (
          <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[85%] p-4 text-sm leading-relaxed ${
              msg.role === 'user' 
                ? 'bg-stone-900 text-white rounded-l-2xl rounded-tr-2xl' 
                : 'bg-white border border-stone-200 text-stone-800 rounded-r-2xl rounded-tl-2xl shadow-sm'
            }`}>
              {msg.text}
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-white border border-stone-200 text-stone-500 p-4 rounded-r-2xl rounded-tl-2xl shadow-sm">
              <Loader2 className="w-4 h-4 animate-spin" />
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="p-4 bg-white border-t border-stone-200">
        <form 
          onSubmit={(e) => { e.preventDefault(); handleSend(); }}
          className="flex gap-3"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type your message..."
            className="flex-1 bg-stone-50 border border-stone-200 rounded-none px-4 py-3 text-sm focus:outline-none focus:border-stone-900 focus:ring-1 focus:ring-stone-900 transition-all"
          />
          <button 
            type="submit"
            disabled={isLoading || !input.trim()}
            className="bg-stone-900 text-white px-5 py-3 hover:bg-black transition-colors disabled:opacity-50 flex items-center justify-center"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
}
