"use client";

import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';

export interface Product {
    name: string;
    desc?: string;
    price?: number; // Added price for cart logic
    image?: string;
}

interface CartItem extends Product {
    cartId: string; // Unique ID for cart item
}

interface CartContextType {
    cartItems: CartItem[];
    addToCart: (product: Product) => void;
    removeFromCart: (cartId: string) => void;
    cartTotal: number;
    clearCart: () => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider = ({ children }: { children: ReactNode }) => {
    const [cartItems, setCartItems] = useState<CartItem[]>([]);

    // Load cart from local storage on mount
    useEffect(() => {
        const savedCart = localStorage.getItem('crn-cart');
        if (savedCart) {
            try {
                setCartItems(JSON.parse(savedCart));
            } catch (e) {
                console.error("Failed to parse cart", e);
            }
        }
    }, []);

    // Save cart to local storage on change
    useEffect(() => {
        if (cartItems.length > 0) {
            localStorage.setItem('crn-cart', JSON.stringify(cartItems));
        }
    }, [cartItems]);

    const addToCart = (product: Product) => {
        const newItem: CartItem = {
            ...product,
            cartId: Math.random().toString(36).substr(2, 9),
            price: product.price || 250 // Default price if not set
        };
        setCartItems(prev => [...prev, newItem]);
    };

    const removeFromCart = (cartId: string) => {
        setCartItems(prev => prev.filter(item => item.cartId !== cartId));
    };

    const clearCart = () => setCartItems([]);

    const cartTotal = cartItems.reduce((acc, item) => acc + (item.price || 0), 0);

    return (
        <CartContext.Provider value={{ cartItems, addToCart, removeFromCart, cartTotal, clearCart }}>
            {children}
        </CartContext.Provider>
    );
};

export const useCart = () => {
    const context = useContext(CartContext);
    if (context === undefined) {
        throw new Error('useCart must be used within a CartProvider');
    }
    return context;
};
