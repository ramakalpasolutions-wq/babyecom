// src/hooks/useCart.js
// Custom hook for cart operations with toast feedback

'use client';

import { useCallback } from 'react';
import { useCartContext } from '@/context/CartContext';
import { useStore } from '@/store';

export function useCart() {
  const cart = useCartContext();
  const addToast = useStore((state) => state.addToast);
  const openMiniCart = useStore((state) => state.openMiniCart);

  /**
   * Add to cart with toast notification
   */
  const addToCart = useCallback(
    (product, quantity = 1, variant = {}, options = {}) => {
      const { showMiniCart = true, showToast = true } = options;

      cart.addToCart(product, quantity, variant);

      if (showToast) {
        addToast({
          type: 'success',
          message: `${product.name} added to cart! 🛒`,
          duration: 3000,
          action: {
            label: 'View Cart',
            onClick: () => openMiniCart(),
          },
        });
      }

      if (showMiniCart) {
        openMiniCart();
      }
    },
    [cart, addToast, openMiniCart]
  );

  /**
   * Remove from cart with toast
   */
  const removeFromCart = useCallback(
    (itemId, itemName, variant = {}) => {
      cart.removeFromCart(itemId, variant);

      addToast({
        type: 'info',
        message: `${itemName} removed from cart`,
        duration: 2500,
      });
    },
    [cart, addToast]
  );

  /**
   * Apply coupon with feedback
   */
  const applyCoupon = useCallback(
    (code) => {
      const success = cart.applyCoupon(code);
      if (success) {
        addToast({
          type: 'success',
          message: `Coupon "${code}" applied successfully! 🎉`,
          duration: 4000,
        });
      }
      return success;
    },
    [cart, addToast]
  );

  return {
    ...cart,
    addToCart,
    removeFromCart,
    applyCoupon,
  };
}