"use client";

import React, { useState } from 'react';
import { Scan, Upload, Camera, Loader2, CheckCircle2 } from 'lucide-react';

export const AnalysisSection = () => {
    const [status, setStatus] = useState<'idle' | 'scanning' | 'complete'>('idle');

    const handleScan = () => {
        setStatus('scanning');
        setTimeout(() => {
            setStatus('complete');
        }, 3000); // 3 seconds fake scan
    };

    return (
        <section id="analysis-demo" className="py-24 bg-white/60">
            <div className="max-w-4xl mx-auto px-6 text-center">
                <h2 className="text-4xl font-bold text-gray-900 mb-6">İçerik Analizini Deneyin</h2>
                <p className="text-gray-500 mb-12 max-w-lg mx-auto">
                    Kullandığınız ürünün barkodunu veya içerik listesini yükleyin, anında zararlı kimyasal analizi yapalım.
                </p>

                <div className="relative bg-white rounded-3xl shadow-2xl p-8 md:p-12 border border-pink-100 overflow-hidden">
                    {/* Decorative Scanner Line */}
                    {status === 'scanning' && (
                        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-pink-500 to-transparent animate-[scan_2s_linear_infinite] z-10 shadow-[0_0_20px_rgba(236,72,153,0.5)]"></div>
                    )}

                    {status === 'idle' && (
                        <div className="space-y-8 animate-in fade-in">
                            <div className="flex justify-center gap-6">
                                <button
                                    onClick={handleScan}
                                    className="flex flex-col items-center gap-3 p-6 rounded-2xl bg-gray-50 hover:bg-pink-50 border-2 border-dashed border-gray-200 hover:border-pink-300 transition-all group w-40"
                                >
                                    <Camera size={32} className="text-gray-400 group-hover:text-pink-500" />
                                    <span className="text-sm font-bold text-gray-600 group-hover:text-pink-600">Barkod Tara</span>
                                </button>
                                <button
                                    onClick={handleScan}
                                    className="flex flex-col items-center gap-3 p-6 rounded-2xl bg-gray-50 hover:bg-pink-50 border-2 border-dashed border-gray-200 hover:border-pink-300 transition-all group w-40"
                                >
                                    <Upload size={32} className="text-gray-400 group-hover:text-pink-500" />
                                    <span className="text-sm font-bold text-gray-600 group-hover:text-pink-600">Fotoğraf Yükle</span>
                                </button>
                            </div>
                        </div>
                    )}

                    {status === 'scanning' && (
                        <div className="py-12 flex flex-col items-center animate-in fade-in">
                            <Loader2 size={48} className="text-pink-500 animate-spin mb-4" />
                            <h3 className="text-xl font-bold text-gray-800">Analiz Yapılıyor...</h3>
                            <p className="text-gray-500">Veritabanı taranıyor: %100 Güvenli</p>
                        </div>
                    )}

                    {status === 'complete' && (
                        <div className="text-left animate-in zoom-in-95">
                            <div className="flex items-center gap-2 mb-6 text-green-500 font-bold bg-green-50 w-fit px-4 py-2 rounded-full mx-auto">
                                <CheckCircle2 size={20} /> Analiz Tamamlandı
                            </div>

                            <div className="bg-gray-50 rounded-xl p-6 mb-6">
                                <div className="flex items-start gap-4 mb-4">
                                    <div className="h-16 w-16 bg-gray-200 rounded-lg"></div>
                                    <div>
                                        <h4 className="font-bold text-gray-900">Örnek Nemlendirici Krem</h4>
                                        <p className="text-sm text-gray-500">Genel Skor: <span className="text-green-600 font-bold">92/100</span></p>
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <div className="flex justify-between text-sm"><span className="text-gray-600">Paraben</span> <span className="text-green-500 font-bold">İçermez</span></div>
                                    <div className="flex justify-between text-sm"><span className="text-gray-600">Sülfat</span> <span className="text-green-500 font-bold">İçermez</span></div>
                                    <div className="flex justify-between text-sm"><span className="text-gray-600">Alkol</span> <span className="text-yellow-500 font-bold">İz Miktarda</span></div>
                                </div>
                            </div>

                            <button
                                onClick={() => setStatus('idle')}
                                className="w-full py-3 text-pink-500 font-bold hover:bg-pink-50 rounded-xl transition-colors"
                            >
                                Yeni Analiz Yap
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
};
