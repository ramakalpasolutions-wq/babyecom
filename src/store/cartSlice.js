// src/store/cartSlice.js
// Cart state management with Zustand
// Handles add, remove, update, coupon logic

// Valid coupons (in production these would come from API)
const VALID_COUPONS = {
  BABY10: { discount: 10, type: 'percentage', description: '10% off your order' },
  BLISS20: { discount: 20, type: 'percentage', description: '20% off your order' },
  FIRST50: { discount: 50, type: 'fixed', description: '₹50 off your first order' },
  SAVE100: { discount: 100, type: 'fixed', description: '₹100 off on orders above ₹500' },
  NEWMOM: { discount: 15, type: 'percentage', description: '15% off for new parents' },
};

const FREE_SHIPPING_THRESHOLD = 499;
const SHIPPING_COST = 49;

export const createCartSlice = (set, get) => ({
  // ─── State ──────────────────────────────────────────────
  cartItems: [],
  coupon: null,
  couponError: null,

  // ─── Actions ────────────────────────────────────────────

  /**
   * Add item to cart or increase quantity if already exists
   * @param {Object} product - Product object with id, name, price, image, etc.
   * @param {number} quantity - Quantity to add (default: 1)
   * @param {Object} variant - Selected variant (size, color, etc.)
   */
  addToCart: (product, quantity = 1, variant = {}) => {
    set((state) => {
      const existingIndex = state.cartItems.findIndex(
        (item) =>
          item.id === product.id &&
          item.selectedSize === variant.size &&
          item.selectedColor === variant.color
      );

      if (existingIndex !== -1) {
        // Update quantity of existing item
        const updatedItems = [...state.cartItems];
        const newQuantity = updatedItems[existingIndex].quantity + quantity;

        // Respect stock limits
        const maxStock = product.stock || 99;
        updatedItems[existingIndex] = {
          ...updatedItems[existingIndex],
          quantity: Math.min(newQuantity, maxStock),
        };

        return { cartItems: updatedItems };
      }

      // Add new item
      const newItem = {
        id: product.id || product._id,
        name: product.name,
        price: product.price,
        originalPrice: product.originalPrice,
        image: product.images?.[0] || product.image,
        brand: product.brand,
        category: product.category,
        slug: product.slug,
        quantity,
        stock: product.stock || 99,
        selectedSize: variant.size || null,
        selectedColor: variant.color || null,
        addedAt: new Date().toISOString(),
      };

      return { cartItems: [...state.cartItems, newItem] };
    });
  },

  /**
   * Remove item from cart
   * @param {string} itemId - Product ID
   * @param {Object} variant - Variant (size, color) to identify specific cart item
   */
  removeFromCart: (itemId, variant = {}) => {
    set((state) => ({
      cartItems: state.cartItems.filter(
        (item) =>
          !(
            item.id === itemId &&
            item.selectedSize === (variant.size || null) &&
            item.selectedColor === (variant.color || null)
          )
      ),
    }));
  },

  /**
   * Update quantity of a cart item
   * @param {string} itemId - Product ID
   * @param {number} quantity - New quantity
   * @param {Object} variant - Variant identifier
   */
  updateCartQuantity: (itemId, quantity, variant = {}) => {
    if (quantity <= 0) {
      get().removeFromCart(itemId, variant);
      return;
    }

    set((state) => ({
      cartItems: state.cartItems.map((item) => {
        if (
          item.id === itemId &&
          item.selectedSize === (variant.size || null) &&
          item.selectedColor === (variant.color || null)
        ) {
          return {
            ...item,
            quantity: Math.min(quantity, item.stock || 99),
          };
        }
        return item;
      }),
    }));
  },

  /**
   * Clear all items from cart
   */
  clearCart: () => set({ cartItems: [], coupon: null, couponError: null }),

  /**
   * Apply coupon code
   * @param {string} code - Coupon code
   * @returns {boolean} - Whether coupon was valid
   */
  applyCoupon: (code) => {
    const upperCode = code.toUpperCase().trim();
    const couponData = VALID_COUPONS[upperCode];

    if (!couponData) {
      set({ couponError: 'Invalid coupon code. Please try again.' });
      return false;
    }

    // Check minimum order for fixed discount
    const subtotal = get().getCartSubtotal();
    if (upperCode === 'SAVE100' && subtotal < 500) {
      set({ couponError: 'This coupon requires a minimum order of ₹500.' });
      return false;
    }

    set({
      coupon: { code: upperCode, ...couponData },
      couponError: null,
    });
    return true;
  },

  /**
   * Remove applied coupon
   */
  removeCoupon: () => set({ coupon: null, couponError: null }),

  // ─── Computed Values ─────────────────────────────────────

  /**
   * Get total number of items in cart
   */
  getCartItemCount: () => {
    const { cartItems } = get();
    return cartItems.reduce((total, item) => total + item.quantity, 0);
  },

  /**
   * Get cart subtotal (before discount and shipping)
   */
  getCartSubtotal: () => {
    const { cartItems } = get();
    return cartItems.reduce((total, item) => total + item.price * item.quantity, 0);
  },

  /**
   * Get discount amount from coupon
   */
  getCartDiscount: () => {
    const { coupon } = get();
    if (!coupon) return 0;

    const subtotal = get().getCartSubtotal();

    if (coupon.type === 'percentage') {
      return Math.round((subtotal * coupon.discount) / 100);
    }
    return Math.min(coupon.discount, subtotal);
  },

  /**
   * Get shipping cost
   */
  getShippingCost: () => {
    const subtotal = get().getCartSubtotal();
    const discount = get().getCartDiscount();
    const afterDiscount = subtotal - discount;
    return afterDiscount >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_COST;
  },

  /**
   * Get final cart total
   */
  getCartTotal: () => {
    const subtotal = get().getCartSubtotal();
    const discount = get().getCartDiscount();
    const shipping = get().getShippingCost();
    return subtotal - discount + shipping;
  },

  /**
   * Check if a specific product is in cart
   */
  isInCart: (productId) => {
    return get().cartItems.some((item) => item.id === productId);
  },

  /**
   * Get cart item by product id
   */
  getCartItem: (productId) => {
    return get().cartItems.find((item) => item.id === productId);
  },
});

export { FREE_SHIPPING_THRESHOLD, SHIPPING_COST };