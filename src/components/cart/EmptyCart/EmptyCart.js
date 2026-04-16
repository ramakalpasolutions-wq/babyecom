'use client';

/**
 * EmptyCart - Beautiful empty state for cart page
 * Features: Lottie animation, floating elements, CTA with magnetic effect
 */

import { motion } from 'framer-motion';
import Link from 'next/link';
import MagneticButton from '@/components/effects/MagneticButton/MagneticButton';
import FloatingElements from '@/components/effects/FloatingElements/FloatingElements';
import styles from './EmptyCart.module.css';

export default function EmptyCart() {
  const floatingItems = [
    { emoji: '🧸', size: 40 },
    { emoji: '🍼', size: 35 },
    { emoji: '👶', size: 38 },
    { emoji: '🎀', size: 30 },
    { emoji: '🌟', size: 32 },
    { emoji: '🧁', size: 28 },
  ];

  return (
    <div className={styles.container}>
      <div className={styles.content}>
        {/* Floating elements */}
        <div className={styles.floatingWrapper}>
          {floatingItems.map((item, index) => (
            <motion.div
              key={index}
              className={styles.floatingItem}
              style={{
                left: `${15 + (index * 14)}%`,
                top: `${10 + (index % 3) * 25}%`,
              }}
              animate={{
                y: [0, -15, 0],
                rotate: [0, index % 2 === 0 ? 10 : -10, 0],
              }}
              transition={{
                duration: 2 + index * 0.3,
                repeat: Infinity,
                ease: 'easeInOut',
                delay: index * 0.2,
              }}
            >
              <span style={{ fontSize: item.size }}>{item.emoji}</span>
            </motion.div>
          ))}
        </div>

        {/* Cart icon animation */}
        <motion.div
          className={styles.iconWrapper}
          initial={{ scale: 0, rotate: -10 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 200, delay: 0.2 }}
        >
          <svg
            className={styles.cartIcon}
            width="120"
            height="120"
            viewBox="0 0 24 24"
            fill="none"
            stroke="url(#cartGradient)"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <defs>
              <linearGradient id="cartGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FF6B9D" />
                <stop offset="100%" stopColor="#6C5CE7" />
              </linearGradient>
            </defs>
            <circle cx="9" cy="21" r="1" />
            <circle cx="20" cy="21" r="1" />
            <path d="M1 1h4l2.68 13.39a2 2 0 002 1.61h9.72a2 2 0 002-1.61L23 6H6" />
          </svg>

          {/* Sad face */}
          <motion.div
            className={styles.sadFace}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            😢
          </motion.div>
        </motion.div>

        {/* Text content */}
        <motion.h2
          className={styles.title}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          Your Cart is Empty
        </motion.h2>

        <motion.p
          className={styles.description}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          Looks like you haven&apos;t added any adorable items to your cart yet.
          <br />
          Explore our collection and find something special for your little one!
        </motion.p>

        {/* Suggestions */}
        <motion.div
          className={styles.suggestions}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <p className={styles.suggestLabel}>Popular categories:</p>
          <div className={styles.suggestTags}>
            {['Clothing', 'Toys', 'Feeding', 'Bath', 'Bedding'].map((tag, i) => (
              <motion.div
                key={tag}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.6 + i * 0.1 }}
              >
                <Link href={`/categories/${tag.toLowerCase()}`} className={styles.suggestTag}>
                  {tag}
                </Link>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          className={styles.ctaWrapper}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
        >
          <Link href="/products">
            <MagneticButton className={styles.ctaButton}>
              <span>Start Shopping</span>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </MagneticButton>
          </Link>
        </motion.div>
      </div>
    </div>
  );
}