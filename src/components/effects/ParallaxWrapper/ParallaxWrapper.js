/* ============================================
   ParallaxWrapper Component
   Creates parallax scrolling effect on children.
   Uses Framer Motion useScroll + useTransform.
   Reduced effect on mobile.
   ============================================ */

'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { usePrefersReducedMotion } from '@/hooks/useMediaQuery';
import useMediaQuery from '@/hooks/useMediaQuery';

/**
 * @param {Object} props
 * @param {React.ReactNode} props.children
 * @param {number} props.speed - Parallax speed (0-1). Higher = more movement.
 * @param {'vertical'|'horizontal'} props.direction
 * @param {string} props.className
 * @param {boolean} props.reverse - Reverse parallax direction
 * @param {number} props.scale - Optional scale effect (e.g., 1.1)
 * @param {number} props.rotate - Optional rotation in degrees
 * @param {number} props.opacity - Optional opacity range [start, end]
 */
export default function ParallaxWrapper({
  children,
  speed = 0.3,
  direction = 'vertical',
  className = '',
  reverse = false,
  scale,
  rotate,
  opacity,
  ...props
}) {
  const ref = useRef(null);
  const prefersReducedMotion = usePrefersReducedMotion();
  const isMobile = useMediaQuery('(max-width: 767px)');

  // Adjust speed for mobile (50% reduction)
  const adjustedSpeed = isMobile ? speed * 0.5 : speed;

  // Set up scroll tracking
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  // Calculate parallax range
  const range = adjustedSpeed * 100;
  const multiplier = reverse ? 1 : -1;

  // Create transforms
  const y = useTransform(
    scrollYProgress,
    [0, 1],
    direction === 'vertical' ? [range * multiplier, -range * multiplier] : [0, 0]
  );

  const x = useTransform(
    scrollYProgress,
    [0, 1],
    direction === 'horizontal' ? [range * multiplier, -range * multiplier] : [0, 0]
  );

  // Optional scale transform
  const scaleValue = scale
    ? useTransform(scrollYProgress, [0, 0.5, 1], [1, scale, 1])
    : undefined;

  // Optional rotation
  const rotateValue = rotate
    ? useTransform(scrollYProgress, [0, 1], [0, rotate])
    : undefined;

  // Optional opacity
  const opacityValue = opacity
    ? useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [opacity[0] ?? 0, 1, 1, opacity[1] ?? 0])
    : undefined;

  // If reduced motion, render without parallax
  if (prefersReducedMotion) {
    return (
      <div ref={ref} className={className} {...props}>
        {children}
      </div>
    );
  }

  return (
    <div ref={ref} className={className} style={{ overflow: 'hidden' }} {...props}>
      <motion.div
        style={{
          y,
          x,
          scale: scaleValue,
          rotate: rotateValue,
          opacity: opacityValue,
          willChange: 'transform',
        }}
      >
        {children}
      </motion.div>
    </div>
  );
}