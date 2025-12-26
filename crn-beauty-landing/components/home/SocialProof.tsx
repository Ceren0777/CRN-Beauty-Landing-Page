"use client";

import React, { useState } from 'react';
import { Star, ChevronDown, ChevronUp, ChevronLeft, ChevronRight } from 'lucide-react';

const Testimonials = () => {
    const reviews = [
        { name: 'Selin Y.', role: 'İçerik Editörü', text: 'Cildimi mahveden o kremin içindeki alkolü bu uygulama sayesinde fark ettim. Hayat kurtarıcı!', rating: 5 },
        { name: 'Merve K.', role: 'Öğrenci', text: 'Barkodu okutuyorsun ve bum! Her şeyi söylüyor. Tasarımı da çok tatlı.', rating: 5 },
        { name: 'Canan T.', role: 'Dermatolog', text: 'Hastalarıma ürün seçerken içerik listelerini kontrol etmeleri için öneriyorum.', rating: 4 },
        { name: 'Elif D.', role: 'Makyaj Artisti', text: 'Müşterilerim için en temiz içerikli ürünleri seçerken artık tek yardımcım.', rating: 5 },
    ];

    return (
        <section className="py-20 bg-turquoise-50/30 overflow-hidden">
            <div className="max-w-7xl mx-auto px-6">
                <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Kullanıcılarımız Ne Diyor?</h2>

                {/* Scroll Snap Carousel */}
                <div className="flex overflow-x-auto snap-x snap-mandatory gap-6 pb-8 -mx-6 px-6 scrollbar-hide">
                    {reviews.map((rev, idx) => (
                        <div key={idx} className="snap-center shrink-0 w-[85vw] md:w-[400px] bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                            <div className="flex gap-1 text-yellow-400 mb-4">
                                {[...Array(rev.rating)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
                            </div>
                            <p className="text-gray-600 mb-6 italic text-lg leading-relaxed">"{rev.text}"</p>
                            <div className="flex items-center gap-3">
                                <div className="h-10 w-10 rounded-full bg-gradient-to-br from-pink-200 to-purple-200"></div>
                                <div>
                                    <p className="font-bold text-gray-900 text-sm">{rev.name}</p>
                                    <p className="text-xs text-gray-400">{rev.role}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

const FAQ = () => {
    const questions = [
        { q: "Uygulama ücretli mi?", a: "Temel özellikler tamamen ücretsizdir. Detaylı analizler için Pro paketimizi deneyebilirsiniz." },
        { q: "Hangi ürünleri analiz edebilirim?", a: "Veri tabanımızda şampuanlardan güneş kremlerine kadar 500.000'den fazla ürün bulunmaktadır." },
        { q: "Analizler ne kadar güvenilir?", a: "Tüm veriler bilimsel makaleler ve dermatolojik araştırmalar referans alınarak sunulmaktadır." },
        { q: "Üyelik iptali nasıl yapılır?", a: "Ayarlar menüsünden dilediğiniz zaman tek tıkla aboneliğinizi iptal edebilirsiniz." },
    ];

    const [openIdx, setOpenIdx] = useState<number | null>(0);

    return (
        <section className="py-20 max-w-3xl mx-auto px-6">
            <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Sıkça Sorulan Sorular</h2>
            <div className="space-y-4">
                {questions.map((item, idx) => (
                    <div key={idx} className="border border-gray-200 rounded-2xl overflow-hidden transition-colors hover:border-pink-200">
                        <button
                            onClick={() => setOpenIdx(openIdx === idx ? null : idx)}
                            className="w-full flex items-center justify-between p-6 bg-white hover:bg-gray-50 transition-colors text-left"
                        >
                            <span className={`font-bold transition-colors ${openIdx === idx ? 'text-pink-500' : 'text-gray-800'}`}>{item.q}</span>
                            {openIdx === idx ? <ChevronUp size={20} className="text-pink-500" /> : <ChevronDown size={20} className="text-gray-400" />}
                        </button>
                        {openIdx === idx && (
                            <div className="p-6 pt-0 bg-white text-gray-500 leading-relaxed animate-in slide-in-from-top-2">
                                {item.a}
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </section>
    );
}

export const SocialProof = () => {
    return (
        <>
            <Testimonials />
            <FAQ />
        </>
    )
}
