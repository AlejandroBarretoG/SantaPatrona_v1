
import React, { useState, useRef, useEffect } from 'react';
import { getCostumeIdea } from '../services/geminiService';
import { Message } from '../types';

const Assistant: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', text: '¡Hola! Soy tu asistente de Santa Patrona. ¿Tienes algún festival escolar pronto? Cuéntame la temática y te daré ideas increíbles.' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isOpen]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsLoading(true);

    const response = await getCostumeIdea(userMsg);
    
    setMessages(prev => [...prev, { role: 'model', text: response || 'Sin respuesta' }]);
    setIsLoading(false);
  };

  return (
    <>
      <div className="fixed bottom-28 right-6 z-50">
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="bg-white text-primary p-4 rounded-full shadow-2xl hover:scale-110 active:scale-95 transition-all border-4 border-primary/20 flex items-center justify-center"
        >
          <span className="material-symbols-outlined text-3xl">
            {isOpen ? 'close' : 'magic_button'}
          </span>
        </button>
      </div>

      {isOpen && (
        <div className="fixed bottom-48 right-6 w-[90vw] md:w-96 max-h-[70vh] bg-white rounded-3xl shadow-2xl z-50 flex flex-col overflow-hidden border-4 border-primary/10 animate-in fade-in slide-in-from-bottom-4 duration-300">
          <div className="bg-primary p-4 text-white flex items-center gap-3">
            <span className="material-symbols-outlined">auto_fix</span>
            <span className="font-bold">Asistente Creativo</span>
          </div>
          
          <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4 bg-paper-white">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] p-3 rounded-2xl text-sm ${
                  m.role === 'user' 
                    ? 'bg-primary text-white rounded-tr-none' 
                    : 'bg-white text-slate-700 shadow-sm border border-slate-100 rounded-tl-none'
                }`}>
                  {m.text}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-white p-3 rounded-2xl rounded-tl-none text-sm shadow-sm border border-slate-100 flex gap-1">
                  <div className="w-1.5 h-1.5 bg-primary/40 rounded-full animate-bounce"></div>
                  <div className="w-1.5 h-1.5 bg-primary/40 rounded-full animate-bounce [animation-delay:0.2s]"></div>
                  <div className="w-1.5 h-1.5 bg-primary/40 rounded-full animate-bounce [animation-delay:0.4s]"></div>
                </div>
              </div>
            )}
          </div>

          <div className="p-4 border-t border-slate-100 bg-white flex gap-2">
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Ej: Festival de primavera..."
              className="flex-1 bg-slate-50 border-none rounded-full px-4 text-sm focus:ring-2 focus:ring-primary/20"
            />
            <button 
              onClick={handleSend}
              className="bg-primary text-white p-2 rounded-full hover:bg-red-600 transition-colors flex items-center justify-center"
            >
              <span className="material-symbols-outlined text-xl">send</span>
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default Assistant;
