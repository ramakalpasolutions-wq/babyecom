'use client';

/**
 * GlowEffect - Dynamic glow that follows cursor
 * Creates a radial gradient glow that tracks mouse position
 * Used on cards, sections, and interactive elements
 */

import { useRef, useCallback, useState, useEffect } from 'react';
import styles from './GlowEffect.module.css';

export default function GlowEffect({
  children,
  color = 'rgba(255, 107, 157, 0.15)',
  size = 300,
  blur = 80,
  disabled = false,
  className = '',
  borderGlow = false,
  borderColor = 'rgba(255, 107, 157, 0.3)',
  as: Component = 'div',
  ...props
}) {
  const containerRef = useRef(null);
  const glowRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  // Check for mobile / reduced motion
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(
        'ontouchstart' in window || window.matchMedia('(max-width: 768px)').matches
      );
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

  const handleMouseMove = useCallback(
    (e) => {
      if (disabled || isMobile || prefersReducedMotion) return;

      const container = containerRef.current;
      const glow = glowRef.current;
      if (!container || !glow) return;

      const rect = container.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      // Update glow position
      glow.style.left = `${x}px`;
      glow.style.top = `${y}px`;

      // Update border glow if enabled
      if (borderGlow) {
        container.style.setProperty('--glow-x', `${x}px`);
        container.style.setProperty('--glow-y', `${y}px`);
      }
    },
    [disabled, isMobile, prefersReducedMotion, borderGlow]
  );

  const handleMouseEnter = useCallback(() => {
    if (disabled || isMobile || prefersReducedMotion) return;
    setIsHovered(true);
  }, [disabled, isMobile, prefersReducedMotion]);

  const handleMouseLeave = useCallback(() => {
    setIsHovered(false);
  }, []);

  if (isMobile || prefersReducedMotion) {
    return (
      <Component className={className} {...props}>
        {children}
      </Component>
    );
  }

  return (
    <Component
      ref={containerRef}
      className={`${styles.glowContainer} ${borderGlow ? styles.borderGlow : ''} ${className}`}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{
        '--glow-border-color': borderColor,
      }}
      {...props}
    >
      {/* Glow element */}
      <span
        ref={glowRef}
        className={`${styles.glow} ${isHovered ? styles.glowActive : ''}`}
        style={{
          width: size,
          height: size,
          background: `radial-gradient(circle, ${color} 0%, transparent 70%)`,
          filter: `blur(${blur}px)`,
        }}
        aria-hidden="true"
      />

      {/* Content */}
      <span className={styles.glowContent}>{children}</span>
    </Component>
  );
}

/**
 * useGlowEffect hook - attach glow behavior to any element
 */
export function useGlowEffect(options = {}) {
  const { color = 'rgba(255, 107, 157, 0.15)', size = 300 } = options;

  const ref = useRef(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = useCallback(
    (e) => {
      if (!ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      setPosition({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      });
    },
    []
  );

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    el.addEventListener('mousemove', handleMouseMove);
    el.addEventListener('mouseenter', () => setIsHovered(true));
    el.addEventListener('mouseleave', () => setIsHovered(false));

    return () => {
      el.removeEventListener('mousemove', handleMouseMove);
      el.removeEventListener('mouseenter', () => setIsHovered(true));
      el.removeEventListener('mouseleave', () => setIsHovered(false));
    };
  }, [handleMouseMove]);

  const glowStyle = {
    position: 'absolute',
    left: position.x - size / 2,
    top: position.y - size / 2,
    width: size,
    height: size,
    borderRadius: '50%',
    background: `radial-gradient(circle, ${color} 0%, transparent 70%)`,
    pointerEvents: 'none',
    opacity: isHovered ? 1 : 0,
    transition: 'opacity 0.3s ease',
  };

  return { ref, glowStyle, isHovered, position };
}