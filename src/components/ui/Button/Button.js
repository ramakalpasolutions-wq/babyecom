/* ============================================
   Button Component
   Versatile button with multiple variants,
   sizes, loading state, and icon support.
   ============================================ */

'use client';

import { forwardRef } from 'react';
import { motion } from 'framer-motion';
import styles from './Button.module.css';

/**
 * @param {Object} props
 * @param {'primary'|'secondary'|'outline'|'ghost'|'gradient'|'danger'} props.variant
 * @param {'xs'|'sm'|'md'|'lg'|'xl'} props.size
 * @param {boolean} props.fullWidth
 * @param {boolean} props.loading
 * @param {boolean} props.disabled
 * @param {React.ReactNode} props.leftIcon
 * @param {React.ReactNode} props.rightIcon
 * @param {boolean} props.pill - Fully rounded
 * @param {string} props.className
 * @param {React.ReactNode} props.children
 */
const Button = forwardRef(function Button(
  {
    variant = 'primary',
    size = 'md',
    fullWidth = false,
    loading = false,
    disabled = false,
    leftIcon,
    rightIcon,
    pill = false,
    className = '',
    children,
    type = 'button',
    onClick,
    ...props
  },
  ref
) {
  const isDisabled = disabled || loading;

  return (
    <motion.button
      ref={ref}
      type={type}
      className={`
        ${styles.button}
        ${styles[variant] || styles.primary}
        ${styles[size] || styles.md}
        ${fullWidth ? styles.fullWidth : ''}
        ${pill ? styles.pill : ''}
        ${loading ? styles.loading : ''}
        ${isDisabled ? styles.disabled : ''}
        ${className}
      `.trim()}
      onClick={onClick}
      disabled={isDisabled}
      whileHover={!isDisabled ? { scale: 1.02 } : undefined}
      whileTap={!isDisabled ? { scale: 0.98 } : undefined}
      transition={{ duration: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
      data-cursor="pointer"
      aria-disabled={isDisabled}
      aria-busy={loading}
      {...props}
    >
      {/* Loading spinner */}
      {loading && (
        <span className={styles.spinner} aria-hidden="true">
          <svg viewBox="0 0 24 24" className={styles.spinnerSvg}>
            <circle
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="3"
              fill="none"
              strokeLinecap="round"
              strokeDasharray="60"
              strokeDashoffset="20"
            />
          </svg>
        </span>
      )}

      {/* Left icon */}
      {leftIcon && !loading && (
        <span className={styles.icon} aria-hidden="true">
          {leftIcon}
        </span>
      )}

      {/* Button text */}
      <span className={`${styles.text} ${loading ? styles.textHidden : ''}`}>
        {children}
      </span>

      {/* Right icon */}
      {rightIcon && !loading && (
        <span className={styles.icon} aria-hidden="true">
          {rightIcon}
        </span>
      )}
    </motion.button>
  );
});

export default Button;