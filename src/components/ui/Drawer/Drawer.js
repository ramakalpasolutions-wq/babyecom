'use client';

/**
 * Drawer Component - Slide-in panel from any direction
 * Features: smooth slide animation, backdrop, focus trap, body lock
 */

import { useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { createPortal } from 'react-dom';
import { cn } from '@/lib/utils';
import useLockBodyScroll from '@/hooks/useLockBodyScroll';

const drawerVariants = {
  left: {
    hidden: { x: '-100%' },
    visible: { x: 0, transition: { type: 'spring', damping: 30, stiffness: 300 } },
    exit: { x: '-100%', transition: { duration: 0.25, ease: 'easeIn' } }
  },
  right: {
    hidden: { x: '100%' },
    visible: { x: 0, transition: { type: 'spring', damping: 30, stiffness: 300 } },
    exit: { x: '100%', transition: { duration: 0.25, ease: 'easeIn' } }
  },
  top: {
    hidden: { y: '-100%' },
    visible: { y: 0, transition: { type: 'spring', damping: 30, stiffness: 300 } },
    exit: { y: '-100%', transition: { duration: 0.25, ease: 'easeIn' } }
  },
  bottom: {
    hidden: { y: '100%' },
    visible: { y: 0, transition: { type: 'spring', damping: 30, stiffness: 300 } },
    exit: { y: '100%', transition: { duration: 0.25, ease: 'easeIn' } }
  }
};

export default function Drawer({
  isOpen,
  onClose,
  children,
  title,
  position = 'right', // left, right, top, bottom
  size = 'md', // sm, md, lg, xl
  showCloseButton = true,
  closeOnOverlay = true,
  closeOnEscape = true,
  className,
  headerContent,
  footer,
}) {
  const drawerRef = useRef(null);

  useLockBodyScroll(isOpen);

  // Handle escape key
  useEffect(() => {
    if (!isOpen || !closeOnEscape) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose, closeOnEscape]);

  // Focus trap
  const handleTabKey = useCallback((e) => {
    if (e.key !== 'Tab' || !drawerRef.current) return;
    const focusable = drawerRef.current.querySelectorAll(
      'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
    );
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      last?.focus();
      e.preventDefault();
    } else if (!e.shiftKey && document.activeElement === last) {
      first?.focus();
      e.preventDefault();
    }
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    document.addEventListener('keydown', handleTabKey);
    return () => document.removeEventListener('keydown', handleTabKey);
  }, [isOpen, handleTabKey]);

  // Focus drawer on open
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => drawerRef.current?.focus(), 100);
    }
  }, [isOpen]);

  const sizeMap = {
    sm: position === 'left' || position === 'right' ? '300px' : '200px',
    md: position === 'left' || position === 'right' ? '400px' : '300px',
    lg: position === 'left' || position === 'right' ? '540px' : '400px',
    xl: position === 'left' || position === 'right' ? '700px' : '500px',
  };

  const positionStyles = {
    left: { left: 0, top: 0, bottom: 0, width: sizeMap[size], maxWidth: '90vw' },
    right: { right: 0, top: 0, bottom: 0, width: sizeMap[size], maxWidth: '90vw' },
    top: { top: 0, left: 0, right: 0, height: sizeMap[size], maxHeight: '90vh' },
    bottom: { bottom: 0, left: 0, right: 0, height: sizeMap[size], maxHeight: '90vh' },
  };

  if (typeof window === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay */}
          <motion.div
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 9998,
              background: 'rgba(0, 0, 0, 0.5)',
              backdropFilter: 'blur(4px)',
              WebkitBackdropFilter: 'blur(4px)',
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={closeOnOverlay ? onClose : undefined}
          />

          {/* Drawer Panel */}
          <motion.div
            ref={drawerRef}
            role="dialog"
            aria-modal="true"
            aria-label={title || 'Drawer'}
            tabIndex={-1}
            className={cn(className)}
            style={{
              position: 'fixed',
              zIndex: 9999,
              background: '#FFFFFF',
              display: 'flex',
              flexDirection: 'column',
              boxShadow: '0 25px 80px rgba(0, 0, 0, 0.15)',
              outline: 'none',
              ...positionStyles[position],
            }}
            variants={drawerVariants[position]}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            {/* Header */}
            {(title || showCloseButton || headerContent) && (
              <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '1rem 1.25rem',
                borderBottom: '1px solid #F0F0F0',
                flexShrink: 0,
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flex: 1 }}>
                  {title && (
                    <h2 style={{
                      fontFamily: "'Fredoka', sans-serif",
                      fontSize: '1.2rem',
                      fontWeight: 600,
                      color: '#2D3436',
                      margin: 0,
                    }}>
                      {title}
                    </h2>
                  )}
                  {headerContent}
                </div>
                {showCloseButton && (
                  <button
                    onClick={onClose}
                    aria-label="Close drawer"
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      width: '36px',
                      height: '36px',
                      borderRadius: '50%',
                      border: 'none',
                      background: '#F8F9FA',
                      color: '#636E72',
                      cursor: 'pointer',
                      transition: 'all 0.2s ease',
                      flexShrink: 0,
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = '#EAEAEA';
                      e.currentTarget.style.transform = 'rotate(90deg)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = '#F8F9FA';
                      e.currentTarget.style.transform = 'rotate(0deg)';
                    }}
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="18" y1="6" x2="6" y2="18" />
                      <line x1="6" y1="6" x2="18" y2="18" />
                    </svg>
                  </button>
                )}
              </div>
            )}

            {/* Body */}
            <div style={{
              flex: 1,
              overflowY: 'auto',
              overscrollBehavior: 'contain',
              padding: '1.25rem',
            }}>
              {children}
            </div>

            {/* Footer */}
            {footer && (
              <div style={{
                padding: '1rem 1.25rem',
                borderTop: '1px solid #F0F0F0',
                flexShrink: 0,
              }}>
                {footer}
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>,
    document.body
  );
}