// src/components/shared/EmptyState/EmptyState.js
// Reusable empty state component with animations

'use client';

import dynamic from 'next/dynamic';
import Link from 'next/link';
import styles from './EmptyState.module.css';

const MagneticButton = dynamic(
  () => import('@/components/effects/MagneticButton/MagneticButton'),
  { ssr: false }
);

/**
 * EmptyState Component
 * Versatile empty state for cart, wishlist, orders, search, etc.
 *
 * @param {string} type - 'cart' | 'wishlist' | 'orders' | 'search' | 'products' | 'custom'
 * @param {string} title - Custom title
 * @param {string} description - Custom description
 * @param {string} emoji - Custom emoji
 * @param {Object} action - { label, href, onClick }
 * @param {Object} secondaryAction - { label, href, onClick }
 * @param {boolean} animated - Enable entrance animation
 */

const PRESETS = {
  cart: {
    emoji: '🛒',
    title: "Your cart is empty",
    description: "Looks like you haven't added anything yet. Explore our amazing products for your little one!",
    action: { label: 'Start Shopping', href: '/products' },
  },
  wishlist: {
    emoji: '💝',
    title: "Your wishlist is empty",
    description: "Save products you love by clicking the heart icon. Build your dream list!",
    action: { label: 'Explore Products', href: '/products' },
  },
  orders: {
    emoji: '📦',
    title: "No orders yet",
    description: "You haven't placed any orders. Start shopping for your little one!",
    action: { label: 'Shop Now', href: '/products' },
  },
  search: {
    emoji: '🔍',
    title: "No results found",
    description: "We couldn't find what you're looking for. Try different keywords or browse our categories.",
    action: { label: 'Browse Categories', href: '/categories' },
    secondaryAction: { label: 'View All Products', href: '/products' },
  },
  products: {
    emoji: '🧸',
    title: "No products available",
    description: "We're restocking this category. Check back soon or explore other categories!",
    action: { label: 'View All Categories', href: '/categories' },
  },
  reviews: {
    emoji: '⭐',
    title: "No reviews yet",
    description: "Be the first to review this product and help other parents make the right choice!",
    action: { label: 'Write a Review', href: '#review-form' },
  },
  notifications: {
    emoji: '🔔',
    title: "No notifications",
    description: "You're all caught up! We'll notify you about orders, offers, and more.",
    action: null,
  },
  addresses: {
    emoji: '📍',
    title: "No saved addresses",
    description: "Save delivery addresses for faster checkout. Add your home, office, or any address.",
    action: { label: 'Add Address', href: '/addresses/new' },
  },
};

export default function EmptyState({
  type = 'custom',
  title,
  description,
  emoji,
  action,
  secondaryAction,
  animated = true,
  size = 'default', // 'sm' | 'default' | 'lg'
  className = '',
}) {
  const preset = PRESETS[type] || {};

  const displayEmoji = emoji || preset.emoji || '📭';
  const displayTitle = title || preset.title || 'Nothing here yet';
  const displayDescription =
    description ||
    preset.description ||
    'There\'s nothing to show here right now.';
  const displayAction = action || preset.action;
  const displaySecondary = secondaryAction || preset.secondaryAction;

  return (
    <div
      className={`
        ${styles.container}
        ${styles[size]}
        ${animated ? styles.animated : ''}
        ${className}
      `}
      role="status"
      aria-label={displayTitle}
    >
      {/* Decorative background */}
      <div className={styles.bg} aria-hidden="true">
        <div className={styles.bgCircle1} />
        <div className={styles.bgCircle2} />
      </div>

      {/* Emoji */}
      <div className={styles.emoji} aria-hidden="true" role="img">
        {displayEmoji}
      </div>

      {/* Text */}
      <h3 className={styles.title}>{displayTitle}</h3>
      <p className={styles.description}>{displayDescription}</p>

      {/* Actions */}
      {(displayAction || displaySecondary) && (
        <div className={styles.actions}>
          {displayAction && (
            displayAction.href ? (
              <MagneticButton>
                <Link
                  href={displayAction.href}
                  className={styles.primaryAction}
                  aria-label={displayAction.label}
                >
                  {displayAction.label}
                </Link>
              </MagneticButton>
            ) : (
              <MagneticButton>
                <button
                  onClick={displayAction.onClick}
                  className={styles.primaryAction}
                  type="button"
                  aria-label={displayAction.label}
                >
                  {displayAction.label}
                </button>
              </MagneticButton>
            )
          )}

          {displaySecondary && (
            displaySecondary.href ? (
              <Link
                href={displaySecondary.href}
                className={styles.secondaryAction}
                aria-label={displaySecondary.label}
              >
                {displaySecondary.label}
              </Link>
            ) : (
              <button
                onClick={displaySecondary.onClick}
                className={styles.secondaryAction}
                type="button"
                aria-label={displaySecondary.label}
              >
                {displaySecondary.label}
              </button>
            )
          )}
        </div>
      )}
    </div>
  );
}