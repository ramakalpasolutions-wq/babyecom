'use client';

/**
 * MiniCart - Slide-in drawer from right showing cart preview
 * Features: Slide animation, item list, quick quantity adjust, checkout CTA
 */

import { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { useCartStore } from '@/store/cartSlice';
import { useUIStore } from '@/store/uiSlice';
import { formatPrice } from '@/lib/utils';
import useLockBodyScroll from '@/hooks/useLockBodyScroll';
import styles from './MiniCart.module.css';

export default function MiniCart() {
  const { items, getTotalPrice, getTotalItems, removeItem, updateQuantity } = useCartStore();
  const { isMiniCartOpen, closeMiniCart } = useUIStore();
  const drawerRef = useRef(null);

  // Lock body scroll when open
  useLockBodyScroll(isMiniCartOpen);

  // Close on Escape
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape' && isMiniCartOpen) {
        closeMiniCart();
      }
    };
    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [isMiniCartOpen, closeMiniCart]);

  // Focus trap
  useEffect(() => {
    if (isMiniCartOpen && drawerRef.current) {
      drawerRef.current.focus();
    }
  }, [isMiniCartOpen]);

  const totalPrice = getTotalPrice();
  const totalItems = getTotalItems();

  return (
    <AnimatePresence>
      {isMiniCartOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            className={styles.backdrop}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={closeMiniCart}
            aria-hidden="true"
          />

          {/* Drawer */}
          <motion.div
            ref={drawerRef}
            className={styles.drawer}
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            role="dialog"
            aria-label="Shopping Cart"
            aria-modal="true"
            tabIndex={-1}
          >
            {/* Header */}
            <div className={styles.header}>
              <div className={styles.headerTitle}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="9" cy="21" r="1" />
                  <circle cx="20" cy="21" r="1" />
                  <path d="M1 1h4l2.68 13.39a2 2 0 002 1.61h9.72a2 2 0 002-1.61L23 6H6" />
                </svg>
                <h2>Shopping Cart</h2>
                {totalItems > 0 && (
                  <motion.span
                    className={styles.itemCount}
                    key={totalItems}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 500 }}
                  >
                    {totalItems}
                  </motion.span>
                )}
              </div>
              <motion.button
                className={styles.closeButton}
                onClick={closeMiniCart}
                whileHover={{ scale: 1.1, rotate: 90 }}
                whileTap={{ scale: 0.9 }}
                aria-label="Close cart"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </motion.button>
            </div>

            {/* Free shipping progress */}
            {totalItems > 0 && (
              <div className={styles.shippingProgress}>
                {totalPrice >= 499 ? (
                  <motion.p
                    className={styles.shippingFree}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                  >
                    🎉 You&apos;ve unlocked <strong>FREE Shipping!</strong>
                  </motion.p>
                ) : (
                  <p className={styles.shippingNeeded}>
                    Add <strong>{formatPrice(499 - totalPrice)}</strong> more for free shipping
                  </p>
                )}
                <div className={styles.progressBar}>
                  <motion.div
                    className={styles.progressFill}
                    initial={{ width: 0 }}
                    animate={{ width: `${Math.min((totalPrice / 499) * 100, 100)}%` }}
                    transition={{ duration: 0.8, ease: 'easeOut' }}
                  />
                </div>
              </div>
            )}

            {/* Cart Items */}
            <div className={styles.itemList}>
              <AnimatePresence mode="popLayout">
                {items.length === 0 ? (
                  <motion.div
                    className={styles.emptyState}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                  >
                    <div className={styles.emptyIcon}>🛒</div>
                    <h3>Your cart is empty</h3>
                    <p>Add some adorable items to your cart!</p>
                    <Link
                      href="/products"
                      className={styles.shopButton}
                      onClick={closeMiniCart}
                    >
                      Start Shopping
                    </Link>
                  </motion.div>
                ) : (
                  items.map((item, index) => (
                    <motion.div
                      key={item.id + (item.selectedSize || '') + (item.selectedColor || '')}
                      className={styles.cartItem}
                      layout
                      initial={{ opacity: 0, x: 50 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 50, height: 0, marginBottom: 0, padding: 0 }}
                      transition={{
                        layout: { type: 'spring', stiffness: 300, damping: 30 },
                        delay: index * 0.05,
                      }}
                    >
                      {/* Product image */}
                      <div className={styles.itemImage}>
                        <Image
                          src={item.image || '/images/placeholder-product.jpg'}
                          alt={item.name}
                          width={80}
                          height={80}
                          style={{ objectFit: 'cover' }}
                        />
                      </div>

                      {/* Product details */}
                      <div className={styles.itemDetails}>
                        <Link
                          href={`/products/${item.slug}`}
                          className={styles.itemName}
                          onClick={closeMiniCart}
                        >
                          {item.name}
                        </Link>

                        {/* Variants */}
                        {(item.selectedSize || item.selectedColor) && (
                          <div className={styles.itemVariants}>
                            {item.selectedSize && <span>Size: {item.selectedSize}</span>}
                            {item.selectedColor && <span>Color: {item.selectedColor}</span>}
                          </div>
                        )}

                        {/* Price */}
                        <div className={styles.itemPrice}>
                          <span className={styles.currentPrice}>{formatPrice(item.price)}</span>
                          {item.originalPrice && item.originalPrice > item.price && (
                            <span className={styles.originalPrice}>{formatPrice(item.originalPrice)}</span>
                          )}
                        </div>

                        {/* Quantity controls */}
                        <div className={styles.quantityRow}>
                          <div className={styles.quantityControls}>
                            <motion.button
                              className={styles.qtyBtn}
                              onClick={() => updateQuantity(item.id, Math.max(1, item.quantity - 1))}
                              whileTap={{ scale: 0.85 }}
                              disabled={item.quantity <= 1}
                              aria-label="Decrease quantity"
                            >
                              −
                            </motion.button>
                            <motion.span
                              className={styles.qtyValue}
                              key={item.quantity}
                              initial={{ scale: 1.2 }}
                              animate={{ scale: 1 }}
                            >
                              {item.quantity}
                            </motion.span>
                            <motion.button
                              className={styles.qtyBtn}
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              whileTap={{ scale: 0.85 }}
                              disabled={item.quantity >= 10}
                              aria-label="Increase quantity"
                            >
                              +
                            </motion.button>
                          </div>

                          <motion.button
                            className={styles.removeBtn}
                            onClick={() => removeItem(item.id)}
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            aria-label={`Remove ${item.name}`}
                          >
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                              <polyline points="3 6 5 6 21 6" />
                              <path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2" />
                            </svg>
                          </motion.button>
                        </div>
                      </div>
                    </motion.div>
                  ))
                )}
              </AnimatePresence>
            </div>

            {/* Footer with totals */}
            {items.length > 0 && (
              <motion.div
                className={styles.footer}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                <div className={styles.subtotal}>
                  <span>Subtotal</span>
                  <motion.span
                    className={styles.subtotalPrice}
                    key={totalPrice}
                    initial={{ scale: 1.1 }}
                    animate={{ scale: 1 }}
                  >
                    {formatPrice(totalPrice)}
                  </motion.span>
                </div>
                <p className={styles.taxNote}>Shipping & taxes calculated at checkout</p>

                <div className={styles.footerButtons}>
                  <Link
                    href="/cart"
                    className={styles.viewCartBtn}
                    onClick={closeMiniCart}
                  >
                    View Cart
                  </Link>
                  <Link
                    href="/checkout"
                    className={styles.checkoutBtn}
                    onClick={closeMiniCart}
                  >
                    Checkout
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </Link>
                </div>
              </motion.div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}