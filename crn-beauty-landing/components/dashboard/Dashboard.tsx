"use client";

import React from 'react';
import { useUI } from '@/context/UIContext';
import { useCart } from '@/context/CartContext';
import { Clock, Heart, Calendar, Settings, Trash2, ShoppingBag } from 'lucide-react';
import { products } from '@/data/products';

// --- History Data ---
const historyData = [
    { name: "La Roche-Posay Anthelios", score: 92, date: "25.12.2025", status: "Güvenli" },
    { name: "The Ordinary Niacinamide", score: 88, date: "24.12.2025", status: "Orta Risk" },
    { name: "CeraVe Foaming Cleanser", score: 95, date: "23.12.2025", status: "Güvenli" },
    { name: "Neutrogena Hydro Boost", score: 85, date: "22.12.2025", status: "Güvenli" },
    { name: "L'Oreal Revitalift", score: 78, date: "20.12.2025", status: "Orta Risk" },
    { name: "Garnier Micellar Water", score: 90, date: "19.12.2025", status: "Güvenli" },
    { name: "Maybelline Fit Me", score: 82, date: "18.12.2025", status: "Güvenli" },
    { name: "Kiehl's Ultra Facial", score: 94, date: "15.12.2025", status: "Güvenli" },
    { name: "Drunk Elephant Polypeptide", score: 91, date: "14.12.2025", status: "Güvenli" },
    { name: "Paula's Choice BHA", score: 89, date: "12.12.2025", status: "Güvenli" },
    { name: "Estee Lauder Advanced Night Repair", score: 96, date: "10.12.2025", status: "Güvenli" },
    { name: "Clinique Moisture Surge", score: 87, date: "09.12.2025", status: "Güvenli" }
];

const HistoryView = () => (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4">
        <h2 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
            <Clock className="text-pink-500" /> Geçmiş Taramalar
        </h2>
        <div className="grid gap-3">
            {historyData.map((item, idx) => (
                <div key={idx} className="bg-white p-5 rounded-2xl border border-gray-100 flex items-center justify-between shadow-sm hover:shadow-md transition-all hover:bg-pink-50/20">
                    <div className="flex items-center gap-4">
                        <div className="h-12 w-12 bg-gray-100 rounded-lg flex items-center justify-center text-xs font-bold text-gray-400">IMG</div>
                        <div>
                            <h3 className="font-bold text-gray-800 text-sm md:text-base">{item.name}</h3>
                            <div className="flex gap-3 text-xs text-gray-500 mt-1">
                                <span>{item.date}</span>
                                <span className={`font-bold ${item.score >= 90 ? 'text-green-500' : 'text-yellow-500'}`}>%{item.score} {item.status}</span>
                            </div>
                        </div>
                    </div>
                    <button className="text-pink-500 font-bold text-sm bg-pink-50 px-3 py-1.5 rounded-lg hover:bg-pink-100 transition-colors">
                        Detay
                    </button>
                </div>
            ))}
        </div>
    </div>
);

const FavoritesView = () => {
    // Increased to 8 items as requested
    const favProducts = products['Cilt Bakımı'].slice(0, 8);
    const { addToCart } = useCart();

    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4">
            <h2 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
                <Heart className="text-pink-500" /> Favorilerim
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
                {favProducts.map((item, idx) => (
                    <div key={idx} className="bg-white p-4 rounded-2xl border border-pink-50 shadow-sm flex flex-col hover:border-pink-200 transition-all">
                        <h3 className="font-bold text-gray-800 text-base line-clamp-1">{item.name}</h3>
                        <p className="text-gray-500 text-xs mb-3 line-clamp-2">{item.desc}</p>
                        <div className="mt-auto flex gap-2">
                            <button
                                onClick={() => addToCart({ name: item.name, desc: item.desc })}
                                className="flex-1 py-1.5 bg-pink-500 text-white rounded-lg font-bold text-xs hover:bg-pink-600 transition-colors flex items-center justify-center gap-2"
                            >
                                <ShoppingBag size={14} /> Sepete Ekle
                            </button>
                            <button className="p-1.5 rounded-lg bg-gray-100 text-gray-400 hover:text-red-500 transition-colors">
                                <Trash2 size={16} />
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

const RoutineView = () => {
    const { activeRoutineAge } = useUI();

    // --- Dynamic Routine Data Logic ---
    const getRoutineForAge = (age: string) => {
        const commonSteps = [
            { time: 'Sabah', step: 'Temizleme', product: 'Nazik Köpük Temizleyici', desc: 'Cildi kurutmadan arındırır.' },
            { time: 'Sabah', step: 'Koruma', product: 'SPF 50+ Güneş Kremi', desc: 'UV ışınlarına karşı tam koruma.' },
        ];

        let ageSteps = [];

        if (age === '18-25') {
            ageSteps = [
                { time: 'Sabah', step: 'Nem', product: 'Su Bazlı Nemlendirici', desc: 'Hafif yapılı, sivilce yapmayan formül.' },
                { time: 'Akşam', step: 'Tedavi', product: 'Salisilik Asit (BHA)', desc: 'Gözenekleri temizler ve siyah noktaları önler.' },
                { time: 'Akşam', step: 'Nem', product: 'Jel Nemlendirici', desc: 'Yağsız nem desteği.' }
            ];
        } else if (age === '26-35') {
            ageSteps = [
                { time: 'Sabah', step: 'Antioksidan', product: 'C Vitamini Serumu', desc: 'Cilt tonunu eşitler ve ışıltı verir.' },
                { time: 'Akşam', step: 'Yenileme', product: 'Glikolik Asit (AHA)', desc: 'Ölü hücreleri arındırır, ince çizgileri açar.' },
                { time: 'Akşam', step: 'Göz', product: 'Kafeinli Göz Kremi', desc: 'Şişkinlik ve morluk giderici.' }
            ];
        } else if (age === '36-45') {
            ageSteps = [
                { time: 'Sabah', step: 'Sıkılaştırma', product: 'Peptit Serumu', desc: 'Kolajen üretimini destekler.' },
                { time: 'Akşam', step: 'Anti-Aging', product: 'Retinol %0.3', desc: 'Hücre yenilenmesini hızlandırır.' },
                { time: 'Akşam', step: 'Besleme', product: 'Seramidli Gece Kremi', desc: 'Bariyer onarıcı yoğun bakım.' }
            ];
        } else { // 45+
            ageSteps = [
                { time: 'Sabah', step: 'Dolgunlaştırma', product: 'Hyaluronik Asit & Peptit', desc: 'Yoğun nem ve dolgunluk.' },
                { time: 'Akşam', step: 'Onarım', product: 'Retinal veya Tretinoin', desc: 'Güçlü yaşlanma karşıtı etki.' },
                { time: 'Akşam', step: 'Yoğun Bakım', product: 'Yüz Yağı & Krem', desc: 'Maksimum nem ve elastikiyet.' }
            ];
        }

        return [...commonSteps.slice(0, 1), ...ageSteps, commonSteps[1]]; // Mix steps logically
    };

    const currentRoutine = getRoutineForAge(activeRoutineAge);

    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <h2 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
                    <Calendar className="text-pink-500" /> Günlük Rutin
                </h2>
                <span className="px-4 py-2 rounded-full bg-pink-100 text-pink-600 font-bold text-sm">
                    Yaş Grubu: {activeRoutineAge}
                </span>
            </div>
            <p className="text-gray-500">
                Uzman dermatologlar tarafından {activeRoutineAge} yaş grubunun cilt ihtiyaçlarına özel hazırlanmıştır.
            </p>

            <div className="space-y-4">
                {currentRoutine.map((step, idx) => (
                    <div key={idx} className="flex gap-4 p-4 bg-white rounded-xl border-l-4 border-pink-400 shadow-sm hover:translate-x-1 transition-transform">
                        <div className="w-20 font-bold text-gray-400 text-sm flex items-center border-r border-gray-100 pr-4">
                            {step.time}
                        </div>
                        <div>
                            <span className="text-xs font-bold text-pink-500 uppercase tracking-wider">{step.step}</span>
                            <h4 className="font-bold text-gray-900 text-lg">{step.product}</h4>
                            <p className="text-sm text-gray-500">{step.desc}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

const SettingsView = () => {
    const { openContactModal } = useUI();
    const [notifEnabled, setNotifEnabled] = React.useState(true);
    const [darkMode, setDarkMode] = React.useState(false);

    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4">
            <h2 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
                <Settings className="text-pink-500" /> Ayarlar
            </h2>
            <div className="bg-white rounded-2xl p-8 border border-gray-100 space-y-6">

                {/* Notifications Toggle */}
                <div className="flex items-center justify-between">
                    <div>
                        <h3 className="font-bold text-gray-900">Bildirimler</h3>
                        <p className="text-sm text-gray-500">Kampanyalar ve rutin hatırlatıcıları.</p>
                    </div>
                    <button
                        onClick={() => setNotifEnabled(!notifEnabled)}
                        className={`w-12 h-6 rounded-full relative transition-colors duration-300 ${notifEnabled ? 'bg-pink-500' : 'bg-gray-200'}`}
                    >
                        <div className={`absolute top-1 h-4 w-4 bg-white rounded-full transition-all duration-300 ${notifEnabled ? 'left-7' : 'left-1'}`}></div>
                    </button>
                </div>

                {/* Dark Mode Toggle */}
                <div className="flex items-center justify-between">
                    <div>
                        <h3 className="font-bold text-gray-900">Karanlık Mod</h3>
                        <p className="text-sm text-gray-500">Göz yormayan tema (Yakında).</p>
                    </div>
                    <button
                        onClick={() => setDarkMode(!darkMode)}
                        className={`w-12 h-6 rounded-full relative transition-colors duration-300 ${darkMode ? 'bg-gray-800' : 'bg-gray-200'}`}
                    >
                        <div className={`absolute top-1 h-4 w-4 bg-white rounded-full transition-all duration-300 ${darkMode ? 'left-7' : 'left-1'}`}></div>
                    </button>
                </div>

                {/* Membership */}
                <div className="flex items-center justify-between">
                    <div>
                        <h3 className="font-bold text-gray-900">Üyelik</h3>
                        <p className="text-sm text-gray-500">Pro plandasınız.</p>
                    </div>
                    <button className="text-sm font-bold text-pink-500 hover:text-pink-600">Yönet</button>
                </div>

                {/* Contact Link */}
                <div className="pt-4 border-t border-gray-100">
                    <button
                        onClick={openContactModal}
                        className="w-full py-3 bg-gray-50 text-gray-700 font-bold rounded-xl hover:bg-pink-50 hover:text-pink-500 transition-colors"
                    >
                        Bize Ulaşın / Destek
                    </button>
                </div>
            </div>
        </div>
    );
};

export const Dashboard = () => {
    const { currentView } = useUI();

    if (currentView === 'home') return null;

    return (
        <section className="py-12 min-h-[60vh]">
            <div className="max-w-4xl mx-auto">
                {currentView === 'history' && <HistoryView />}
                {currentView === 'favorites' && <FavoritesView />}
                {currentView === 'routine' && <RoutineView />}
                {currentView === 'settings' && <SettingsView />}
            </div>
        </section>
    );
};
