'use client';

/**
 * ToastProvider - Global toast notification system
 * Features: stacked toasts, multiple positions, auto-dismiss, context API
 */

import { createContext, useContext, useState, useCallback, useRef } from 'react';
import { AnimatePresence } from 'framer-motion';
import Toast from './Toast';

const ToastContext = createContext(null);

/** Maximum number of toasts visible at once */
const MAX_TOASTS = 5;

/**
 * Generate unique ID for each toast
 */
let toastIdCounter = 0;
function generateId() {
  return `toast-${++toastIdCounter}-${Date.now()}`;
}

export function ToastProvider({ children, defaultPosition = 'top-right' }) {
  const [toasts, setToasts] = useState([]);
  const toastsRef = useRef(toasts);
  toastsRef.current = toasts;

  /**
   * Remove a toast by ID
   */
  const removeToast = useCallback((id) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  }, []);

  /**
   * Add a new toast notification
   * @param {Object} options - Toast options
   * @param {string} options.message - Toast message (required)
   * @param {string} [options.title] - Toast title
   * @param {'success'|'error'|'warning'|'info'} [options.type='info'] - Toast type
   * @param {number} [options.duration=5000] - Auto-dismiss duration in ms (0 for persistent)
   * @param {string} [options.position] - Override default position
   * @param {Object} [options.action] - Action button { label, onClick }
   * @returns {string} Toast ID
   */
  const addToast = useCallback((options) => {
    const id = generateId();
    const toast = {
      id,
      message: typeof options === 'string' ? options : options.message,
      title: options.title,
      type: options.type || 'info',
      duration: options.duration !== undefined ? options.duration : 5000,
      position: options.position || defaultPosition,
      action: options.action,
      showProgress: options.showProgress !== undefined ? options.showProgress : true,
    };

    setToasts(prev => {
      const next = [...prev, toast];
      // Remove oldest if exceeding max
      if (next.length > MAX_TOASTS) {
        return next.slice(next.length - MAX_TOASTS);
      }
      return next;
    });

    return id;
  }, [defaultPosition]);

  /**
   * Convenience methods
   */
  const toast = useCallback((message, options = {}) => {
    return addToast({ message, ...options });
  }, [addToast]);

  toast.success = (message, options = {}) => addToast({ message, type: 'success', ...options });
  toast.error = (message, options = {}) => addToast({ message, type: 'error', ...options });
  toast.warning = (message, options = {}) => addToast({ message, type: 'warning', ...options });
  toast.info = (message, options = {}) => addToast({ message, type: 'info', ...options });

  /**
   * Clear all toasts
   */
  const clearAll = useCallback(() => {
    setToasts([]);
  }, []);

  // Group toasts by position
  const groupedToasts = toasts.reduce((acc, t) => {
    const pos = t.position || defaultPosition;
    if (!acc[pos]) acc[pos] = [];
    acc[pos].push(t);
    return acc;
  }, {});

  // Container styles for each position
  const getContainerStyle = (position) => {
    const base = {
      position: 'fixed',
      zIndex: 99999,
      display: 'flex',
      flexDirection: 'column',
      gap: '0.75rem',
      pointerEvents: 'none',
      padding: '1rem',
      maxHeight: '100vh',
      overflow: 'hidden',
    };

    const positions = {
      'top-right': { top: 0, right: 0, alignItems: 'flex-end' },
      'top-left': { top: 0, left: 0, alignItems: 'flex-start' },
      'top-center': { top: 0, left: '50%', transform: 'translateX(-50%)', alignItems: 'center' },
      'bottom-right': { bottom: 0, right: 0, alignItems: 'flex-end', flexDirection: 'column-reverse' },
      'bottom-left': { bottom: 0, left: 0, alignItems: 'flex-start', flexDirection: 'column-reverse' },
      'bottom-center': { bottom: 0, left: '50%', transform: 'translateX(-50%)', alignItems: 'center', flexDirection: 'column-reverse' },
    };

    return { ...base, ...positions[position] };
  };

  return (
    <ToastContext.Provider value={{ toast, addToast, removeToast, clearAll }}>
      {children}

      {/* Render toast containers for each position */}
      {Object.entries(groupedToasts).map(([position, posToasts]) => (
        <div
          key={position}
          style={getContainerStyle(position)}
        >
          <AnimatePresence mode="popLayout">
            {posToasts.map((t) => (
              <div key={t.id} style={{ pointerEvents: 'auto' }}>
                <Toast
                  id={t.id}
                  message={t.message}
                  title={t.title}
                  type={t.type}
                  duration={t.duration}
                  position={t.position}
                  onClose={removeToast}
                  action={t.action}
                  showProgress={t.showProgress}
                />
              </div>
            ))}
          </AnimatePresence>
        </div>
      ))}
    </ToastContext.Provider>
  );
}

/**
 * Hook to use toast notifications
 * @returns {{ toast, addToast, removeToast, clearAll }}
 */
export function useToast() {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return context;
}

export default ToastProvider;