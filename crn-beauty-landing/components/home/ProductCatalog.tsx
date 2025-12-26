"use client";

import React, { useState } from 'react';
import { products } from '@/data/products';
import { ShoppingBag, Star, Plus } from 'lucide-react';
import { useSmartCart } from '@/hooks/useSmartCart';
import { SmartCartModal } from '@/components/ai/SmartCartModal';
import Image from 'next/image';

export const ProductCatalog = () => {
    const categories = Object.keys(products);
    const [activeTab, setActiveTab] = useState(categories[0]);
    const { smartAddToCart: addToCart, isSmartModalOpen, closeSmartModal, recommendation, isLoading } = useSmartCart();

    return (
        <section id="products-catalog" className="py-24">
            <div className="max-w-7xl mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-bold text-gray-900 mb-4">Ürün Kataloğu</h2>
                    <p className="text-gray-500">İhtiyacınıza uygun ürünleri kategorilere göre inceleyin.</p>
                </div>

                {/* Tabs */}
                <div className="flex flex-wrap justify-center gap-4 mb-12">
                    {categories.map((cat) => (
                        <button
                            key={cat}
                            onClick={() => setActiveTab(cat)}
                            className={`px-6 py-3 rounded-full font-bold transition-all duration-300 border-2
                                ${activeTab === cat
                                    ? 'bg-pink-500 border-pink-500 text-white shadow-lg shadow-pink-500/25 scale-105'
                                    : 'bg-white border-pink-100 text-gray-500 hover:border-pink-300 hover:text-pink-500'}
                            `}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                {/* Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {products[activeTab as keyof typeof products].map((item, idx) => (
                        <div key={idx} className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-xl transition-all border border-white/50 hover:border-pink-200 group relative overflow-hidden">
                            <div className="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity">
                                <button
                                    onClick={() => addToCart({ name: item.name, desc: item.desc, price: item.price, image: item.image })}
                                    className="h-8 w-8 bg-pink-100 rounded-full flex items-center justify-center text-pink-500 hover:bg-pink-500 hover:text-white transition-colors"
                                >
                                    <Plus size={18} />
                                </button>
                            </div>
                            <div className="flex items-start gap-4">
                                <div className="h-16 w-16 bg-gray-100 rounded-2xl flex-shrink-0 overflow-hidden border border-gray-100 relative">
                                    <div className="w-full h-full flex items-center justify-center text-pink-300">
                                        <ShoppingBag size={24} />
                                    </div>
                                </div>
                                <div className="flex-1">
                                    <h3 className="font-bold text-gray-900 group-hover:text-pink-600 transition-colors">{item.name}</h3>
                                    <p className="text-sm text-gray-500 mt-1 leading-snug">{item.desc}</p>
                                    <div className="flex gap-1 mt-3 items-center justify-between">
                                        <div className="flex gap-0.5">
                                            {[...Array(5)].map((_, i) => (
                                                <Star key={i} size={12} className="text-yellow-400 fill-current" />
                                            ))}
                                        </div>
                                        <span className="font-bold text-pink-600 text-lg">{item.price} ₺</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

            </div>

            <SmartCartModal
                isOpen={isSmartModalOpen}
                onClose={closeSmartModal}
                recommendation={recommendation}
                isLoading={isLoading}
            />
        </section >
    );
};
