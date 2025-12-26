"use client";

import { useState } from 'react';
import { useCart, Product } from '@/context/CartContext';
import { getSmartRecommendation } from '@/lib/gemini';

export function useSmartCart() {
    const { addToCart: originalAddToCart } = useCart();
    const [isSmartModalOpen, setIsSmartModalOpen] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [recommendation, setRecommendation] = useState<{ name: string; reason: string } | null>(null);

    const smartAddToCart = async (product: Product) => {
        // 1. Add item to cart immediately
        originalAddToCart(product);

        // 2. Open modal and start loading
        setIsSmartModalOpen(true);
        setIsLoading(true);
        setRecommendation(null);

        // 3. Call Gemini
        const resultText = await getSmartRecommendation(product.name);
        setIsLoading(false);

        if (resultText) {
            // Simple parsing assuming the AI follows format roughly, 
            // otherwise we fall back to raw text in one field
            // Expected: "Öneri: X \n Neden: Y"
            const lines = resultText.split('\n');
            const nameLine = lines.find(l => l.includes('Öneri:')) || "";
            const reasonLine = lines.find(l => l.includes('Neden:')) || lines.find(l => !l.includes('Öneri:')) || "";

            setRecommendation({
                name: nameLine.replace('Öneri:', '').trim() || "Sürpriz Ürün",
                reason: reasonLine.replace('Neden:', '').trim() || resultText
            });
        }
    };

    const closeSmartModal = () => setIsSmartModalOpen(false);

    return {
        smartAddToCart,
        isSmartModalOpen,
        closeSmartModal,
        recommendation,
        isLoading
    };
}
