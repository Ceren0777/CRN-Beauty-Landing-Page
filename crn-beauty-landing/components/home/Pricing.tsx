import React from 'react';
import { Check, Star } from 'lucide-react';

export const Pricing = () => {
    return (
        <section id="pricing" className="py-24 bg-white">
            <div className="max-w-7xl mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-bold text-gray-900 mb-4">Size Uygun Planı Seçin</h2>
                    <p className="text-gray-500 text-lg">Gizli ücret yok, taahhüt yok. İstediğiniz zaman iptal edin.</p>
                </div>

                <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto items-center">

                    {/* Basic Card */}
                    <div className="p-8 border border-gray-100 rounded-3xl hover:border-gray-200 transition-colors">
                        <h3 className="text-xl font-bold text-gray-900 mb-2">Başlangıç</h3>
                        <div className="text-4xl font-bold text-gray-900 mb-6">₺0<span className="text-lg font-normal text-gray-500">/ay</span></div>
                        <p className="text-gray-500 mb-8 text-sm">Temel analiz özellikleri için.</p>
                        <button className="w-full py-3 rounded-xl border border-gray-200 font-bold hover:bg-gray-50 transition-colors">Ücretsiz Başla</button>
                        <div className="mt-8 space-y-4">
                            {['Günde 3 barkod tarama', 'Temel içerik analizi', 'Reklamlı kullanım'].map((item, i) => (
                                <div key={i} className="flex items-center gap-3 text-sm text-gray-600">
                                    <Check size={16} className="text-green-500" /> {item}
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Pro Card (Highlighted) */}
                    <div className="relative p-8 bg-gray-900 text-white rounded-3xl shadow-2xl transform scale-105 z-10">
                        <div className="absolute top-0 right-0 bg-gradient-to-r from-pink-500 to-purple-500 text-white text-xs font-bold px-3 py-1 rounded-bl-xl rounded-tr-2xl uppercase tracking-wider">
                            En Popüler
                        </div>
                        <h3 className="text-xl font-bold mb-2 text-pink-400">Pro</h3>
                        <div className="text-4xl font-bold mb-6">₺49<span className="text-lg font-normal text-gray-400">/ay</span></div>
                        <p className="text-gray-400 mb-8 text-sm">Tam kapsamlı analiz deneyimi.</p>
                        <button className="w-full py-3 bg-pink-500 hover:bg-pink-600 text-white rounded-xl font-bold shadow-lg shadow-pink-500/30 transition-all">Hemen Yükselt</button>
                        <div className="mt-8 space-y-4">
                            {['Sınırsız tarama', 'Detaylı zararlı madde raporu', 'Alternatif ürün önerileri', 'Reklamsız deneyim'].map((item, i) => (
                                <div key={i} className="flex items-center gap-3 text-sm text-gray-300">
                                    <div className="h-5 w-5 rounded-full bg-pink-500/20 flex items-center justify-center text-pink-500"><Check size={12} /></div> {item}
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Elite Card */}
                    <div className="p-8 border border-gray-100 rounded-3xl hover:border-gray-200 transition-colors">
                        <h3 className="text-xl font-bold text-gray-900 mb-2">Elite</h3>
                        <div className="text-4xl font-bold text-gray-900 mb-6">₺99<span className="text-lg font-normal text-gray-500">/ay</span></div>
                        <p className="text-gray-500 mb-8 text-sm">Profesyoneller ve meraklılar için.</p>
                        <button className="w-full py-3 rounded-xl border border-gray-200 font-bold hover:bg-gray-50 transition-colors">Satın Al</button>
                        <div className="mt-8 space-y-4">
                            {['Pro paketteki her şey', 'Kişisel Dermatolog Desteği', 'Erken Erişim Özellikleri', 'Öncelikli Destek'].map((item, i) => (
                                <div key={i} className="flex items-center gap-3 text-sm text-gray-600">
                                    <Check size={16} className="text-green-500" /> {item}
                                </div>
                            ))}
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};
