"use client";

import React, { useState } from 'react';
import { X, Mail, Lock, User, ArrowRight, Loader2, CheckCircle } from 'lucide-react';

interface AuthModalProps {
    isOpen: boolean;
    onClose: () => void;
    onLogin: (name: string) => void;
}

type AuthMode = 'login' | 'register';

export const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose, onLogin }) => {
    const [mode, setMode] = useState<AuthMode>('login');
    const [isLoading, setIsLoading] = useState(false);

    // Form States
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    if (!isOpen) return null;

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);

        // Simulate API delay
        setTimeout(() => {
            setIsLoading(false);
            onLogin(name || "Ziyaretçi"); // Default name if login mode
            onClose();
        }, 1500);
    };

    return (
        <div className={`fixed inset-0 z-[60] flex items-center justify-center p-4 transition-opacity duration-300 ${isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
            <div
                className="absolute inset-0 bg-black/60 backdrop-blur-sm" // Standard backdrop
                onClick={onClose}
            />

            <div className={`relative bg-white w-full max-w-md rounded-3xl shadow-2xl overflow-hidden flex flex-col transition-transform duration-300 ${isOpen ? 'scale-100 translate-y-0' : 'scale-95 translate-y-10'}`}>
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 p-2 rounded-full hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-colors z-10"
                >
                    <X size={20} />
                </button>

                {/* Header / Tabs */}
                <div className="flex text-center border-b border-gray-100">
                    <button
                        onClick={() => setMode('login')}
                        className={`flex-1 py-6 text-sm font-bold tracking-wider uppercase transition-colors relative ${mode === 'login' ? 'text-pink-600' : 'text-gray-400 hover:text-gray-600'}`}
                    >
                        Giriş Yap
                        {mode === 'login' && <div className="absolute bottom-0 left-0 w-full h-1 bg-pink-500 rounded-t-lg" />}
                    </button>
                    <button
                        onClick={() => setMode('register')}
                        className={`flex-1 py-6 text-sm font-bold tracking-wider uppercase transition-colors relative ${mode === 'register' ? 'text-pink-600' : 'text-gray-400 hover:text-gray-600'}`}
                    >
                        Kayıt Ol
                        {mode === 'register' && <div className="absolute bottom-0 left-0 w-full h-1 bg-pink-500 rounded-t-lg" />}
                    </button>
                </div>

                <div className="p-8">
                    <div className="text-center mb-8">
                        <h2 className="text-2xl font-bold text-gray-900 mb-2">
                            {mode === 'login' ? 'Hoş Geldin! 👋' : 'Aramıza Katıl ✨'}
                        </h2>
                        <p className="text-gray-500 text-sm">
                            {mode === 'login' ? 'Hesabına giriş yap ve güzelliği keşfet.' : 'Özel teklifler için hemen üye ol.'}
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-4">
                        {mode === 'register' && (
                            <div className="space-y-1">
                                <label className="text-xs font-bold text-gray-500 uppercase ml-1">İsim Soyisim</label>
                                <div className="relative">
                                    <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                                    <input
                                        type="text"
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                        placeholder="Adınız"
                                        className="w-full pl-11 pr-4 py-3 bg-gray-50 rounded-xl border-none focus:ring-2 focus:ring-pink-500 transition-all font-medium"
                                    />
                                </div>
                            </div>
                        )}

                        <div className="space-y-1">
                            <label className="text-xs font-bold text-gray-500 uppercase ml-1">E-posta</label>
                            <div className="relative">
                                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="ornek@email.com"
                                    className="w-full pl-11 pr-4 py-3 bg-gray-50 rounded-xl border-none focus:ring-2 focus:ring-pink-500 transition-all font-medium"
                                />
                            </div>
                        </div>

                        <div className="space-y-1">
                            <label className="text-xs font-bold text-gray-500 uppercase ml-1">Şifre</label>
                            <div className="relative">
                                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                                <input
                                    type="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="••••••••"
                                    className="w-full pl-11 pr-4 py-3 bg-gray-50 rounded-xl border-none focus:ring-2 focus:ring-pink-500 transition-all font-medium"
                                />
                            </div>
                        </div>

                        {mode === 'login' && (
                            <div className="flex justify-end">
                                <button type="button" className="text-xs text-pink-500 hover:text-pink-600 font-bold">Şifremi Unuttum?</button>
                            </div>
                        )}

                        <button
                            type="submit"
                            disabled={isLoading}
                            className="w-full py-4 bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white font-bold rounded-xl shadow-lg shadow-pink-500/20 transition-all flex items-center justify-center gap-2 mt-4"
                        >
                            {isLoading ? <Loader2 size={20} className="animate-spin" /> : (
                                <>
                                    {mode === 'login' ? 'Giriş Yap' : 'Kayıt Ol'}
                                    <ArrowRight size={20} />
                                </>
                            )}
                        </button>
                    </form>
                </div>

                <div className="bg-gray-50 p-6 text-center text-sm text-gray-500">
                    {mode === 'login' ? (
                        <>
                            Hesabın yok mu? {' '}
                            <button onClick={() => setMode('register')} className="font-bold text-pink-600 hover:underline">Hemen Kayıt Ol</button>
                        </>
                    ) : (
                        <>
                            Zaten hesabın var mı? {' '}
                            <button onClick={() => setMode('login')} className="font-bold text-pink-600 hover:underline">Giriş Yap</button>
                        </>
                    )}
                </div>

            </div>
        </div>
    );
};
