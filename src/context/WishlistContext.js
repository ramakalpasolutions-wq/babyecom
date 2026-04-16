// src/context/WishlistContext.js
// Wishlist context

'use client';

import { createContext, useContext, useCallback } from 'react';
import { useStore } from '@/store';

const WishlistContext = createContext(null);

export function WishlistProvider({ children }) {
  const wishlistItems = useStore((state) => state.wishlistItems);
  const addToWishlist = useStore((state) => state.addToWishlist);
  const removeFromWishlist = useStore((state) => state.removeFromWishlist);
  const toggleWishlist = useStore((state) => state.toggleWishlist);
  const isInWishlist = useStore((state) => state.isInWishlist);
  const clearWishlist = useStore((state) => state.clearWishlist);
  const moveToCart = useStore((state) => state.moveToCart);
  const moveAllToCart = useStore((state) => state.moveAllToCart);

  const toggle = useCallback(
    (product) => {
      return toggleWishlist(product);
    },
    [toggleWishlist]
  );

  const value = {
    items: wishlistItems,
    count: wishlistItems?.length || 0,
    isEmpty: !wishlistItems || wishlistItems.length === 0,

    addToWishlist,
    removeFromWishlist,
    toggleWishlist: toggle,
    isInWishlist,
    clearWishlist,
    moveToCart,
    moveAllToCart,
  };

  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>;
}

export function useWishlistContext() {
  const context = useContext(WishlistContext);
  if (!context) {
    throw new Error('useWishlistContext must be used within WishlistProvider');
  }
  return context;
}