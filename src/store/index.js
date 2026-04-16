// src/store/index.js
// Central Zustand store combining all slices
// Uses persist middleware for cart and wishlist

import { create } from 'zustand';
import { persist, devtools, subscribeWithSelector } from 'zustand/middleware';
import { createCartSlice } from './cartSlice';
import { createWishlistSlice } from './wishlistSlice';
import { createAuthSlice } from './authSlice';
import { createUISlice } from './uiSlice';

// ─── Combined Store ────────────────────────────────────────
export const useStore = create(
  devtools(
    subscribeWithSelector(
      persist(
        (...args) => ({
          ...createCartSlice(...args),
          ...createWishlistSlice(...args),
          ...createAuthSlice(...args),
          ...createUISlice(...args),
        }),
        {
          name: 'babybliss-store',
          // Only persist cart, wishlist, and auth (not UI state)
          partialize: (state) => ({
            cart: state.cart,
            cartItems: state.cartItems,
            wishlistItems: state.wishlistItems,
            user: state.user,
            token: state.token,
            isAuthenticated: state.isAuthenticated,
          }),
          // Migration for store version changes
          version: 1,
          migrate: (persistedState, version) => {
            if (version === 0) {
              return {
                ...persistedState,
                cart: persistedState.cart || { items: [], coupon: null },
              };
            }
            return persistedState;
          },
        }
      )
    ),
    { name: 'BabyBliss Store' }
  )
);

// ─── Individual Slice Selectors ────────────────────────────
// Cart selectors
export const useCartStore = () => useStore((state) => ({
  items: state.cartItems,
  coupon: state.coupon,
  addItem: state.addToCart,
  removeItem: state.removeFromCart,
  updateQuantity: state.updateCartQuantity,
  clearCart: state.clearCart,
  applyCoupon: state.applyCoupon,
  removeCoupon: state.removeCoupon,
  itemCount: state.getCartItemCount(),
  subtotal: state.getCartSubtotal(),
  discount: state.getCartDiscount(),
  total: state.getCartTotal(),
}));

// Wishlist selectors
export const useWishlistStore = () => useStore((state) => ({
  items: state.wishlistItems,
  addItem: state.addToWishlist,
  removeItem: state.removeFromWishlist,
  toggleItem: state.toggleWishlist,
  isInWishlist: state.isInWishlist,
  clearWishlist: state.clearWishlist,
  count: state.wishlistItems?.length || 0,
}));

// Auth selectors
export const useAuthStore = () => useStore((state) => ({
  user: state.user,
  token: state.token,
  isAuthenticated: state.isAuthenticated,
  isLoading: state.authLoading,
  login: state.login,
  logout: state.logout,
  updateUser: state.updateUser,
  setLoading: state.setAuthLoading,
}));

// UI selectors
export const useUIStore = () => useStore((state) => ({
  miniCartOpen: state.miniCartOpen,
  mobileMenuOpen: state.mobileMenuOpen,
  searchOpen: state.searchOpen,
  quickViewProduct: state.quickViewProduct,
  toasts: state.toasts,
  openMiniCart: state.openMiniCart,
  closeMiniCart: state.closeMiniCart,
  toggleMobileMenu: state.toggleMobileMenu,
  openSearch: state.openSearch,
  closeSearch: state.closeSearch,
  setQuickViewProduct: state.setQuickViewProduct,
  addToast: state.addToast,
  removeToast: state.removeToast,
}));