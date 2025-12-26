"use client";

import React from 'react';
import { X, ShoppingBag, Trash2 } from 'lucide-react';
import { useCart } from '@/context/CartContext';

interface CartDrawerProps {
    isOpen: boolean;
    onClose: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({ isOpen, onClose }) => {
    const { cartItems, removeFromCart, cartTotal } = useCart();

    return (
        <div className={`fixed inset-0 z-[60] transform transition-all duration-300 ${isOpen ? 'translate-x-0' : 'translate-x-full pointer-events-none'}`}>
            <div
                className={`absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0'}`}
                onClick={onClose}
            ></div>

            <div className={`absolute top-0 right-0 h-full w-full max-w-md bg-white shadow-2xl flex flex-col transition-transform duration-300 ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
                <div className="p-6 border-b border-gray-100 flex items-center justify-between">
                    <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                        <ShoppingBag size={20} className="text-pink-500" />
                        Sepetim ({cartItems.length})
                    </h2>
                    <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-400">
                        <X size={20} />
                    </button>
                </div>

                <div className="flex-1 overflow-y-auto p-6 space-y-6">
                    {cartItems.length === 0 ? (
                        <div className="text-center text-gray-400 mt-20">
                            <ShoppingBag size={48} className="mx-auto mb-4 opacity-50" />
                            <p>Sepetiniz boş.</p>
                        </div>
                    ) : (
                        cartItems.map((item) => (
                            <div key={item.cartId} className="flex gap-4 animate-in slide-in-from-right-4">
                                <div className="h-20 w-20 bg-gray-100 rounded-xl flex-shrink-0 flex items-center justify-center text-gray-300">
                                    <ShoppingBag size={24} />
                                </div>
                                <div className="flex-1">
                                    <h3 className="font-bold text-gray-800 line-clamp-1">{item.name}</h3>
                                    <p className="text-sm text-gray-500 mb-2 line-clamp-1">{item.desc}</p>
                                    <div className="flex items-center justify-between">
                                        <span className="font-bold text-pink-500">₺{item.price}</span>
                                        <button
                                            onClick={() => removeFromCart(item.cartId)}
                                            className="text-gray-300 hover:text-red-500 transition-colors"
                                        >
                                            <Trash2 size={16} />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>

                {cartItems.length > 0 && (
                    <div className="p-6 border-t border-gray-100 bg-gray-50/50">
                        <div className="flex justify-between mb-4 text-sm">
                            <span className="text-gray-500">Ara Toplam</span>
                            <span className="font-bold text-gray-900">₺{cartTotal}</span>
                        </div>
                        <button className="w-full py-4 bg-pink-500 text-white font-bold rounded-xl hover:bg-pink-600 transition-colors shadow-lg shadow-pink-500/20">
                            Ödemeye Geç
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};
