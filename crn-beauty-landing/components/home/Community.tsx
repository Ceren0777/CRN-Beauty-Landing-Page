"use client";

import React from 'react';
import { MessageSquare, Heart, Share2, User } from 'lucide-react';

const discussions = [
    {
        user: "Elif Y.",
        avatar: "bg-pink-100 text-pink-500",
        time: "5dk önce",
        content: "Cilt döngüsü yöntemini deneyen var mı? 2 haftadır uyguluyorum ve sivilcelerimde azalma var!",
        likes: 24,
        comments: 12
    },
    {
        user: "Can B.",
        avatar: "bg-blue-100 text-blue-500",
        time: "15dk önce",
        content: "Güneş kremi olarak 'La Roche' mu yoksa yerli markaları mı önerirsiniz? Hassas ciltliyim.",
        likes: 18,
        comments: 34
    },
    {
        user: "Zeynep K.",
        avatar: "bg-purple-100 text-purple-500",
        time: "1s önce",
        content: "Retinol kullanmaya yeni başladım, haftada kaç kez sürmeliyim? Cildim biraz kurudu.",
        likes: 45,
        comments: 8
    },
    {
        user: "Mehmet A.",
        avatar: "bg-green-100 text-green-500",
        time: "2s önce",
        content: "Erkekler için basit bir yüz yıkama jeli tavsiyesi olan? Çok karmaşık ürünler istemiyorum.",
        likes: 9,
        comments: 5
    }
];

import { useUI } from '@/context/UIContext';

export const Community = () => {
    const { openAuthModal } = useUI();

    return (
        <section className="py-24 bg-gray-50/50">
            <div className="max-w-6xl mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-bold text-gray-900 mb-4">Güzellik Topluluğu</h2>
                    <p className="text-gray-500">Deneyimlerini paylaş, sorularını sor ve birlikte keşfet.</p>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                    {/* Discussion List */}
                    <div className="space-y-6">
                        {discussions.map((post, idx) => (
                            <div key={idx} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                                <div className="flex items-center gap-3 mb-3">
                                    <div className={`h-10 w-10 rounded-full flex items-center justify-center font-bold ${post.avatar}`}>
                                        {post.user.charAt(0)}
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-gray-900 text-sm">{post.user}</h4>
                                        <span className="text-xs text-gray-400">{post.time}</span>
                                    </div>
                                </div>
                                <p className="text-gray-700 mb-4 text-sm leading-relaxed">{post.content}</p>
                                <div className="flex items-center gap-6 text-gray-400 text-xs font-medium">
                                    <button className="flex items-center gap-1.5 hover:text-pink-500 transition-colors">
                                        <Heart size={16} /> {post.likes}
                                    </button>
                                    <button className="flex items-center gap-1.5 hover:text-blue-500 transition-colors">
                                        <MessageSquare size={16} /> {post.comments} Yorum
                                    </button>
                                    <button className="flex items-center gap-1.5 ml-auto hover:text-gray-600 transition-colors">
                                        <Share2 size={16} /> Paylaş
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Join Card */}
                    <div className="bg-gradient-to-br from-pink-500 to-rose-600 rounded-3xl p-8 text-white text-center flex flex-col items-center justify-center relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -mr-16 -mt-16"></div>
                        <div className="absolute bottom-0 left-0 w-64 h-64 bg-black/10 rounded-full blur-3xl -ml-16 -mb-16"></div>

                        <div className="h-20 w-20 bg-white/20 backdrop-blur rounded-full flex items-center justify-center mb-6 ring-4 ring-white/10">
                            <User size={40} className="text-white" />
                        </div>
                        <h3 className="text-3xl font-bold mb-4">Sen de Katıl!</h3>
                        <p className="text-white/80 mb-8 max-w-sm">
                            Binlerce güzellik tutkunu burada deneyimlerini paylaşıyor.
                            Kendi cilt serüvenini anlatmak için hemen üye ol.
                        </p>
                        <button
                            onClick={openAuthModal}
                            className="px-8 py-4 bg-white text-pink-600 rounded-xl font-bold hover:shadow-lg hover:scale-105 transition-all w-full max-w-xs"
                        >
                            Topluluğa Katıl
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};
