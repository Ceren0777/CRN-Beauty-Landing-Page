"use client";

import React from 'react';
import { X, Sparkles, Plus, Check } from 'lucide-react';

interface Props {
    isOpen: boolean;
    onClose: () => void;
    recommendation: { name: string; reason: string } | null;
    isLoading: boolean;
}

export const SmartCartModal: React.FC<Props> = ({ isOpen, onClose, recommendation, isLoading }) => {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[70] flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose}></div>

            <div className="relative bg-white rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden animate-in fade-in zoom-in duration-300">
                {/* Header */}
                <div className="bg-gradient-to-r from-pink-500 to-turquoise-500 p-6 text-white text-center relative overflow-hidden">
                    <div className="relative z-10">
                        <Sparkles size={32} className="mx-auto mb-2 opacity-90" />
                        <h3 className="text-2xl font-bold">Harika Bir Seçim!</h3>
                        <p className="opacity-90 text-sm">Sepetiniz güncellendi.</p>
                    </div>
                    {/* Abstract circles */}
                    <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -mr-10 -mt-10"></div>
                </div>

                <div className="p-8">
                    {isLoading ? (
                        <div className="text-center py-8">
                            <div className="w-16 h-16 border-4 border-pink-200 border-t-pink-500 rounded-full animate-spin mx-auto mb-4"></div>
                            <h4 className="font-bold text-gray-700 animate-pulse">Yapay Zeka Analiz Ediyor...</h4>
                            <p className="text-sm text-gray-400 mt-2">Seçtiğiniz ürünün içeriklerine uygun eşleşme aranıyor.</p>
                        </div>
                    ) : recommendation ? (
                        <div className="space-y-6">
                            <div className="bg-pink-50 rounded-2xl p-6 border border-pink-100">
                                <h4 className="font-bold text-gray-900 mb-1 flex items-center gap-2">
                                    <span className="text-xl">💡</span> Öneri: {recommendation.name}
                                </h4>
                                <p className="text-gray-600 text-sm italic border-l-4 border-pink-400 pl-3 my-3">
                                    "{recommendation.reason}"
                                </p>
                            </div>

                            <div className="flex gap-4">
                                <button
                                    onClick={onClose}
                                    className="flex-1 py-3 border-2 border-gray-100 rounded-xl font-bold text-gray-500 hover:border-gray-200 hover:bg-gray-50 transition-colors"
                                >
                                    Teşekkürler
                                </button>
                                <button className="flex-1 py-3 bg-gradient-to-r from-pink-500 to-pink-600 text-white rounded-xl font-bold shadow-lg shadow-pink-500/30 hover:shadow-pink-500/50 transition-all flex items-center justify-center gap-2">
                                    <Plus size={18} />
                                    Bunu da Ekle
                                </button>
                            </div>
                        </div>
                    ) : (
                        <div className="text-center">
                            <p className="text-gray-500">Ürün başarıyla eklendi.</p>
                            <button
                                onClick={onClose}
                                className="mt-6 px-8 py-3 bg-gray-900 text-white rounded-xl font-bold hover:bg-black transition-colors"
                            >
                                Alışverişe Devam Et
                            </button>
                        </div>
                    )}
                </div>

            </div>
        </div>
    );
};
