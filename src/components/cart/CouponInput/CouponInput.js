'use client';

/**
 * CouponInput - Animated coupon code input with validation
 * Features: Expand/collapse animation, success/error states, confetti on valid code
 */

import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCartStore } from '@/store/cartSlice';
import styles from './CouponInput.module.css';

// Mock valid coupons
const VALID_COUPONS = {
  BABY10: { code: 'BABY10', discount: 10, description: '10% off on all items' },
  FIRST20: { code: 'FIRST20', discount: 20, description: '20% off for new users' },
  SUMMER15: { code: 'SUMMER15', discount: 15, description: '15% summer sale discount' },
  BLISS25: { code: 'BLISS25', discount: 25, description: '25% special discount' },
};

export default function CouponInput() {
  const [isOpen, setIsOpen] = useState(false);
  const [code, setCode] = useState('');
  const [status, setStatus] = useState(null); // null | 'success' | 'error'
  const [message, setMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const inputRef = useRef(null);

  const { coupon, applyCoupon, removeCoupon } = useCartStore();

  const handleApply = async () => {
    if (!code.trim()) {
      setStatus('error');
      setMessage('Please enter a coupon code');
      return;
    }

    setIsLoading(true);
    setStatus(null);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 800));

    const upperCode = code.trim().toUpperCase();
    const validCoupon = VALID_COUPONS[upperCode];

    if (validCoupon) {
      applyCoupon(validCoupon);
      setStatus('success');
      setMessage(`${validCoupon.description} applied!`);
      createConfetti();
    } else {
      setStatus('error');
      setMessage('Invalid coupon code. Please try again.');
    }

    setIsLoading(false);
  };

  const handleRemove = () => {
    removeCoupon();
    setCode('');
    setStatus(null);
    setMessage('');
  };

  const handleToggle = () => {
    setIsOpen(!isOpen);
    if (!isOpen) {
      setTimeout(() => inputRef.current?.focus(), 300);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleApply();
    }
  };

  // Mini confetti effect
  const createConfetti = () => {
    const container = document.querySelector(`.${styles.wrapper}`);
    if (!container) return;

    const colors = ['#FF6B9D', '#6C5CE7', '#FECA57', '#00D2A0', '#FF9F43'];

    for (let i = 0; i < 20; i++) {
      const confetti = document.createElement('div');
      confetti.className = styles.confettiPiece;
      confetti.style.setProperty('--x', `${(Math.random() - 0.5) * 200}px`);
      confetti.style.setProperty('--y', `${-Math.random() * 150 - 50}px`);
      confetti.style.setProperty('--r', `${Math.random() * 720}deg`);
      confetti.style.setProperty('--delay', `${Math.random() * 0.3}s`);
      confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
      container.appendChild(confetti);

      setTimeout(() => confetti.remove(), 1200);
    }
  };

  return (
    <div className={styles.wrapper}>
      {/* Toggle button */}
      {!coupon && (
        <motion.button
          className={styles.toggleButton}
          onClick={handleToggle}
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.99 }}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M20.59 13.41l-7.17 7.17a2 2 0 01-2.83 0L2 12V2h10l8.59 8.59a2 2 0 010 2.82z" />
            <line x1="7" y1="7" x2="7.01" y2="7" />
          </svg>
          <span>Have a coupon code?</span>
          <motion.svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            animate={{ rotate: isOpen ? 180 : 0 }}
            transition={{ duration: 0.3 }}
          >
            <polyline points="6 9 12 15 18 9" />
          </motion.svg>
        </motion.button>
      )}

      {/* Input area */}
      <AnimatePresence>
        {(isOpen || coupon) && (
          <motion.div
            className={styles.inputArea}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
          >
            {coupon ? (
              /* Applied coupon display */
              <motion.div
                className={styles.appliedCoupon}
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: 'spring', stiffness: 300 }}
              >
                <div className={styles.appliedInfo}>
                  <div className={styles.appliedBadge}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M22 11.08V12a10 10 0 11-5.93-9.14" />
                      <polyline points="22 4 12 14.01 9 11.01" />
                    </svg>
                    <span className={styles.appliedCode}>{coupon.code}</span>
                  </div>
                  <p className={styles.appliedDesc}>{coupon.description || `${coupon.discount}% discount applied`}</p>
                </div>
                <motion.button
                  className={styles.removeButton}
                  onClick={handleRemove}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  aria-label="Remove coupon"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                </motion.button>
              </motion.div>
            ) : (
              /* Coupon input form */
              <div className={styles.inputGroup}>
                <div className={`${styles.inputWrapper} ${status === 'error' ? styles.inputError : ''} ${status === 'success' ? styles.inputSuccess : ''}`}>
                  <input
                    ref={inputRef}
                    type="text"
                    value={code}
                    onChange={(e) => {
                      setCode(e.target.value.toUpperCase());
                      if (status) setStatus(null);
                    }}
                    onKeyDown={handleKeyDown}
                    placeholder="Enter coupon code"
                    className={styles.input}
                    disabled={isLoading}
                    maxLength={20}
                  />
                  <motion.button
                    className={styles.applyButton}
                    onClick={handleApply}
                    disabled={isLoading || !code.trim()}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    {isLoading ? (
                      <motion.div
                        className={styles.spinner}
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                      />
                    ) : (
                      'Apply'
                    )}
                  </motion.button>
                </div>

                {/* Status message */}
                <AnimatePresence>
                  {message && (
                    <motion.p
                      className={`${styles.message} ${status === 'success' ? styles.successMessage : styles.errorMessage}`}
                      initial={{ opacity: 0, y: -5, height: 0 }}
                      animate={{ opacity: 1, y: 0, height: 'auto' }}
                      exit={{ opacity: 0, y: -5, height: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      {status === 'success' ? '✅' : '❌'} {message}
                    </motion.p>
                  )}
                </AnimatePresence>

                {/* Available coupons hint */}
                <div className={styles.availableCoupons}>
                  <p className={styles.hintText}>Try: BABY10, FIRST20, SUMMER15</p>
                </div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}