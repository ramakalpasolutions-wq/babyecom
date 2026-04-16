// src/components/cart/CartItem/CartItem.js
// Individual cart item with quantity controls and animations

'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { FiTrash2, FiHeart, FiMinus, FiPlus, FiTag } from 'react-icons/fi';
import { useCart } from '@/hooks/useCart';
import { useWishlist } from '@/hooks/useWishlist';
import { formatPrice } from '@/lib/utils';
import styles from './CartItem.module.css';

export default function CartItem({ item, compact = false }) {
  const [isRemoving, setIsRemoving] = useState(false);
  const { removeFromCart, updateQuantity } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();

  const discount = item.originalPrice
    ? Math.round(((item.originalPrice - item.price) / item.originalPrice) * 100)
    : 0;

  const inWishlist = isInWishlist(item.id);

  // ─── Handlers ────────────────────────────────────────────
  const handleRemove = async () => {
    setIsRemoving(true);
    // Small delay for animation
    setTimeout(() => {
      removeFromCart(item.id, item.name, {
        size: item.selectedSize,
        color: item.selectedColor,
      });
    }, 300);
  };

  const handleQuantityChange = (newQty) => {
    if (newQty < 1) {
      handleRemove();
      return;
    }
    updateQuantity(item.id, newQty, {
      size: item.selectedSize,
      color: item.selectedColor,
    });
  };

  const handleMoveToWishlist = () => {
    toggleWishlist(item);
    removeFromCart(item.id, item.name);
  };

  return (
    <motion.div
      className={`${styles.cartItem} ${compact ? styles.compact : ''} ${isRemoving ? styles.removing : ''}`}
      layout
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: isRemoving ? 0 : 1, x: isRemoving ? -40 : 0 }}
      exit={{ opacity: 0, x: -40, height: 0, marginBottom: 0 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* Product Image */}
      <Link href={`/products/${item.slug}`} className={styles.imageLink}>
        <div className={styles.imageWrapper}>
          <Image
            src={item.image || '/images/placeholder.jpg'}
            alt={item.name}
            fill
            sizes="(max-width: 768px) 80px, 100px"
            className={styles.productImage}
          />
          {discount > 0 && (
            <span className={styles.discountBadge}>{discount}% off</span>
          )}
        </div>
      </Link>

      {/* Product Details */}
      <div className={styles.details}>
        {/* Brand */}
        {item.brand && (
          <span className={styles.brand}>{item.brand}</span>
        )}

        {/* Name */}
        <Link href={`/products/${item.slug}`} className={styles.nameLink}>
          <h3 className={styles.name}>{item.name}</h3>
        </Link>

        {/* Variants */}
        {(item.selectedSize || item.selectedColor) && (
          <div className={styles.variants}>
            {item.selectedSize && (
              <span className={styles.variantChip}>
                <FiTag /> Size: {item.selectedSize}
              </span>
            )}
            {item.selectedColor && (
              <span className={styles.variantChip}>
                <span
                  className={styles.colorDot}
                  style={{ background: item.selectedColor }}
                />
                {item.selectedColor}
              </span>
            )}
          </div>
        )}

        {/* Price Row */}
        <div className={styles.priceRow}>
          <span className={styles.currentPrice}>{formatPrice(item.price)}</span>
          {item.originalPrice && item.originalPrice > item.price && (
            <span className={styles.originalPrice}>
              {formatPrice(item.originalPrice)}
            </span>
          )}
        </div>

        {/* Actions Row */}
        <div className={styles.actionsRow}>
          {/* Quantity Controls */}
          <div className={styles.quantityControl}>
            <motion.button
              className={styles.qtyBtn}
              onClick={() => handleQuantityChange(item.quantity - 1)}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              aria-label="Decrease quantity"
            >
              <FiMinus />
            </motion.button>

            <AnimatePresence mode="wait">
              <motion.span
                key={item.quantity}
                className={styles.qtyValue}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{ duration: 0.15 }}
              >
                {item.quantity}
              </motion.span>
            </AnimatePresence>

            <motion.button
              className={styles.qtyBtn}
              onClick={() => handleQuantityChange(item.quantity + 1)}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              disabled={item.quantity >= item.stock}
              aria-label="Increase quantity"
            >
              <FiPlus />
            </motion.button>
          </div>

          {/* Item Total */}
          <span className={styles.itemTotal}>
            {formatPrice(item.price * item.quantity)}
          </span>

          {/* Action Buttons */}
          {!compact && (
            <div className={styles.itemActions}>
              <motion.button
                className={`${styles.actionBtn} ${inWishlist ? styles.wishlisted : ''}`}
                onClick={handleMoveToWishlist}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                title={inWishlist ? 'In wishlist' : 'Move to wishlist'}
              >
                <FiHeart />
              </motion.button>
              <motion.button
                className={`${styles.actionBtn} ${styles.removeBtn}`}
                onClick={handleRemove}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                title="Remove item"
              >
                <FiTrash2 />
              </motion.button>
            </div>
          )}
        </div>

        {/* Stock warning */}
        {item.stock && item.stock <= 5 && (
          <p className={styles.stockWarning}>
            ⚡ Only {item.stock} left in stock!
          </p>
        )}
      </div>
    </motion.div>
  );
}