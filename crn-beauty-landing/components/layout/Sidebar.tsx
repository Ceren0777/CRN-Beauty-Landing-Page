"use client";

import React, { useState } from 'react';
import {
    History, Heart, Calendar, Settings,
    Menu, ChevronLeft, ChevronDown
} from 'lucide-react';
import { useUI, ViewType } from '@/context/UIContext';

interface SidebarProps {
    isOpen: boolean;
    setIsOpen: (val: boolean) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ isOpen, setIsOpen }) => {
    const [isRoutineOpen, setIsRoutineOpen] = useState(false);
    const { currentView, setCurrentView, activeRoutineAge, setActiveRoutineAge } = useUI();

    const handleLinkClick = (e: React.MouseEvent, view: ViewType, subItem?: string) => {
        e.preventDefault();
        setCurrentView(view);
        if (subItem) {
            // Extract age from string "18-25 Yaş" -> "18-25"
            setActiveRoutineAge(subItem.replace(' Yaş', ''));
        }
        // Mobile auto-close
        if (window.innerWidth < 768) {
            setIsOpen(false);
        }
    };

    const menuItems = [
        { icon: History, label: 'Geçmiş Taramalar', view: 'history' },
        { icon: Heart, label: 'Favoriler', view: 'favorites' },
        {
            icon: Calendar,
            label: 'Günlük Rutin',
            view: 'routine',
            hasSubmenu: true,
            subItems: ['18-25 Yaş', '26-35 Yaş', '36-45 Yaş', '45+ Yaş']
        },
        { icon: Settings, label: 'Ayarlar', view: 'settings' },
    ];

    return (
        <>
            <div
                className={`fixed inset-0 bg-black/50 z-40 md:hidden transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
                    }`}
                onClick={() => setIsOpen(false)}
            />

            <aside
                className={`fixed top-0 left-0 h-screen bg-white border-r border-pink-100 transition-all duration-300 z-50 flex flex-col
          ${isOpen ? 'w-64 translate-x-0' : '-translate-x-full md:translate-x-0 md:w-20'}
        `}
            >
                <div className="p-6 flex items-center justify-between border-b border-pink-50 min-h-[88px]">
                    <div
                        onClick={() => setCurrentView('home')}
                        className={`cursor-pointer font-sans font-light tracking-[0.2em] text-lg bg-clip-text text-transparent bg-gradient-to-r from-pink-500 to-turquoise-500 overflow-hidden whitespace-nowrap transition-all duration-300 ${isOpen ? 'w-auto opacity-100' : 'w-0 opacity-0 md:hidden'}`}
                    >
                        CRN-BEAUTY
                    </div>

                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="p-1.5 rounded-lg hover:bg-pink-50 text-pink-500 transition-colors"
                    >
                        {isOpen ? <ChevronLeft size={20} /> : <Menu size={20} />}
                    </button>
                </div>

                <nav className="flex-1 p-4 space-y-2 overflow-y-auto scrollbar-hide">
                    {menuItems.map((item, idx) => (
                        <div key={idx}>
                            <a
                                href="#"
                                onClick={(e) => {
                                    if (item.hasSubmenu) {
                                        e.preventDefault();
                                        if (isOpen) setIsRoutineOpen(!isRoutineOpen);
                                        else setIsOpen(true);
                                    } else {
                                        handleLinkClick(e, item.view as ViewType);
                                    }
                                }}
                                className={`flex items-center gap-4 p-3 rounded-2xl transition-all duration-200 group cursor-pointer
                            ${currentView === item.view ? 'bg-pink-50 text-pink-600' : 'text-gray-500 hover:bg-pink-50 hover:text-pink-500'}
                        `}
                            >
                                <item.icon size={22} strokeWidth={1.5} />
                                <span
                                    className={`font-medium whitespace-nowrap flex-1 transition-all duration-300 delay-100 flex items-center justify-between
                                ${isOpen ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4 absolute pointer-events-none'}
                            `}
                                >
                                    {item.label}
                                    {item.hasSubmenu && (
                                        <ChevronDown size={16} className={`transition-transform duration-300 ${isRoutineOpen ? 'rotate-180' : ''}`} />
                                    )}
                                </span>

                                {!isOpen && (
                                    <div className="absolute left-full ml-4 px-2 py-1 bg-gray-800 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity z-50 whitespace-nowrap pointer-events-none">
                                        {item.label}
                                    </div>
                                )}
                            </a>

                            {item.hasSubmenu && isOpen && (
                                <div className={`pl-12 space-y-1 overflow-hidden transition-all duration-300 ${isRoutineOpen ? 'max-h-40 opacity-100 mt-1' : 'max-h-0 opacity-0'}`}>
                                    {item.subItems?.map((sub, sIdx) => (
                                        <a
                                            key={sIdx}
                                            href="#"
                                            onClick={(e) => handleLinkClick(e, 'routine', sub)}
                                            className={`block py-2 text-sm transition-colors ${activeRoutineAge === sub.replace(' Yaş', '') && currentView === 'routine' ? 'text-pink-600 font-bold' : 'text-gray-400 hover:text-pink-500'}`}
                                        >
                                            {sub}
                                        </a>
                                    ))}
                                </div>
                            )}
                        </div>
                    ))}
                </nav>

                <div className="p-4 border-t border-pink-50">
                    <div className={`flex items-center gap-3 transition-opacity duration-300 ${!isOpen && 'justify-center'}`}>
                        <div className="h-10 w-10 rounded-full bg-gradient-to-br from-pink-400 to-purple-500 flex items-center justify-center text-white font-bold shadow-md">
                            C
                        </div>
                        {isOpen && (
                            <div className="overflow-hidden">
                                <p className="text-sm font-bold text-gray-800 truncate">Ceren</p>
                                <p className="text-xs text-pink-500 truncate">Pro Üye</p>
                            </div>
                        )}
                    </div>
                </div>
            </aside>
        </>
    );
};
