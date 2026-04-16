'use client';

/**
 * RippleEffect - Material Design inspired ripple on click
 * Adds expanding circle animation from click point
 * Can be wrapped around any clickable element
 */

import { useState, useCallback, useRef, useEffect } from 'react';
import styles from './RippleEffect.module.css';

export default function RippleEffect({
  children,
  color = 'rgba(255, 107, 157, 0.35)',
  duration = 600,
  disabled = false,
  className = '',
  as: Component = 'div',
  ...props
}) {
  const [ripples, setRipples] = useState([]);
  const containerRef = useRef(null);
  const nextKeyRef = useRef(0);

  // Check reduced motion preference
  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

  const addRipple = useCallback(
    (e) => {
      if (disabled || prefersReducedMotion) return;

      const container = containerRef.current;
      if (!container) return;

      const rect = container.getBoundingClientRect();

      // Calculate click position relative to container
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      // Calculate ripple size - should be large enough to fill the container
      const maxDim = Math.max(rect.width, rect.height);
      const size = maxDim * 2.5;

      const key = nextKeyRef.current++;

      const newRipple = {
        key,
        x: x - size / 2,
        y: y - size / 2,
        size,
      };

      setRipples((prev) => [...prev, newRipple]);

      // Remove ripple after animation completes
      setTimeout(() => {
        setRipples((prev) => prev.filter((r) => r.key !== key));
      }, duration + 100);
    },
    [disabled, duration, prefersReducedMotion]
  );

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      setRipples([]);
    };
  }, []);

  return (
    <Component
      ref={containerRef}
      className={`${styles.rippleContainer} ${className}`}
      onMouseDown={addRipple}
      {...props}
    >
      {children}

      {/* Ripple elements */}
      <span className={styles.rippleWrapper} aria-hidden="true">
        {ripples.map((ripple) => (
          <span
            key={ripple.key}
            className={styles.ripple}
            style={{
              left: ripple.x,
              top: ripple.y,
              width: ripple.size,
              height: ripple.size,
              backgroundColor: color,
              animationDuration: `${duration}ms`,
            }}
          />
        ))}
      </span>
    </Component>
  );
}

/**
 * useRipple hook - for adding ripple to any element
 */
export function useRipple(options = {}) {
  const {
    color = 'rgba(255, 107, 157, 0.35)',
    duration = 600,
    disabled = false,
  } = options;

  const containerRef = useRef(null);
  const [ripples, setRipples] = useState([]);
  const nextKeyRef = useRef(0);

  const triggerRipple = useCallback(
    (e) => {
      if (disabled) return;

      const container = containerRef.current;
      if (!container) return;

      const rect = container.getBoundingClientRect();
      const x = (e.clientX || e.touches?.[0]?.clientX || 0) - rect.left;
      const y = (e.clientY || e.touches?.[0]?.clientY || 0) - rect.top;

      const maxDim = Math.max(rect.width, rect.height);
      const size = maxDim * 2.5;
      const key = nextKeyRef.current++;

      setRipples((prev) => [
        ...prev,
        { key, x: x - size / 2, y: y - size / 2, size },
      ]);

      setTimeout(() => {
        setRipples((prev) => prev.filter((r) => r.key !== key));
      }, duration + 100);
    },
    [disabled, duration]
  );

  const rippleElements = (
    <span className={styles.rippleWrapper} aria-hidden="true">
      {ripples.map((ripple) => (
        <span
          key={ripple.key}
          className={styles.ripple}
          style={{
            left: ripple.x,
            top: ripple.y,
            width: ripple.size,
            height: ripple.size,
            backgroundColor: color,
            animationDuration: `${duration}ms`,
          }}
        />
      ))}
    </span>
  );

  return {
    containerRef,
    triggerRipple,
    rippleElements,
  };
}