'use client';

/**
 * OrderSummary - Compact order summary for checkout sidebar
 * Features: Collapsible item list, animated totals, delivery estimate
 */

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { useCartStore } from '@/store/cartSlice';
import { formatPrice } from '@/lib/utils';
import styles from './OrderSummary.module.css';

export default function OrderSummary({ showItems = true }) {
  const [isExpanded, setIsExpanded] = useState(false);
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

  // Estimated delivery date (3-5 business days)
  const getDeliveryDate = () => {
    const d = new Date();
    d.setDate(d.getDate() + 5);
    return d.toLocaleDateString('en-IN', { weekday: 'long', month: 'short', day: 'numeric' });
  };

  return (
    <div className={styles.container}>
      <h3 className={styles.title}>Order Summary</h3>

      {/* Collapsible items list */}
      {showItems && (
        <>
          <motion.button
            className={styles.toggleItems}
            onClick={() => setIsExpanded(!isExpanded)}
            whileTap={{ scale: 0.98 }}
          >
            <span>
              {calculations.totalItems} {calculations.totalItems === 1 ? 'item' : 'items'} in cart
            </span>
            <motion.svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              animate={{ rotate: isExpanded ? 180 : 0 }}
              transition={{ duration: 0.3 }}
            >
              <polyline points="6 9 12 15 18 9" />
            </motion.svg>
          </motion.button>

          <AnimatePresence>
            {isExpanded && (
              <motion.div
                className={styles.itemsList}
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                {items.map((item) => (
                  <div key={item.id} className={styles.item}>
                    <div className={styles.itemImageWrapper}>
                      <Image
                        src={item.image || '/images/placeholder-product.jpg'}
                        alt={item.name}
                        width={50}
                        height={50}
                        style={{ objectFit: 'cover' }}
                      />
                      <span className={styles.itemQty}>{item.quantity}</span>
                    </div>
                    <div className={styles.itemInfo}>
                      <span className={styles.itemName}>{item.name}</span>
                      {item.selectedSize && (
                        <span className={styles.itemVariant}>Size: {item.selectedSize}</span>
                      )}
                    </div>
                    <span className={styles.itemTotal}>
                      {formatPrice(item.price * item.quantity)}
                    </span>
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </>
      )}

      <div className={styles.divider} />

      {/* Totals */}
      <div className={styles.rows}>
        <div className={styles.row}>
          <span>Subtotal</span>
          <span>{formatPrice(calculations.subtotal)}</span>
        </div>

        {coupon && (
          <div className={`${styles.row} ${styles.discountRow}`}>
            <span>Discount ({coupon.code})</span>
            <span>- {formatPrice(calculations.discount)}</span>
          </div>
        )}

        <div className={styles.row}>
          <span>Shipping</span>
          <span className={calculations.shipping === 0 ? styles.free : ''}>
            {calculations.shipping === 0 ? 'FREE' : formatPrice(calculations.shipping)}
          </span>
        </div>

        <div className={styles.row}>
          <span>Tax</span>
          <span>{formatPrice(calculations.tax)}</span>
        </div>

        <div className={styles.totalDivider} />

        <div className={`${styles.row} ${styles.totalRow}`}>
          <span>Total</span>
          <motion.span
            key={calculations.total}
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
          >
            {formatPrice(calculations.total)}
          </motion.span>
        </div>
      </div>

      {/* Delivery estimate */}
      <div className={styles.deliveryEstimate}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="1" y="3" width="15" height="13" />
          <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
          <circle cx="5.5" cy="18.5" r="2.5" />
          <circle cx="18.5" cy="18.5" r="2.5" />
        </svg>
        <div>
          <p className={styles.deliveryLabel}>Estimated Delivery</p>
          <p className={styles.deliveryDate}>{getDeliveryDate()}</p>
        </div>
      </div>
    </div>
  );
}