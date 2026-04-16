/* ============================================
   FloatingElements Component
   Decorative floating elements with parallax
   movement. Used for section backgrounds.
   ============================================ */

'use client';

import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { usePrefersReducedMotion } from '@/hooks/useMediaQuery';

// Default decorative items
const defaultElements = [
  { emoji: '⭐', size: 24 },
  { emoji: '💕', size: 20 },
  { emoji: '🎀', size: 22 },
  { emoji: '✨', size: 18 },
  { emoji: '🌸', size: 26 },
  { emoji: '🍼', size: 20 },
  { emoji: '🧸', size: 24 },
];

/**
 * @param {Object} props
 * @param {Array} props.items - Array of { emoji, size } objects
 * @param {number} props.count - Number of elements (if using defaults)
 * @param {string} props.className
 * @param {number} props.opacity - Element opacity
 * @param {boolean} props.mouseFollow - Follow mouse position
 */
export default function FloatingElements({
  items,
  count = 5,
  className = '',
  opacity = 0.2,
}) {
  const prefersReducedMotion = usePrefersReducedMotion();

  // Generate random positions for elements
  const elements = useMemo(() => {
    const sourceItems = items || defaultElements;
    const selectedItems = [];

    for (let i = 0; i < count; i++) {
      const item = sourceItems[i % sourceItems.length];
      selectedItems.push({
        ...item,
        id: `float-${i}`,
        // Random positions (percentage)
        x: Math.random() * 90 + 5,
        y: Math.random() * 90 + 5,
        // Random animation params
        duration: 4 + Math.random() * 4,
        delay: Math.random() * 3,
        moveRange: 15 + Math.random() * 20,
        rotation: Math.random() * 360,
      });
    }

    return selectedItems;
  }, [items, count]);

  // Don't animate for reduced motion
  if (prefersReducedMotion) {
    return (
      <div
        className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}
        aria-hidden="true"
      >
        {elements.map((el) => (
          <span
            key={el.id}
            className="absolute"
            style={{
              left: `${el.x}%`,
              top: `${el.y}%`,
              fontSize: `${el.size}px`,
              opacity,
            }}
          >
            {el.emoji}
          </span>
        ))}
      </div>
    );
  }

  return (
    <div
      className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}
      aria-hidden="true"
    >
      {elements.map((el) => (
        <motion.span
          key={el.id}
          className="absolute"
          style={{
            left: `${el.x}%`,
            top: `${el.y}%`,
            fontSize: `${el.size}px`,
            opacity,
          }}
          animate={{
            y: [-el.moveRange / 2, el.moveRange / 2, -el.moveRange / 2],
            x: [
              -el.moveRange / 3,
              el.moveRange / 3,
              -el.moveRange / 3,
            ],
            rotate: [el.rotation, el.rotation + 15, el.rotation],
          }}
          transition={{
            duration: el.duration,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: el.delay,
          }}
        >
          {el.emoji}
        </motion.span>
      ))}
    </div>
  );
}