"use client";

import React, { useState } from 'react';
import { X, Mail, Send, CheckCircle, Loader2 } from 'lucide-react';

interface ModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export const ContactModal: React.FC<ModalProps> = ({ isOpen, onClose }) => {
    const [isLoading, setIsLoading] = useState(false);
    const [isSent, setIsSent] = useState(false);

    if (!isOpen) return null;

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        // Simulate API call
        setTimeout(() => {
            setIsLoading(false);
            setIsSent(true);
            setTimeout(() => {
                setIsSent(false); // Reset for next time if needed, or close
                onClose();
            }, 2000);
        }, 1500);
    };

    return (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose}></div>
            <div className="relative bg-white rounded-3xl shadow-2xl max-w-md w-full p-8 animate-in zoom-in-95 duration-200">
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 p-2 rounded-full hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-colors"
                >
                    <X size={20} />
                </button>

                {isSent ? (
                    <div className="text-center py-12 animate-in fade-in">
                        <div className="h-20 w-20 bg-green-100 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
                            <CheckCircle size={40} />
                        </div>
                        <h3 className="text-2xl font-bold text-gray-900 mb-2">Gönderildi!</h3>
                        <p className="text-gray-500">Mesajınız bize ulaştı. En kısa sürede dönüş yapacağız.</p>
                    </div>
                ) : (
                    <>
                        <div className="text-center mb-6">
                            <div className="h-12 w-12 bg-pink-100 text-pink-500 rounded-full flex items-center justify-center mx-auto mb-4">
                                <Mail size={24} />
                            </div>
                            <h3 className="text-2xl font-bold text-gray-900">Bize Ulaşın</h3>
                            <p className="text-gray-500">Sorularınız için yanınızdayız.</p>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">E-posta</label>
                                <input required type="email" className="w-full px-4 py-3 rounded-xl bg-gray-50 border-none focus:ring-2 focus:ring-pink-500" placeholder="ornek@email.com" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Mesaj</label>
                                <textarea required className="w-full px-4 py-3 rounded-xl bg-gray-50 border-none focus:ring-2 focus:ring-pink-500 h-32 resize-none" placeholder="Nasıl yardımcı olabiliriz?"></textarea>
                            </div>
                            <button
                                disabled={isLoading}
                                className="w-full py-4 bg-pink-500 hover:bg-pink-600 text-white font-bold rounded-xl shadow-lg shadow-pink-500/20 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                            >
                                {isLoading ? <Loader2 size={18} className="animate-spin" /> : <Send size={18} />}
                                {isLoading ? 'Gönderiliyor...' : 'Gönder'}
                            </button>
                        </form>
                    </>
                )}
            </div>
        </div>
    );
};
