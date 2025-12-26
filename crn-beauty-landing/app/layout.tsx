"use client";

import React, { useState, useEffect } from "react";
import { Outfit } from "next/font/google";
import "./globals.css";
import { Sidebar } from "@/components/layout/Sidebar";
import { Header } from "@/components/layout/Header";
import { UIProvider } from "@/context/UIContext";
import { CartProvider } from "@/context/CartContext";
import dynamic from 'next/dynamic';

const AIChatWidget = dynamic(() => import('@/components/ai/AIChatWidget').then(mod => mod.AIChatWidget), {
    ssr: false,
    loading: () => null
});

const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit" });

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);

    // Prevent hydration mismatch for sidebar state if needed, though simple state is fine.
    // Minimizing layout shift by setting default based on screen width could be an enhancement, 
    // but here we just stick to useState(true) for consistency.

    return (
        <html lang="tr" className={outfit.variable}>
            <head>
                <title>CRN Beauty | Geleceğin Güzellik Teknolojisi</title>
            </head>
            <body className="font-sans bg-white text-charcoal-900 min-h-screen flex selection:bg-pink-100 selection:text-pink-900">

                <UIProvider>
                    <CartProvider>
                        <Sidebar isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} />

                        <div
                            className={`flex-1 flex flex-col min-h-screen
                    ${isSidebarOpen ? 'md:pl-64' : 'md:pl-20'}
                `}
                        >
                            <Header />
                            <main className="flex-1 px-6 md:px-10 pb-20 max-w-7xl mx-auto w-full">
                                {children}
                            </main>
                        </div>
                        <AIChatWidget />
                    </CartProvider>
                </UIProvider>

            </body>
        </html>
    );
}
