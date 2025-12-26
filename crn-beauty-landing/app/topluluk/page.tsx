"use client";

import React, { useState } from 'react';
import { Send, User, MessageCircle, Hash, Search } from 'lucide-react';

export default function CommunityPage() {
    const [messages, setMessages] = useState([
        { id: 1, user: 'Selin Y.', text: 'Retinol kullanmaya yeni başladım, hangi nemlendiriciyi önerirsiniz?', time: '2dk önce', avatar: 'bg-pink-200' },
        { id: 2, user: 'Dr. Zeynep', text: 'Selin merhaba, seramid içerikli yoğun bir nemlendirici bariyerini korumana yardımcı olur.', time: '1dk önce', avatar: 'bg-turquoise-200' },
    ]);
    const [input, setInput] = useState('');

    const handleSend = () => {
        if (!input.trim()) return;
        setMessages([...messages, {
            id: Date.now(),
            user: 'Ceren',
            text: input,
            time: 'Şimdi',
            avatar: 'bg-purple-200'
        }]);
        setInput('');
    };

    const topics = ['#CiltBakımı', '#AkneTedavisi', '#ÜrünÖnerileri', '#KoreRutini', '#SaçBakımı'];

    return (
        <div className="min-h-screen pt-10">
            <div className="max-w-6xl mx-auto grid lg:grid-cols-4 gap-6 h-[80vh]">

                {/* Sidebar (Topics) */}
                <div className="hidden lg:block bg-white rounded-3xl p-6 shadow-sm border border-pink-50">
                    <div className="relative mb-6">
                        <Search className="absolute left-3 top-3 text-gray-400" size={18} />
                        <input type="text" placeholder="Konu ara..." className="w-full bg-gray-50 rounded-xl pl-10 pr-4 py-2.5 text-sm" />
                    </div>

                    <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2"><Hash size={18} className="text-pink-500" /> Popüler Konular</h3>
                    <div className="space-y-2">
                        {topics.map(topic => (
                            <button key={topic} className="w-full text-left px-4 py-3 rounded-xl hover:bg-pink-50 text-gray-600 hover:text-pink-600 font-medium transition-colors">
                                {topic}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Main Chat Area */}
                <div className="lg:col-span-3 bg-white rounded-3xl shadow-xl border border-pink-50 flex flex-col overflow-hidden">
                    <div className="p-6 border-b border-gray-100 flex items-center justify-between bg-pink-50/30">
                        <div className="flex items-center gap-3">
                            <div className="h-10 w-10 bg-pink-500 rounded-full flex items-center justify-center text-white"><MessageCircle size={20} /></div>
                            <div>
                                <h2 className="font-bold text-gray-900">CRN Beauty Topluluk</h2>
                                <p className="text-xs text-green-500 flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-green-500"></span> 124 Online</p>
                            </div>
                        </div>
                    </div>

                    <div className="flex-1 overflow-y-auto p-6 space-y-6">
                        {messages.map(msg => (
                            <div key={msg.id} className="flex gap-4">
                                <div className={`h-10 w-10 rounded-full flex-shrink-0 flex items-center justify-center text-gray-700 font-bold ${msg.avatar}`}>
                                    {msg.user[0]}
                                </div>
                                <div>
                                    <div className="flex items-center gap-2 mb-1">
                                        <span className="font-bold text-gray-900 text-sm">{msg.user}</span>
                                        <span className="text-xs text-gray-400">{msg.time}</span>
                                    </div>
                                    <div className="bg-gray-50 px-4 py-3 rounded-2xl rounded-tl-none text-gray-700">
                                        {msg.text}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="p-4 border-t border-gray-100 bg-white">
                        <div className="flex gap-4">
                            <input
                                type="text"
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                                placeholder="Bir şeyler yazın..."
                                className="flex-1 bg-gray-50 border-transparent focus:border-pink-300 focus:bg-white focus:ring-4 focus:ring-pink-50 rounded-xl px-4"
                            />
                            <button
                                onClick={handleSend}
                                className="bg-pink-500 hover:bg-pink-600 text-white p-3 rounded-xl transition-colors"
                            >
                                <Send size={20} />
                            </button>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
}
