'use client';

/**
 * CartSummary - Displays order totals, discounts, and checkout CTA
 * Features: Animated price updates, coupon integration, magnetic checkout button
 */

import { useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { useCartStore } from '@/store/cartSlice';
import MagneticButton from '@/components/effects/MagneticButton/MagneticButton';
import { formatPrice } from '@/lib/utils';
import styles from './CartSummary.module.css';

export default function CartSummary({ showCheckoutButton = true, compact = false }) {
  const router = useRouter();
  const { items, coupon, getTotalPrice, getTotalItems } = useCartStore();

  const calculations = useMemo(() => {
    const subtotal = getTotalPrice();
    const totalItems = getTotalItems();
    const shipping = subtotal > 499 ? 0 : 49;
    const discount = coupon ? (subtotal * coupon.discount) / 100 : 0;
    const tax = (subtotal - discount) * 0.05;
    const total = subtotal - discount + shipping + tax;

    return { subtotal, totalItems, shipping, discount, tax, total };
  }, [items, coupon, getTotalPrice, getTotalItems]);

  const handleCheckout = () => {
    router.push('/checkout');
  };

  // Animated number component
  const AnimatedPrice = ({ value }) => (
    <motion.span
      key={value}
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 10 }}
      transition={{ duration: 0.3 }}
    >
      {formatPrice(value)}
    </motion.span>
  );

  return (
    <motion.div
      className={`${styles.summary} ${compact ? styles.compact : ''}`}
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
    >
      <h3 className={styles.title}>Order Summary</h3>

      <div className={styles.rows}>
        {/* Subtotal */}
        <div className={styles.row}>
          <span className={styles.label}>
            Subtotal ({calculations.totalItems} items)
          </span>
          <span className={styles.value}>
            <AnimatePresence mode="wait">
              <AnimatedPrice value={calculations.subtotal} />
            </AnimatePresence>
          </span>
        </div>

        {/* Discount */}
        <AnimatePresence>
          {coupon && calculations.discount > 0 && (
            <motion.div
              className={`${styles.row} ${styles.discountRow}`}
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
            >
              <span className={styles.label}>
                <span className={styles.discountBadge}>
                  🎉 {coupon.code}
                </span>
                Discount ({coupon.discount}%)
              </span>
              <span className={`${styles.value} ${styles.discountValue}`}>
                - {formatPrice(calculations.discount)}
              </span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Shipping */}
        <div className={styles.row}>
          <span className={styles.label}>Shipping</span>
          <span className={`${styles.value} ${calculations.shipping === 0 ? styles.freeShipping : ''}`}>
            {calculations.shipping === 0 ? (
              <motion.span
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                className={styles.freeBadge}
              >
                FREE 🎁
              </motion.span>
            ) : (
              formatPrice(calculations.shipping)
            )}
          </span>
        </div>

        {/* Free shipping progress */}
        {calculations.shipping > 0 && (
          <motion.div
            className={styles.freeShippingProgress}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <p className={styles.freeShippingText}>
              Add <strong>{formatPrice(499 - calculations.subtotal)}</strong> more for free shipping!
            </p>
            <div className={styles.progressBar}>
              <motion.div
                className={styles.progressFill}
                initial={{ width: 0 }}
                animate={{ width: `${Math.min((calculations.subtotal / 499) * 100, 100)}%` }}
                transition={{ duration: 0.8, ease: 'easeOut' }}
              />
            </div>
          </motion.div>
        )}

        {/* Tax */}
        <div className={styles.row}>
          <span className={styles.label}>Estimated Tax</span>
          <span className={styles.value}>
            <AnimatePresence mode="wait">
              <AnimatedPrice value={calculations.tax} />
            </AnimatePresence>
          </span>
        </div>

        {/* Divider */}
        <div className={styles.divider} />

        {/* Total */}
        <div className={`${styles.row} ${styles.totalRow}`}>
          <span className={styles.totalLabel}>Total</span>
          <span className={styles.totalValue}>
            <AnimatePresence mode="wait">
              <AnimatedPrice value={calculations.total} />
            </AnimatePresence>
          </span>
        </div>

        {/* Savings */}
        <AnimatePresence>
          {calculations.discount > 0 && (
            <motion.div
              className={styles.savingsRow}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
            >
              <span>🎉 You save {formatPrice(calculations.discount)} on this order!</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Checkout Button */}
      {showCheckoutButton && (
        <div className={styles.checkoutSection}>
          <MagneticButton
            onClick={handleCheckout}
            className={styles.checkoutButton}
            disabled={calculations.totalItems === 0}
          >
            <motion.span
              className={styles.checkoutContent}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <span>Proceed to Checkout</span>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </motion.span>
          </MagneticButton>

          {/* Security badges */}
          <div className={styles.securityBadges}>
            <div className={styles.securityItem}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                <path d="M7 11V7a5 5 0 0110 0v4" />
              </svg>
              <span>Secure Checkout</span>
            </div>
            <div className={styles.securityItem}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              </svg>
              <span>SSL Protected</span>
            </div>
          </div>
        </div>
      )}

      {/* Payment icons */}
      <div className={styles.paymentIcons}>
        <span className={styles.paymentLabel}>We accept</span>
        <div className={styles.paymentLogos}>
          {['Visa', 'MC', 'UPI', 'Net'].map((method, i) => (
            <motion.div
              key={method}
              className={styles.paymentIcon}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 + i * 0.1 }}
            >
              {method}
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}