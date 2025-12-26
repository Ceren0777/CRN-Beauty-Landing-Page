"use client";

import React, { useState } from 'react';
import { Search, ShoppingBag, Bell } from 'lucide-react';
import { CartDrawer } from '@/components/ui/CartDrawer';
import { useUI } from '@/context/UIContext';
import { useCart } from '@/context/CartContext';
import Link from 'next/link';

import { AuthModal } from '@/components/ui/AuthModal';

export const Header = () => {
    const [isCartOpen, setIsCartOpen] = useState(false);
    const [isNotifOpen, setIsNotifOpen] = useState(false);

    // Use global UI State
    const {
        toggleProducts,
        scrollToSection,
        openContactModal,
        isAuthModalOpen,
        openAuthModal,
        closeAuthModal,
        user,
        login,
        logout
    } = useUI();

    const { cartItems } = useCart();

    const handleNavClick = (e: React.MouseEvent, action: string) => {
        if (action === 'products') { e.preventDefault(); toggleProducts(); }
        else if (action === 'contact') { e.preventDefault(); openContactModal(); }
        else if (action === 'hero' || action === 'features' || action === 'articles') { e.preventDefault(); scrollToSection(action); }
    };

    const handleLogout = () => {
        logout();
        setIsNotifOpen(false);
    };

    const notifications = [
        { text: "Yeni 'Cilt Döngüsü' makalesi yayında!", time: "2s önce", read: false },
        { text: "Favori ürünün indirime girdi.", time: "1g önce", read: true },
    ];

    return (
        <>
            <header className="sticky top-0 z-40 bg-white/95 border-b border-pink-100">
                <div className="px-6 h-20 flex items-center justify-between gap-8">

                    {/* Navbar */}
                    <nav className="hidden md:flex items-center gap-1">
                        <button onClick={(e) => handleNavClick(e, 'hero')} className="px-4 py-2 text-sm font-medium text-gray-600 hover:text-pink-500 hover:bg-pink-50 rounded-full transition-all">Ana Sayfa</button>
                        <button onClick={(e) => handleNavClick(e, 'features')} className="px-4 py-2 text-sm font-medium text-gray-600 hover:text-pink-500 hover:bg-pink-50 rounded-full transition-all">Analiz</button>
                        <button onClick={(e) => handleNavClick(e, 'products')} className="px-4 py-2 text-sm font-medium text-gray-600 hover:text-pink-500 hover:bg-pink-50 rounded-full transition-all">Ürünler</button>
                        <button onClick={(e) => handleNavClick(e, 'articles')} className="px-4 py-2 text-sm font-medium text-gray-600 hover:text-pink-500 hover:bg-pink-50 rounded-full transition-all">Makaleler</button>
                        <Link href="/topluluk" className="px-4 py-2 text-sm font-medium text-gray-600 hover:text-pink-500 hover:bg-pink-50 rounded-full transition-all">Topluluk</Link>
                        <button onClick={(e) => handleNavClick(e, 'contact')} className="px-4 py-2 text-sm font-medium text-gray-600 hover:text-pink-500 hover:bg-pink-50 rounded-full transition-all">İletişim</button>
                    </nav>

                    <div className="flex-1 max-w-sm relative group hidden lg:block">
                        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-pink-500 transition-colors">
                            <Search size={16} />
                        </div>
                        <input type="text" placeholder="Ara..." className="w-full h-10 bg-gray-50 border-none rounded-full pl-10 pr-4 text-sm font-medium text-gray-700 focus:ring-2 focus:ring-pink-100 focus:bg-white transition-all placeholder:text-gray-400" />
                    </div>

                    <div className="flex items-center gap-3 ml-auto">

                        {/* Notifications (Only show if logged in) */}
                        {user && (
                            <div className="relative">
                                <button
                                    onClick={() => setIsNotifOpen(!isNotifOpen)}
                                    className="p-2.5 rounded-full hover:bg-pink-50 text-gray-500 hover:text-pink-500 transition-colors relative"
                                >
                                    <Bell size={20} />
                                    <span className="absolute top-2 right-2 h-2 w-2 bg-pink-500 rounded-full border border-white"></span>
                                </button>

                                {isNotifOpen && (
                                    <div className="absolute right-0 top-full mt-2 w-72 bg-white rounded-2xl shadow-xl border border-pink-50 py-2 animate-in zoom-in-95 z-50">
                                        <h4 className="px-4 py-2 text-xs font-bold text-gray-400 uppercase tracking-wider">Bildirimler</h4>
                                        {notifications.map((n, i) => (
                                            <div key={i} className="px-4 py-3 hover:bg-gray-50 cursor-pointer border-b border-gray-50 last:border-0 relative">
                                                {!n.read && <span className="absolute left-2 top-4 w-1.5 h-1.5 bg-pink-500 rounded-full"></span>}
                                                <p className="text-sm font-medium text-gray-800">{n.text}</p>
                                                <p className="text-xs text-gray-400 mt-1">{n.time}</p>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        )}

                        {/* User Profile or Login Button */}
                        {user ? (
                            <button
                                onClick={handleLogout}
                                className="hidden sm:flex items-center gap-3 pl-2 pr-4 py-1.5 rounded-full hover:bg-gray-50 transition-colors border border-transparent hover:border-gray-100 group"
                            >
                                <div className="h-8 w-8 bg-gradient-to-br from-pink-400 to-purple-500 rounded-full flex items-center justify-center text-white font-bold text-xs shadow-sm">
                                    {user.name.charAt(0).toUpperCase()}
                                </div>
                                <div className="text-left hidden xl:block">
                                    <p className="text-sm font-bold text-gray-800 leading-none group-hover:text-pink-600 transition-colors">{user.name}</p>
                                </div>
                            </button>
                        ) : (
                            <button
                                onClick={openAuthModal}
                                className="px-5 py-2.5 bg-gray-900 text-white text-sm font-bold rounded-full hover:bg-gray-800 transition-colors shadow-lg shadow-gray-900/10"
                            >
                                Giriş Yap
                            </button>
                        )}

                        <button
                            onClick={() => setIsCartOpen(true)}
                            className="relative h-10 w-10 bg-gray-900 rounded-full flex items-center justify-center text-white shadow-lg shadow-gray-900/20 hover:scale-105 transition-transform"
                        >
                            <ShoppingBag size={18} />
                            {cartItems.length > 0 && (
                                <span className="absolute -top-1 -right-1 h-4 w-4 bg-pink-500 rounded-full flex items-center justify-center text-[10px] font-bold border-2 border-white">{cartItems.length}</span>
                            )}
                        </button>
                    </div>
                </div>
            </header>

            <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
            <AuthModal isOpen={isAuthModalOpen} onClose={closeAuthModal} onLogin={login} />
        </>
    );
};
