// src/store/authSlice.js
// Authentication state management

export const createAuthSlice = (set, get) => ({
  // ─── State ──────────────────────────────────────────────
  user: null,
  token: null,
  isAuthenticated: false,
  authLoading: false,
  authError: null,

  // ─── Actions ────────────────────────────────────────────

  /**
   * Set authenticated user
   */
  login: (userData, token) => {
    set({
      user: userData,
      token,
      isAuthenticated: true,
      authLoading: false,
      authError: null,
    });

    // Store token in cookie for server-side auth
    if (typeof document !== 'undefined') {
      document.cookie = `authToken=${token}; path=/; max-age=${60 * 60 * 24 * 7}; SameSite=Strict`;
    }
  },

  /**
   * Logout user and clear all user data
   */
  logout: () => {
    set({
      user: null,
      token: null,
      isAuthenticated: false,
      authLoading: false,
      authError: null,
    });

    // Clear cart and wishlist on logout
    set({ cartItems: [], wishlistItems: [], coupon: null });

    // Clear auth cookie
    if (typeof document !== 'undefined') {
      document.cookie = 'authToken=; path=/; max-age=0';
    }
  },

  /**
   * Update user profile data
   */
  updateUser: (userData) => {
    set((state) => ({
      user: { ...state.user, ...userData },
    }));
  },

  /**
   * Set auth loading state
   */
  setAuthLoading: (loading) => set({ authLoading: loading }),

  /**
   * Set auth error
   */
  setAuthError: (error) => set({ authError: error }),

  /**
   * Clear auth error
   */
  clearAuthError: () => set({ authError: null }),

  /**
   * Update user addresses
   */
  addAddress: (address) => {
    set((state) => ({
      user: {
        ...state.user,
        addresses: [
          ...(state.user?.addresses || []),
          { ...address, id: Date.now().toString(), createdAt: new Date().toISOString() },
        ],
      },
    }));
  },

  /**
   * Remove user address
   */
  removeAddress: (addressId) => {
    set((state) => ({
      user: {
        ...state.user,
        addresses: state.user?.addresses?.filter((addr) => addr.id !== addressId) || [],
      },
    }));
  },

  /**
   * Set default address
   */
  setDefaultAddress: (addressId) => {
    set((state) => ({
      user: {
        ...state.user,
        addresses: state.user?.addresses?.map((addr) => ({
          ...addr,
          isDefault: addr.id === addressId,
        })) || [],
      },
    }));
  },
});