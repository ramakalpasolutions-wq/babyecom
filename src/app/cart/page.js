'use client';

/**
 * Cart Page - Full shopping cart with items, coupon, and summary
 * Features: Animated item list, coupon input, order summary, responsive layout
 */

import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { useCartStore } from '@/store/cartSlice';
import CartItem from '@/components/cart/CartItem/CartItem';
import CartSummary from '@/components/cart/CartSummary/CartSummary';
import CouponInput from '@/components/cart/CouponInput/CouponInput';
import EmptyCart from '@/components/cart/EmptyCart/EmptyCart';
import RevealOnScroll from '@/components/effects/RevealOnScroll/RevealOnScroll';
import styles from './cart.module.css';

export default function CartPage() {
  const { items, clearCart, getTotalItems } = useCartStore();
  const totalItems = getTotalItems();

  if (items.length === 0) {
    return <EmptyCart />;
  }

  return (
    <main className={styles.main}>
      <div className="container">
        {/* Breadcrumb */}
        <motion.nav
          className={styles.breadcrumb}
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          aria-label="Breadcrumb"
        >
          <Link href="/">Home</Link>
          <span>/</span>
          <span className={styles.current}>Shopping Cart</span>
        </motion.nav>

        {/* Page title */}
        <RevealOnScroll animation="fadeUp">
          <div className={styles.pageHeader}>
            <h1 className={styles.title}>
              Shopping Cart
              <motion.span
                className={styles.itemCountBadge}
                key={totalItems}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 500 }}
              >
                {totalItems} {totalItems === 1 ? 'item' : 'items'}
              </motion.span>
            </h1>
            <motion.button
              className={styles.clearButton}
              onClick={clearCart}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="3 6 5 6 21 6" />
                <path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2" />
              </svg>
              Clear Cart
            </motion.button>
          </div>
        </RevealOnScroll>

        {/* Cart content */}
        <div className={styles.cartGrid}>
          {/* Items list */}
          <div className={styles.itemsColumn}>
            {/* Column headers */}
            <div className={styles.tableHeader}>
              <span className={styles.headerProduct}>Product</span>
              <span className={styles.headerPrice}>Price</span>
              <span className={styles.headerQuantity}>Quantity</span>
              <span className={styles.headerTotal}>Total</span>
              <span className={styles.headerAction}></span>
            </div>

            {/* Items */}
            <AnimatePresence mode="popLayout">
              {items.map((item, index) => (
                <CartItem key={item.id + (item.selectedSize || '') + (item.selectedColor || '')} item={item} index={index} />
              ))}
            </AnimatePresence>

            {/* Continue shopping link */}
            <motion.div
              className={styles.continueShop}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              <Link href="/products" className={styles.continueLink}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M19 12H5M12 19l-7-7 7-7" />
                </svg>
                Continue Shopping
              </Link>
            </motion.div>

            {/* Coupon */}
            <div className={styles.couponSection}>
              <CouponInput />
            </div>
          </div>

          {/* Summary column */}
          <div className={styles.summaryColumn}>
            <CartSummary />
          </div>
        </div>

        {/* Trust badges */}
        <RevealOnScroll animation="fadeUp" delay={0.3}>
          <div className={styles.trustBadges}>
            {[
              { icon: '🚚', label: 'Free shipping on orders over ₹499' },
              { icon: '↩️', label: '30-day easy returns' },
              { icon: '🔒', label: '100% secure checkout' },
              { icon: '📞', label: '24/7 customer support' },
            ].map((badge, i) => (
              <motion.div
                key={badge.label}
                className={styles.trustBadge}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + i * 0.1 }}
              >
                <span className={styles.trustIcon}>{badge.icon}</span>
                <span className={styles.trustLabel}>{badge.label}</span>
              </motion.div>
            ))}
          </div>
        </RevealOnScroll>
      </div>
    </main>
  );
}