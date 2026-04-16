// src/store/wishlistSlice.js
// Wishlist state management

export const createWishlistSlice = (set, get) => ({
  // ─── State ──────────────────────────────────────────────
  wishlistItems: [],

  // ─── Actions ────────────────────────────────────────────

  /**
   * Add product to wishlist
   */
  addToWishlist: (product) => {
    set((state) => {
      const exists = state.wishlistItems.some(
        (item) => item.id === (product.id || product._id)
      );

      if (exists) return state;

      return {
        wishlistItems: [
          ...state.wishlistItems,
          {
            id: product.id || product._id,
            name: product.name,
            price: product.price,
            originalPrice: product.originalPrice,
            image: product.images?.[0] || product.image,
            brand: product.brand,
            slug: product.slug,
            rating: product.rating,
            inStock: product.inStock !== false,
            addedAt: new Date().toISOString(),
          },
        ],
      };
    });
  },

  /**
   * Remove product from wishlist
   */
  removeFromWishlist: (productId) => {
    set((state) => ({
      wishlistItems: state.wishlistItems.filter((item) => item.id !== productId),
    }));
  },

  /**
   * Toggle product in wishlist (add if not present, remove if present)
   */
  toggleWishlist: (product) => {
    const productId = product.id || product._id;
    const isInWishlist = get().isInWishlist(productId);

    if (isInWishlist) {
      get().removeFromWishlist(productId);
      return false; // removed
    } else {
      get().addToWishlist(product);
      return true; // added
    }
  },

  /**
   * Check if product is in wishlist
   */
  isInWishlist: (productId) => {
    return get().wishlistItems.some((item) => item.id === productId);
  },

  /**
   * Move item from wishlist to cart
   */
  moveToCart: (productId) => {
    const item = get().wishlistItems.find((item) => item.id === productId);
    if (item) {
      get().addToCart(item);
      get().removeFromWishlist(productId);
    }
  },

  /**
   * Move all wishlist items to cart
   */
  moveAllToCart: () => {
    const items = get().wishlistItems;
    items.forEach((item) => {
      get().addToCart(item);
    });
    set({ wishlistItems: [] });
  },

  /**
   * Clear entire wishlist
   */
  clearWishlist: () => set({ wishlistItems: [] }),
});