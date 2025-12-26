import React from 'react';
import { Instagram, Twitter, Linkedin, Mail } from 'lucide-react';
import Link from 'next/link';

export const Footer = () => {
    return (
        <footer className="bg-white/80 border-t border-pink-100 py-12 px-6 backdrop-blur-sm">
            <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-8">
                <div className="col-span-1 md:col-span-1">
                    <h3 className="text-2xl font-light tracking-widest bg-clip-text text-transparent bg-gradient-to-r from-pink-500 to-turquoise-500 mb-4">
                        CRN-BEAUTY
                    </h3>
                    <p className="text-gray-500 text-sm leading-relaxed">
                        Güzellik ve teknolojiyi birleştirerek cildiniz için en doğru ürünleri bulmanızı sağlıyoruz.
                    </p>
                    <div className="flex gap-4 mt-6">
                        <a href="#" className="text-gray-400 hover:text-pink-500 transition-colors"><Instagram size={20} /></a>
                        <a href="#" className="text-gray-400 hover:text-pink-500 transition-colors"><Twitter size={20} /></a>
                        <a href="#" className="text-gray-400 hover:text-pink-500 transition-colors"><Linkedin size={20} /></a>
                    </div>
                </div>

                <div>
                    <h4 className="font-bold text-gray-800 mb-4">Platform</h4>
                    <ul className="space-y-2 text-sm text-gray-500">
                        {/* Functional Links */}
                        <li><button onClick={() => document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })} className="hover:text-pink-500">Analiz Aracı</button></li>
                        <li><button onClick={() => document.getElementById('products-catalog')?.scrollIntoView({ behavior: 'smooth' })} className="hover:text-pink-500">Ürün Kataloğu</button></li>
                        <li><button onClick={() => document.getElementById('articles')?.scrollIntoView({ behavior: 'smooth' })} className="hover:text-pink-500">Blog</button></li>
                        <li><Link href="/topluluk" className="hover:text-pink-500">Topluluk</Link></li>
                    </ul>
                </div>

                <div>
                    <h4 className="font-bold text-gray-800 mb-4">Kurumsal</h4>
                    <ul className="space-y-2 text-sm text-gray-500">
                        <li><Link href="/hakkimizda" className="hover:text-pink-500">Hakkımızda</Link></li>
                        <li><Link href="/kariyer" className="hover:text-pink-500">Kariyer</Link></li>
                        <li><Link href="/gizlilik" className="hover:text-pink-500">Gizlilik Politikası</Link></li>
                        <li><button onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })} className="hover:text-pink-500">İletişim</button></li>
                    </ul>
                </div>

                <div>
                    <h4 className="font-bold text-gray-800 mb-4">Bülten</h4>
                    <p className="text-xs text-gray-500 mb-4">En yeni trendlerden haberdar olun.</p>
                    <div className="flex gap-2">
                        <input
                            type="email"
                            placeholder="E-posta adresiniz"
                            className="flex-1 bg-gray-50 rounded-lg px-3 py-2 text-sm border-none focus:ring-1 focus:ring-pink-500"
                        />
                        <button className="bg-pink-500 text-white p-2 rounded-lg hover:bg-pink-600 transition-colors">
                            <Mail size={18} />
                        </button>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-gray-50 text-center text-xs text-gray-400">
                &copy; 2025 CRN Beauty Teknoloji A.Ş. Tüm hakları saklıdır.
            </div>
        </footer>
    );
};
