"use client";

import React, { memo } from 'react';
import dynamic from 'next/dynamic';
import { Hero } from "@/components/home/Hero";
import { Features } from "@/components/home/Features";
import { Articles } from "@/components/home/Articles"; // Keep these statically imported if small
import { ContactModal } from '@/components/ui/ContactModal';
import { useUI } from "@/context/UIContext";

// Dynamic Imports for Heavy Components to Fix Freezing at Load
const ProductCatalog = dynamic(() => import('@/components/home/ProductCatalog').then(mod => mod.ProductCatalog), {
    loading: () => <div className="h-96 w-full flex items-center justify-center">Loading...</div>,
    ssr: false
});

const Community = dynamic(() => import('@/components/home/Community').then(mod => mod.Community), {
    ssr: true
});

const Pricing = dynamic(() => import('@/components/home/Pricing').then(mod => mod.Pricing));
const SocialProof = dynamic(() => import('@/components/home/SocialProof').then(mod => mod.SocialProof));
const Footer = dynamic(() => import('@/components/layout/Footer').then(mod => mod.Footer));
const Dashboard = dynamic(() => import('@/components/dashboard/Dashboard').then(mod => mod.Dashboard));

// Memoized Components
const MemoizedHero = memo(Hero);
const MemoizedFeatures = memo(Features);
const MemoizedArticles = memo(Articles);

export default function Home() {
    const { isContactModalOpen, closeContactModal, showProducts, currentView } = useUI();

    // If Dashboard view is active
    if (currentView !== 'home') {
        return (
            <div className="animate-in fade-in duration-300">
                <Dashboard />
                <ContactModal isOpen={isContactModalOpen} onClose={closeContactModal} />
            </div>
        );
    }

    return (
        <div className="space-y-16">
            <div id="hero"><MemoizedHero /></div>
            <div id="features"><MemoizedFeatures /></div>

            {/* Conditional Rendering for Catalog */}
            <div id="products-catalog" className={showProducts ? 'block animate-in slide-in-from-bottom duration-700' : 'hidden'}>
                {showProducts && <ProductCatalog />}
            </div>

            <div id="articles"><MemoizedArticles /></div>
            <div id="pricing"><Pricing /></div>
            <Community />
            <SocialProof />
            <div id="contact"><Footer /></div>

            <ContactModal isOpen={isContactModalOpen} onClose={closeContactModal} />
        </div>
    );
}
