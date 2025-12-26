"use client";

import React, { useState, useRef, useEffect, useCallback } from 'react';
import { MessageCircle, X, Send, Sparkles, Loader2 } from 'lucide-react';
import { chatWithGemini } from '@/lib/gemini';

export const AIChatWidget = () => {
    const [isOpen, setIsOpen] = useState(false);
    // Use lazy initialization for messages to avoid re-creating initial array
    const [messages, setMessages] = useState<{ role: 'user' | 'ai', text: string }[]>(() => [
        { role: 'ai', text: "Merhaba! Ben CRN Beauty Asistanı. Cildin için en doğru ürünleri bulmana yardımcı olabilirim. Bugün nasıl hissediyorsun?" }
    ]);
    const [input, setInput] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    // Optimized scroll: Only run when messages length changes or just opened
    useEffect(() => {
        if (isOpen) {
            messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
        }
    }, [messages.length, isOpen]);

    const handleSend = useCallback(async () => {
        if (!input.trim() || isLoading) return;

        const userMsg = input;
        setInput("");
        setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
        setIsLoading(true);

        try {
            const response = await chatWithGemini(userMsg);
            setMessages(prev => [...prev, { role: 'ai', text: response }]);
        } catch (error) {
            setMessages(prev => [...prev, { role: 'ai', text: "Üzgünüm, şu an bağlantı kuramıyorum." }]);
        } finally {
            setIsLoading(false);
        }
    }, [input, isLoading]);

    return (
        <>
            {/* Toggle Button */}
            <button
                onClick={() => setIsOpen(prev => !prev)}
                className={`fixed bottom-6 right-6 z-50 p-4 rounded-full shadow-2xl transition-transform duration-300 hover:scale-105 flex items-center justify-center
                    ${isOpen ? 'bg-white text-gray-800 rotate-90' : 'bg-gradient-to-r from-pink-500 to-turquoise-500 text-white'}
                `}
            >
                {isOpen ? <X size={24} /> : <MessageCircle size={28} />}
            </button>

            {/* Chat Window - Render conditionally or with display:none to save resources when closed? 
                Better to keep mounted for state preservation but use 'hidden' for performance if complex.
                Here using CSS transform as before but ensuring no heavy paints.
            */}
            <div
                className={`fixed bottom-24 right-6 w-80 md:w-96 bg-white/95 backdrop-blur-md rounded-3xl shadow-2xl border border-white/50 z-50 overflow-hidden transition-all duration-300 origin-bottom-right
                    ${isOpen ? 'opacity-100 scale-100 translate-y-0 pointer-events-auto' : 'opacity-0 scale-90 translate-y-10 pointer-events-none'}
                `}
            >
                {/* Header */}
                <div className="bg-gradient-to-r from-pink-500 to-turquoise-500 p-4 flex items-center gap-3">
                    <div className="h-10 w-10 bg-white/20 rounded-full flex items-center justify-center text-white backdrop-blur-sm">
                        <Sparkles size={20} />
                    </div>
                    <div>
                        <h3 className="font-bold text-white text-lg">CRN AI Expert</h3>
                        <p className="text-white/80 text-xs">Akıllı Güzellik Asistanı</p>
                    </div>
                </div>

                {/* Messages */}
                <div className="h-80 overflow-y-auto p-4 space-y-4 bg-gray-50/50">
                    {messages.map((msg, idx) => (
                        <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                            <div className={`max-w-[80%] p-3 rounded-2xl text-sm leading-relaxed shadow-sm
                                ${msg.role === 'user'
                                    ? 'bg-gradient-to-br from-pink-500 to-pink-600 text-white rounded-tr-none'
                                    : 'bg-white text-gray-700 border border-gray-100 rounded-tl-none'}
                            `}>
                                {msg.text}
                            </div>
                        </div>
                    ))}
                    {isLoading && (
                        <div className="flex justify-start">
                            <div className="bg-white p-3 rounded-2xl rounded-tl-none border border-gray-100 shadow-sm flex items-center gap-2">
                                <Loader2 size={16} className="animate-spin text-pink-500" />
                                <span className="text-xs text-gray-400">Düşünüyor...</span>
                            </div>
                        </div>
                    )}
                    <div ref={messagesEndRef} />
                </div>

                {/* Input Area */}
                <div className="p-4 bg-white border-t border-gray-100">
                    <div className="flex gap-2">
                        <input
                            type="text"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                            placeholder="Bir soru sorun..."
                            className="flex-1 bg-gray-50 border-none rounded-xl px-4 text-sm focus:ring-2 focus:ring-pink-100 focus:bg-white transition-all"
                        />
                        <button
                            onClick={handleSend}
                            disabled={isLoading || !input.trim()}
                            className="p-3 bg-pink-500 text-white rounded-xl hover:bg-pink-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                        >
                            <Send size={18} />
                        </button>
                    </div>
                </div>
            </div>
        </>
    );
};
