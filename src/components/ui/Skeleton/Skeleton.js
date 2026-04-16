/* ============================================
   Skeleton Component
   Loading placeholder with shimmer animation.
   Multiple preset shapes for common use cases.
   ============================================ */

import styles from './Skeleton.module.css';

/**
 * @param {Object} props
 * @param {'text'|'title'|'avatar'|'thumbnail'|'card'|'button'|'custom'} props.variant
 * @param {string|number} props.width
 * @param {string|number} props.height
 * @param {string} props.borderRadius
 * @param {boolean} props.circle
 * @param {number} props.count - Number of skeleton lines
 * @param {string} props.className
 */
export default function Skeleton({
  variant = 'text',
  width,
  height,
  borderRadius,
  circle = false,
  count = 1,
  className = '',
  ...props
}) {
  // Preset dimensions based on variant
  const presets = {
    text: { width: '100%', height: '16px', borderRadius: '4px' },
    title: { width: '60%', height: '24px', borderRadius: '6px' },
    avatar: { width: '48px', height: '48px', borderRadius: '50%' },
    thumbnail: { width: '100%', height: '200px', borderRadius: '10px' },
    card: { width: '100%', height: '300px', borderRadius: '16px' },
    button: { width: '120px', height: '44px', borderRadius: '10px' },
    custom: { width: width || '100%', height: height || '20px', borderRadius: borderRadius || '6px' },
  };

  const preset = presets[variant] || presets.text;

  const style = {
    width: width || preset.width,
    height: height || preset.height,
    borderRadius: circle ? '50%' : (borderRadius || preset.borderRadius),
  };

  // Render multiple lines
  if (count > 1) {
    return (
      <div className={`${styles.container} ${className}`} aria-hidden="true" {...props}>
        {Array.from({ length: count }, (_, i) => (
          <div
            key={i}
            className={styles.skeleton}
            style={{
              ...style,
              // Last line is shorter
              width: i === count - 1 ? '70%' : style.width,
            }}
          />
        ))}
      </div>
    );
  }

  return (
    <div
      className={`${styles.skeleton} ${className}`}
      style={style}
      aria-hidden="true"
      role="presentation"
      {...props}
    />
  );
}

// ===== SKELETON COMPOSITIONS =====

/** Product card skeleton */
export function ProductCardSkeleton({ className = '' }) {
  return (
    <div className={`${styles.productCard} ${className}`} aria-hidden="true">
      <Skeleton variant="thumbnail" height="250px" />
      <div className={styles.productCardContent}>
        <Skeleton variant="text" width="40%" height="12px" />
        <Skeleton variant="title" width="80%" />
        <Skeleton variant="text" width="60%" height="14px" />
        <div className={styles.productCardFooter}>
          <Skeleton variant="custom" width="30%" height="20px" />
          <Skeleton variant="custom" width="80px" height="36px" borderRadius="8px" />
        </div>
      </div>
    </div>
  );
}

/** Text content skeleton */
export function TextBlockSkeleton({ lines = 3, className = '' }) {
  return (
    <div className={className} aria-hidden="true">
      <Skeleton variant="title" className="mb-3" />
      <Skeleton variant="text" count={lines} />
    </div>
  );
}