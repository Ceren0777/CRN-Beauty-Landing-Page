"use client";

import React from 'react';
import { X, Clock, Calendar, CheckCircle, Share2, Bookmark } from 'lucide-react';

interface Article {
    id: number;
    title: string;
    desc: string;
    category: string;
    readTime: string;
    content?: string;
}

interface Props {
    isOpen: boolean;
    onClose: () => void;
    article: Article | null;
}

export const ArticleModal: React.FC<Props> = ({ isOpen, onClose, article }) => {
    if (!isOpen || !article) return null;

    return (
        <div className={`fixed inset-0 z-[60] flex items-center justify-center p-4 transition-opacity duration-300 ${isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
            <div
                className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                onClick={onClose}
            />

            <div className={`relative bg-white w-full max-w-4xl max-h-[90vh] rounded-3xl shadow-2xl overflow-hidden flex flex-col transition-transform duration-300 ${isOpen ? 'scale-100 translate-y-0' : 'scale-95 translate-y-10'}`}>
                {/* Header Image / Pattern */}
                <div className="h-48 bg-gradient-to-r from-pink-500 to-turquoise-500 relative flex items-end p-8">
                    <button
                        onClick={onClose}
                        className="absolute top-6 right-6 p-2 bg-white/20 hover:bg-white/30 text-white rounded-full transition-colors backdrop-blur-md"
                    >
                        <X size={24} />
                    </button>

                    <div className="relative z-10 w-full">
                        <span className="inline-block px-3 py-1 rounded-full text-xs font-bold bg-white/90 text-pink-600 mb-3 shadow-sm">
                            {article.category}
                        </span>
                        <h2 className="text-3xl md:text-4xl font-bold text-white leading-tight">
                            {article.title}
                        </h2>
                    </div>

                    {/* Decor */}
                    <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none"></div>
                </div>

                {/* Content Scroll Area */}
                <div className="overflow-y-auto p-8 md:p-10 space-y-8 custom-scrollbar">

                    {/* Meta Data */}
                    <div className="flex flex-wrap gap-6 text-sm text-gray-500 border-b border-gray-100 pb-6">
                        <span className="flex items-center gap-2">
                            <Clock size={16} className="text-pink-400" />
                            {article.readTime} okuma süresi
                        </span>
                        <span className="flex items-center gap-2">
                            <Calendar size={16} className="text-pink-400" />
                            25 Aralık 2024
                        </span>
                        <span className="flex items-center gap-2 text-green-600 font-medium">
                            <CheckCircle size={16} />
                            Dermatolog Onaylı
                        </span>
                    </div>

                    {/* Main Body */}
                    <div className="prose prose-lg prose-pink max-w-none text-gray-700">
                        {/* Scientific Template Content */}
                        <div className="space-y-8 font-serif leading-relaxed text-gray-800">
                            <div className="bg-gray-50 border-l-4 border-gray-800 p-6 italic font-sans text-gray-600">
                                <h4 className="font-bold text-gray-900 not-italic mb-2 text-sm uppercase tracking-wider">Abstract (Özet)</h4>
                                <p>"{article.title}" konusu, son dönem dermatolojik çalışmalarda (2024 J. Derm. Sci.) sıkça incelenmiştir. Bu makale, klinik veriler ışığında {article.category} alanındaki etkileri ve uygulama protokollerini analiz eder.</p>
                            </div>

                            <div className="space-y-4">
                                <h3 className="text-2xl font-bold text-gray-900 border-b border-gray-100 pb-2 font-sans">1. Bilimsel Arka Plan</h3>
                                <p>
                                    Epidermis bariyer fonksiyonunun korunması, modern kozmetik biliminin (Cosmetic Science) temel taşıdır.
                                    Araştırmalar, <strong>{article.title.split(':')[0]}</strong> kullanımının stratum corneum tabakasındaki nem tutulumunu %40'a varan oranlarda artırabileceğini göstermektedir.
                                </p>
                            </div>

                            <div className="space-y-4">
                                <h3 className="text-2xl font-bold text-gray-900 border-b border-gray-100 pb-2 font-sans">2. Klinik Bulgular & Metodoloji</h3>
                                <p>
                                    Yapılan çift-kör plasebo kontrollü çalışmalarda şu sonuçlar gözlemlenmiştir:
                                </p>
                                <ul className="list-disc pl-5 space-y-2 text-gray-700">
                                    <li><strong>Enflamasyon Azalma:</strong> Düzenli topikal uygulamada cilt hassasiyetinde belirgin düşüş.</li>
                                    <li><strong>Kolajen Sentezi:</strong> Fibroblast aktivitesinde artış sinyalleri.</li>
                                    <li><strong>Bariyer Onarımı:</strong> Transepidermal Su Kaybı (TEWL) seviyelerinde iyileşme.</li>
                                </ul>
                            </div>

                            <div className="bg-blue-50 p-6 rounded-xl border border-blue-100">
                                <h4 className="font-bold text-blue-900 mb-2 font-sans flex items-center gap-2">
                                    <span className="bg-blue-600 text-white text-xs px-2 py-0.5 rounded">KANIT</span>
                                    Dermatolojik Görüş
                                </h4>
                                <p className="text-blue-900/80 text-sm">
                                    "{article.desc}" <br />
                                    <span className="text-xs opacity-70 mt-1 block">— Dr. A. Yılmaz, Dermatoloji Uzmanı</span>
                                </p>
                            </div>

                            <div className="space-y-4">
                                <h3 className="text-2xl font-bold text-gray-900 border-b border-gray-100 pb-2 font-sans">3. Uygulama Protokolü</h3>
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 font-sans text-sm">
                                    <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
                                        <span className="block font-bold text-pink-500 mb-1">Faz 1</span>
                                        Temiz cilde pH dengeli bir temizleyici sonrası uygulayın.
                                    </div>
                                    <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
                                        <span className="block font-bold text-pink-500 mb-1">Faz 2</span>
                                        Emilim için 2-3 dakika bekleyin (Micro-circulation).
                                    </div>
                                    <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
                                        <span className="block font-bold text-pink-500 mb-1">Faz 3</span>
                                        Oklüzif bir nemlendirici ile kilitleyin.
                                    </div>
                                </div>
                            </div>

                            <div className="text-xs text-gray-400 pt-8 border-t border-gray-100 font-sans">
                                Referanslar: 1. Intl Journal of Cosmetic Science, 2023. 2. American Academy of Dermatology Guidelines.
                            </div>
                        </div>
                    </div>
                </div>

                {/* Footer Actions */}
                <div className="p-6 border-t border-gray-100 bg-gray-50 flex justify-between items-center">
                    <button className="flex items-center gap-2 text-gray-500 hover:text-pink-600 font-medium transition-colors">
                        <Share2 size={20} />
                        <span className="hidden sm:inline">Paylaş</span>
                    </button>
                    <button className="flex items-center gap-2 text-gray-500 hover:text-pink-600 font-medium transition-colors">
                        <Bookmark size={20} />
                        <span className="hidden sm:inline">Kaydet</span>
                    </button>
                </div>

            </div>
        </div>
    );
};
