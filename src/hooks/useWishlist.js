// src/hooks/useWishlist.js
// Custom hook for wishlist operations with feedback

'use client';

import { useCallback } from 'react';
import { useWishlistContext } from '@/context/WishlistContext';
import { useStore } from '@/store';

export function useWishlist() {
  const wishlist = useWishlistContext();
  const addToast = useStore((state) => state.addToast);

  /**
   * Toggle wishlist with toast notification
   */
  const toggleWishlist = useCallback(
    (product) => {
      const wasAdded = wishlist.toggleWishlist(product);

      addToast({
        type: wasAdded ? 'success' : 'info',
        message: wasAdded
          ? `${product.name} added to wishlist! ❤️`
          : `${product.name} removed from wishlist`,
        duration: 2500,
      });

      return wasAdded;
    },
    [wishlist, addToast]
  );

  /**
   * Move to cart with toast
   */
  const moveToCart = useCallback(
    (productId, productName) => {
      wishlist.moveToCart(productId);
      addToast({
        type: 'success',
        message: `${productName} moved to cart! 🛒`,
        duration: 3000,
      });
    },
    [wishlist, addToast]
  );

  return {
    ...wishlist,
    toggleWishlist,
    moveToCart,
  };
}