import React, { createContext, useState, useContext, useEffect } from 'react';
import { useToast } from './ToastContext';

const WishlistContext = createContext();

export const useWishlist = () => useContext(WishlistContext);

export const WishlistProvider = ({ children }) => {
    const [wishlistItems, setWishlistItems] = useState([]);
    const { addToast } = useToast();

    // Load from local storage on mount
    useEffect(() => {
        const saved = localStorage.getItem('wishlist');
        if (saved) {
            setWishlistItems(JSON.parse(saved));
        }
    }, []);

    // Save to local storage whenever items change
    useEffect(() => {
        localStorage.setItem('wishlist', JSON.stringify(wishlistItems));
    }, [wishlistItems]);

    const addToWishlist = (product) => {
        if (isInWishlist(product.id)) {
            removeFromWishlist(product.id);
            return;
        }
        setWishlistItems(prev => [...prev, product]);
        addToast('Added to wishlist', 'success');
    };

    const removeFromWishlist = (id) => {
        setWishlistItems(prev => prev.filter(item => item.id !== id));
        addToast('Removed from wishlist', 'info');
    };

    const isInWishlist = (id) => {
        return wishlistItems.some(item => item.id === id);
    };

    return (
        <WishlistContext.Provider value={{ wishlistItems, addToWishlist, removeFromWishlist, isInWishlist }}>
            {children}
        </WishlistContext.Provider>
    );
};
