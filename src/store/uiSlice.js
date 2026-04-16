// src/store/uiSlice.js
// UI state management (modals, drawers, toasts, etc.)

let toastIdCounter = 0;

export const createUISlice = (set, get) => ({
  // ─── State ──────────────────────────────────────────────
  miniCartOpen: false,
  mobileMenuOpen: false,
  searchOpen: false,
  quickViewProduct: null,
  toasts: [],
  pageLoading: false,
  scrollLocked: false,

  // ─── Mini Cart ───────────────────────────────────────────
  openMiniCart: () => set({ miniCartOpen: true, scrollLocked: true }),
  closeMiniCart: () => set({ miniCartOpen: false, scrollLocked: false }),
  toggleMiniCart: () =>
    set((state) => ({
      miniCartOpen: !state.miniCartOpen,
      scrollLocked: !state.miniCartOpen,
    })),

  // ─── Mobile Menu ─────────────────────────────────────────
  openMobileMenu: () => set({ mobileMenuOpen: true, scrollLocked: true }),
  closeMobileMenu: () => set({ mobileMenuOpen: false, scrollLocked: false }),
  toggleMobileMenu: () =>
    set((state) => ({
      mobileMenuOpen: !state.mobileMenuOpen,
      scrollLocked: !state.mobileMenuOpen,
    })),

  // ─── Search ──────────────────────────────────────────────
  openSearch: () => set({ searchOpen: true }),
  closeSearch: () => set({ searchOpen: false }),
  toggleSearch: () => set((state) => ({ searchOpen: !state.searchOpen })),

  // ─── Quick View ──────────────────────────────────────────
  setQuickViewProduct: (product) => set({ quickViewProduct: product }),
  closeQuickView: () => set({ quickViewProduct: null }),

  // ─── Page Loading ────────────────────────────────────────
  setPageLoading: (loading) => set({ pageLoading: loading }),

  // ─── Toast Notifications ─────────────────────────────────
  /**
   * Add a toast notification
   * @param {Object} toast - { message, type: 'success'|'error'|'warning'|'info', duration }
   */
  addToast: ({ message, type = 'info', duration = 4000, action }) => {
    const id = ++toastIdCounter;
    const newToast = {
      id,
      message,
      type,
      duration,
      action,
      createdAt: Date.now(),
    };

    set((state) => ({
      toasts: [...state.toasts, newToast],
    }));

    // Auto remove after duration
    if (duration > 0) {
      setTimeout(() => {
        get().removeToast(id);
      }, duration);
    }

    return id;
  },

  /**
   * Remove a specific toast by ID
   */
  removeToast: (id) => {
    set((state) => ({
      toasts: state.toasts.filter((toast) => toast.id !== id),
    }));
  },

  /**
   * Clear all toasts
   */
  clearToasts: () => set({ toasts: [] }),

  // ─── Convenience Toast Methods ────────────────────────────
  showSuccessToast: (message, options = {}) => {
    return get().addToast({ message, type: 'success', ...options });
  },

  showErrorToast: (message, options = {}) => {
    return get().addToast({ message, type: 'error', duration: 5000, ...options });
  },

  showWarningToast: (message, options = {}) => {
    return get().addToast({ message, type: 'warning', ...options });
  },

  showInfoToast: (message, options = {}) => {
    return get().addToast({ message, type: 'info', ...options });
  },
});