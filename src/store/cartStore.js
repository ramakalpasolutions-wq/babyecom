// src/store/cartStore.js
'use client';

/**
 * Cart Store (Zustand)
 * Global cart state management
 */

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useCartStore = create(
  persist(
    (set, get) => ({
      items: [],
      itemCount: 0,
      total: 0,

      addItem: (product, quantity = 1, options = {}) => {
        const items = get().items;
        const existingIdx = items.findIndex(
          (item) => item.id === product.id && JSON.stringify(item.options) === JSON.stringify(options)
        );

        let newItems;
        if (existingIdx >= 0) {
          newItems = items.map((item, idx) =>
            idx === existingIdx ? { ...item, quantity: item.quantity + quantity } : item
          );
        } else {
          newItems = [...items, { ...product, quantity, options, cartId: `${product.id}-${Date.now()}` }];
        }

        const count = newItems.reduce((sum, i) => sum + i.quantity, 0);
        const total = newItems.reduce((sum, i) => sum + i.price * i.quantity, 0);
        set({ items: newItems, itemCount: count, total });
      },

      removeItem: (cartId) => {
        const newItems = get().items.filter((i) => i.cartId !== cartId);
        const count = newItems.reduce((sum, i) => sum + i.quantity, 0);
        const total = newItems.reduce((sum, i) => sum + i.price * i.quantity, 0);
        set({ items: newItems, itemCount: count, total });
      },

      updateQuantity: (cartId, quantity) => {
        if (quantity <= 0) { get().removeItem(cartId); return; }
        const newItems = get().items.map((i) => i.cartId === cartId ? { ...i, quantity } : i);
        const count = newItems.reduce((sum, i) => sum + i.quantity, 0);
        const total = newItems.reduce((sum, i) => sum + i.price * i.quantity, 0);
        set({ items: newItems, itemCount: count, total });
      },

      clearCart: () => set({ items: [], itemCount: 0, total: 0 }),
    }),
    { name: 'babybliss-cart', version: 1 }
  )
);