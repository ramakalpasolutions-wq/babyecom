// src/context/CartContext.js
// Cart context wrapping Zustand for React tree consumption
// Provides cart operations and computed values

'use client';

import { createContext, useContext, useEffect, useCallback } from 'react';
import { useStore } from '@/store';
import { FREE_SHIPPING_THRESHOLD, SHIPPING_COST } from '@/store/cartSlice';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const cartItems = useStore((state) => state.cartItems);
  const coupon = useStore((state) => state.coupon);
  const couponError = useStore((state) => state.couponError);

  const addToCart = useStore((state) => state.addToCart);
  const removeFromCart = useStore((state) => state.removeFromCart);
  const updateCartQuantity = useStore((state) => state.updateCartQuantity);
  const clearCart = useStore((state) => state.clearCart);
  const applyCoupon = useStore((state) => state.applyCoupon);
  const removeCoupon = useStore((state) => state.removeCoupon);
  const getCartItemCount = useStore((state) => state.getCartItemCount);
  const getCartSubtotal = useStore((state) => state.getCartSubtotal);
  const getCartDiscount = useStore((state) => state.getCartDiscount);
  const getShippingCost = useStore((state) => state.getShippingCost);
  const getCartTotal = useStore((state) => state.getCartTotal);
  const isInCart = useStore((state) => state.isInCart);

  // Computed values
  const itemCount = getCartItemCount();
  const subtotal = getCartSubtotal();
  const discount = getCartDiscount();
  const shipping = getShippingCost();
  const total = getCartTotal();
  const amountToFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - (subtotal - discount));
  const isFreeShipping = amountToFreeShipping === 0;

  // Memoized action with toast notification
  const addToCartWithFeedback = useCallback(
    (product, quantity = 1, variant = {}) => {
      addToCart(product, quantity, variant);
      return true;
    },
    [addToCart]
  );

  const value = {
    // State
    items: cartItems,
    coupon,
    couponError,

    // Computed
    itemCount,
    subtotal,
    discount,
    shipping,
    total,
    amountToFreeShipping,
    isFreeShipping,
    isEmpty: cartItems.length === 0,
    freeShippingThreshold: FREE_SHIPPING_THRESHOLD,
    shippingCost: SHIPPING_COST,

    // Actions
    addToCart: addToCartWithFeedback,
    removeFromCart,
    updateQuantity: updateCartQuantity,
    clearCart,
    applyCoupon,
    removeCoupon,
    isInCart,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCartContext() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCartContext must be used within CartProvider');
  }
  return context;
}