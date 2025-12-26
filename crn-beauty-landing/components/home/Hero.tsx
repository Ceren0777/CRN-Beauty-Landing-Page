"use client";

import React from 'react';
import { ArrowRight, ScanLine, Sparkles, MessageCircle } from 'lucide-react';
import { useUI } from '@/context/UIContext';

export const Hero = () => {
    const { scrollToSection, toggleProducts } = useUI();

    return (
        <section className="relative overflow-visible pt-10 pb-20 md:pt-20">
            {/* Background Blobs - Optimized (No Blur for Performance) */}
            <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-pink-100 rounded-full opacity-30 z-0"></div>
            <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 bg-turquoise-100 rounded-full opacity-30 z-0"></div>

            <div className="relative z-10 grid md:grid-cols-2 gap-12 items-center">

                {/* Text Content (Left) */}
                <div className="space-y-8 text-center md:text-left">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-pink-100 text-pink-600 text-xs font-bold uppercase tracking-wider shadow-sm">
                        <ScanLine size={14} />
                        <span>AI Destekli Analiz v2.0</span>
                    </div>

                    {/* Slogan */}
                    <div className="flex items-center justify-center md:justify-start gap-4 text-pink-500 font-bold tracking-[0.2em] uppercase text-sm md:text-base animate-in fade-in slide-in-from-left duration-700">
                        <span className="opacity-80">Clean</span>
                        <span className="w-1.5 h-1.5 rounded-full bg-pink-300"></span>
                        <span className="opacity-90">Real</span>
                        <span className="w-1.5 h-1.5 rounded-full bg-pink-300"></span>
                        <span className="opacity-100">Natural</span>
                    </div>

                    <h1 className="text-5xl md:text-7xl font-bold text-gray-900 leading-[1.1] tracking-tight">
                        Cildinize Sürdüğünüz <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-turquoise-500">Her Şeyi Bilin.</span>
                    </h1>

                    <p className="text-lg text-gray-600 max-w-lg mx-auto md:mx-0 leading-relaxed">
                        Yapay zeka teknolojimiz ile kozmetik ürünlerinizi saniyeler içinde analiz edin.
                        Cildinize uygun olmayan içerikleri anında tespit edin.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center gap-4 justify-center md:justify-start">
                        <button
                            onClick={() => scrollToSection('features')}
                            className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-pink-500 to-pink-600 text-white rounded-2xl font-bold shadow-lg shadow-pink-500/30 hover:shadow-pink-500/50 hover:-translate-y-1 transition-all flex items-center justify-center gap-3"
                        >
                            <ScanLine size={20} />
                            <span>Hemen Analiz Et</span>
                        </button>

                        <button
                            onClick={toggleProducts}
                            className="w-full sm:w-auto px-8 py-4 bg-white border-2 border-pink-100 hover:border-pink-300 text-gray-700 hover:text-pink-600 rounded-2xl font-bold transition-all flex items-center justify-center gap-3"
                        >
                            <span>Ürünleri Keşfet</span>
                            <ArrowRight size={20} />
                        </button>
                    </div>

                    <div className="pt-8"></div>
                </div>

                {/* Hero Image / CSS Phone Mockup (Right) */}
                <div className="relative h-[600px] w-full flex items-center justify-center perspective-1000">

                    {/* Animated Bubble */}
                    <div className="absolute right-0 md:-right-4 top-1/3 z-30 animate-bounce">
                        <button
                            onClick={() => scrollToSection('features')}
                            className="group relative bg-white px-6 py-4 rounded-2xl rounded-tr-none shadow-xl border border-pink-100 hover:scale-105 transition-transform"
                        >
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-pink-100 text-pink-500 rounded-full group-hover:bg-pink-500 group-hover:text-white transition-colors">
                                    <Sparkles size={20} />
                                </div>
                                <div className="text-left">
                                    <p className="text-xs text-gray-400 font-bold uppercase">Yapay Zeka</p>
                                    <p className="text-sm font-bold text-gray-800">Şimdi Analiz Et!</p>
                                </div>
                            </div>
                            {/* Arrow/Tail */}
                            <div className="absolute -right-2 top-0 w-4 h-4 bg-white rotate-45 border-t border-r border-pink-100"></div>
                        </button>
                    </div>

                    {/* CSS Phone */}
                    <div className="relative w-[300px] h-[580px] bg-gray-900 rounded-[3rem] border-[8px] border-gray-900 shadow-2xl overflow-hidden z-20">
                        {/* Status Bar */}
                        <div className="absolute top-0 w-full h-8 bg-black z-30 flex justify-between px-6 items-center">
                            <span className="text-[10px] text-white font-bold">19:23</span>
                            <div className="flex gap-1">
                                <span className="w-3 h-3 bg-white rounded-full"></span>
                                <span className="w-3 h-3 bg-white/50 rounded-full"></span>
                            </div>
                        </div>

                        {/* Screen Content */}
                        <div className="absolute inset-0 bg-gray-50 pt-10 flex flex-col">
                            {/* App Header */}
                            <div className="px-6 pb-4 bg-white shadow-sm flex justify-between items-center">
                                <div>
                                    <p className="text-xs text-gray-400">Hoşgeldin,</p>
                                    <p className="font-bold text-gray-800">Güzellik Asistanı</p>
                                </div>
                                <div className="w-8 h-8 bg-pink-100 rounded-full flex items-center justify-center text-pink-500">
                                    <MessageCircle size={16} />
                                </div>
                            </div>

                            {/* Chat Interface */}
                            <div className="flex-1 p-4 space-y-4 overflow-hidden relative">
                                {/* AI Message */}
                                <div className="flex gap-2">
                                    <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-pink-400 to-purple-500 flex-shrink-0"></div>
                                    <div className="p-3 bg-white rounded-2xl rounded-tl-none shadow-sm text-xs text-gray-600 max-w-[80%] animate-in slide-in-from-left duration-500">
                                        Merhaba! Bugün cildin için hangi ürünü analiz edelim? 💖
                                    </div>
                                </div>

                                {/* User Message (Animated) */}
                                <div className="flex gap-2 justify-end pt-4">
                                    <div className="p-3 bg-pink-500 text-white rounded-2xl rounded-tr-none shadow-sm text-xs max-w-[80%] animate-in slide-in-from-right delay-300 duration-500 fill-mode-both">
                                        Retinol serumum cildime uygun mu?
                                    </div>
                                    <div className="w-8 h-8 rounded-full bg-gray-200 flex-shrink-0"></div>
                                </div>

                                {/* Analyzing Animation */}
                                <div className="pt-4 flex justify-center">
                                    <div className="bg-white/95 px-4 py-2 rounded-full border border-pink-100 shadow-sm flex items-center gap-2 animate-in fade-in delay-700 duration-500 fill-mode-both">
                                        <Sparkles size={12} className="text-pink-500 animate-spin" />
                                        <span className="text-[10px] font-bold text-gray-500">İçerikler taranıyor...</span>
                                    </div>
                                </div>

                                {/* Result Card */}
                                <div className="mt-2 bg-white p-3 rounded-xl border border-green-100 shadow-sm animate-in zoom-in delay-1000 duration-500 fill-mode-both">
                                    <div className="flex items-center gap-2 mb-2">
                                        <div className="w-6 h-6 rounded-full bg-green-100 text-green-600 flex items-center justify-center">
                                            <ScanLine size={12} />
                                        </div>
                                        <span className="text-xs font-bold text-green-700">%96 Uyumlu</span>
                                    </div>
                                    <div className="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden">
                                        <div className="h-full bg-green-500 w-[96%]"></div>
                                    </div>
                                </div>
                            </div>

                            {/* Bottom Bar */}
                            <div className="h-16 bg-white border-t border-gray-100 flex justify-around items-center px-6">
                                <div className="w-8 h-1 bg-pink-500 rounded-full"></div>
                                <div className="w-8 h-1 bg-gray-200 rounded-full"></div>
                                <div className="w-8 h-1 bg-gray-200 rounded-full"></div>
                            </div>
                        </div>
                    </div>

                    {/* Static rings for better performance */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[340px] h-[340px] border border-pink-100/50 rounded-full -z-10"></div>
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[420px] h-[420px] border border-turquoise-100/50 rounded-full -z-10"></div>
                </div>
            </div>
        </section>
    );
};
