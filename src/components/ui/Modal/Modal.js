'use client';

/**
 * Modal Component - Animated overlay modal
 * Features: backdrop blur, entrance animations, trap focus, escape close
 */

import { useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { createPortal } from 'react-dom';
import styles from './Modal.module.css';
import { cn } from '@/lib/utils';
import useLockBodyScroll from '@/hooks/useLockBodyScroll';

const overlayVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
  exit: { opacity: 0 }
};

const modalVariants = {
  center: {
    hidden: { opacity: 0, scale: 0.9, y: 20 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: { type: 'spring', damping: 25, stiffness: 300 }
    },
    exit: { opacity: 0, scale: 0.95, y: 10, transition: { duration: 0.2 } }
  },
  bottom: {
    hidden: { opacity: 0, y: '100%' },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: 'spring', damping: 30, stiffness: 300 }
    },
    exit: { opacity: 0, y: '100%', transition: { duration: 0.25 } }
  },
  right: {
    hidden: { opacity: 0, x: '100%' },
    visible: {
      opacity: 1,
      x: 0,
      transition: { type: 'spring', damping: 30, stiffness: 300 }
    },
    exit: { opacity: 0, x: '100%', transition: { duration: 0.25 } }
  }
};

export default function Modal({
  isOpen,
  onClose,
  children,
  title,
  size = 'md', // sm, md, lg, xl, full
  position = 'center', // center, bottom, right
  showCloseButton = true,
  closeOnOverlay = true,
  closeOnEscape = true,
  className,
  contentClassName,
  headerClassName,
  bodyClassName,
  footer,
  noPadding = false,
}) {
  const modalRef = useRef(null);
  const previousFocusRef = useRef(null);

  // Lock body scroll when modal is open
  useLockBodyScroll(isOpen);

  // Store previous focus and restore on close
  useEffect(() => {
    if (isOpen) {
      previousFocusRef.current = document.activeElement;
      // Focus the modal after animation
      const timer = setTimeout(() => {
        modalRef.current?.focus();
      }, 100);
      return () => clearTimeout(timer);
    } else if (previousFocusRef.current) {
      previousFocusRef.current.focus();
    }
  }, [isOpen]);

  // Handle escape key
  useEffect(() => {
    if (!isOpen || !closeOnEscape) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose, closeOnEscape]);

  // Trap focus inside modal
  const handleTabKey = useCallback((e) => {
    if (e.key !== 'Tab' || !modalRef.current) return;

    const focusableElements = modalRef.current.querySelectorAll(
      'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
    );

    const firstFocusable = focusableElements[0];
    const lastFocusable = focusableElements[focusableElements.length - 1];

    if (e.shiftKey) {
      if (document.activeElement === firstFocusable) {
        lastFocusable?.focus();
        e.preventDefault();
      }
    } else {
      if (document.activeElement === lastFocusable) {
        firstFocusable?.focus();
        e.preventDefault();
      }
    }
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    document.addEventListener('keydown', handleTabKey);
    return () => document.removeEventListener('keydown', handleTabKey);
  }, [isOpen, handleTabKey]);

  const handleOverlayClick = (e) => {
    if (closeOnOverlay && e.target === e.currentTarget) {
      onClose();
    }
  };

  const sizeClasses = {
    sm: styles.sizeSm,
    md: styles.sizeMd,
    lg: styles.sizeLg,
    xl: styles.sizeXl,
    full: styles.sizeFull
  };

  const positionClasses = {
    center: styles.positionCenter,
    bottom: styles.positionBottom,
    right: styles.positionRight
  };

  // Render nothing on server
  if (typeof window === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className={cn(styles.overlay, positionClasses[position])}
          variants={overlayVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          transition={{ duration: 0.2 }}
          onClick={handleOverlayClick}
          aria-modal="true"
          role="dialog"
          aria-label={title || 'Modal dialog'}
        >
          <motion.div
            ref={modalRef}
            className={cn(
              styles.modal,
              sizeClasses[size],
              className
            )}
            variants={modalVariants[position]}
            initial="hidden"
            animate="visible"
            exit="exit"
            tabIndex={-1}
          >
            {/* Header */}
            {(title || showCloseButton) && (
              <div className={cn(styles.header, headerClassName)}>
                {title && <h2 className={styles.title}>{title}</h2>}
                {showCloseButton && (
                  <button
                    className={styles.closeButton}
                    onClick={onClose}
                    aria-label="Close modal"
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="18" y1="6" x2="6" y2="18" />
                      <line x1="6" y1="6" x2="18" y2="18" />
                    </svg>
                  </button>
                )}
              </div>
            )}

            {/* Body */}
            <div className={cn(
              styles.body,
              noPadding && styles.noPadding,
              bodyClassName
            )}>
              {children}
            </div>

            {/* Footer */}
            {footer && (
              <div className={styles.footer}>
                {footer}
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}