"use client";

import React, { createContext, useContext, useState, ReactNode } from 'react';

// Define possible views
export type ViewType = 'home' | 'history' | 'favorites' | 'routine' | 'settings';

interface UIContextType {
    isContactModalOpen: boolean;
    openContactModal: () => void;
    closeContactModal: () => void;
    showProducts: boolean;
    toggleProducts: () => void;
    scrollToSection: (id: string) => void;
    // Dashboard State
    currentView: ViewType;
    setCurrentView: (view: ViewType) => void;
    activeRoutineAge: string;
    setActiveRoutineAge: (age: string) => void;
    // Auth State
    isAuthModalOpen: boolean;
    openAuthModal: () => void;
    closeAuthModal: () => void;
    user: { name: string } | null;
    login: (name: string) => void;
    logout: () => void;
}

const UIContext = createContext<UIContextType | undefined>(undefined);

export const UIProvider = ({ children }: { children: ReactNode }) => {
    const [isContactModalOpen, setIsContactModalOpen] = useState(false);
    const [showProducts, setShowProducts] = useState(false);

    // Dashboard State
    const [currentView, setCurrentView] = useState<ViewType>('home');
    const [activeRoutineAge, setActiveRoutineAge] = useState<string>('18-25');

    // Auth State
    const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
    const [user, setUser] = useState<{ name: string } | null>(null);

    const openContactModal = () => setIsContactModalOpen(true);
    const closeContactModal = () => setIsContactModalOpen(false);

    const openAuthModal = () => setIsAuthModalOpen(true);
    const closeAuthModal = () => setIsAuthModalOpen(false);

    const login = (name: string) => {
        setUser({ name });
        setIsAuthModalOpen(false);
    };

    const logout = () => {
        setUser(null);
    };

    const toggleProducts = () => {
        setShowProducts(true);
        setCurrentView('home');
        // Use requestAnimationFrame for smoother scroll handling
        requestAnimationFrame(() => {
            const el = document.getElementById('products-catalog');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
        });
    };

    const scrollToSection = (id: string) => {
        setCurrentView('home');
        requestAnimationFrame(() => {
            const el = document.getElementById(id);
            if (el) el.scrollIntoView({ behavior: 'smooth' });
        });
    };

    return (
        <UIContext.Provider value={{
            isContactModalOpen,
            openContactModal,
            closeContactModal,
            showProducts,
            toggleProducts,
            scrollToSection,
            currentView,
            setCurrentView,
            activeRoutineAge,
            setActiveRoutineAge,
            isAuthModalOpen,
            openAuthModal,
            closeAuthModal,
            user,
            login,
            logout
        }}>
            {children}
        </UIContext.Provider>
    );
};

export const useUI = () => {
    const context = useContext(UIContext);
    if (context === undefined) {
        throw new Error('useUI must be used within a UIProvider');
    }
    return context;
};
