'use client';

/**
 * SplitText - Splits text into characters/words for individual animation
 * Each character or word can be animated independently
 * Supports multiple animation presets
 */

import { useMemo, useRef, useEffect, useState } from 'react';
import { motion, useInView, useAnimation } from 'framer-motion';
import styles from './SplitText.module.css';

// Animation presets for split text
const animations = {
  fadeUp: {
    hidden: { opacity: 0, y: 30 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.03,
        duration: 0.5,
        ease: [0.16, 1, 0.3, 1],
      },
    }),
  },

  fadeDown: {
    hidden: { opacity: 0, y: -30 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.03,
        duration: 0.5,
        ease: [0.16, 1, 0.3, 1],
      },
    }),
  },

  wave: {
    hidden: { opacity: 0, y: 40 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.05,
        duration: 0.6,
        ease: [0.33, 1, 0.68, 1],
        type: 'spring',
        stiffness: 100,
        damping: 12,
      },
    }),
  },

  bounceIn: {
    hidden: { opacity: 0, scale: 0.3, y: 20 },
    visible: (i) => ({
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        delay: i * 0.04,
        duration: 0.5,
        type: 'spring',
        stiffness: 200,
        damping: 15,
      },
    }),
  },

  typewriter: {
    hidden: { opacity: 0, x: -5 },
    visible: (i) => ({
      opacity: 1,
      x: 0,
      transition: {
        delay: i * 0.05,
        duration: 0.1,
      },
    }),
  },

  rotateIn: {
    hidden: { opacity: 0, rotateX: -90 },
    visible: (i) => ({
      opacity: 1,
      rotateX: 0,
      transition: {
        delay: i * 0.04,
        duration: 0.6,
        ease: [0.16, 1, 0.3, 1],
      },
    }),
  },

  flipIn: {
    hidden: { opacity: 0, rotateY: 90, scale: 0.5 },
    visible: (i) => ({
      opacity: 1,
      rotateY: 0,
      scale: 1,
      transition: {
        delay: i * 0.05,
        duration: 0.7,
        ease: [0.16, 1, 0.3, 1],
      },
    }),
  },

  slideIn: {
    hidden: { opacity: 0, x: -20, filter: 'blur(8px)' },
    visible: (i) => ({
      opacity: 1,
      x: 0,
      filter: 'blur(0px)',
      transition: {
        delay: i * 0.03,
        duration: 0.5,
        ease: [0.16, 1, 0.3, 1],
      },
    }),
  },

  scaleUp: {
    hidden: { opacity: 0, scale: 0 },
    visible: (i) => ({
      opacity: 1,
      scale: 1,
      transition: {
        delay: i * 0.03,
        duration: 0.4,
        type: 'spring',
        stiffness: 300,
        damping: 20,
      },
    }),
  },

  glitch: {
    hidden: { opacity: 0, x: 0, skewX: 0 },
    visible: (i) => ({
      opacity: 1,
      x: [0, -3, 5, -2, 0],
      skewX: [0, -5, 3, -2, 0],
      transition: {
        delay: i * 0.03,
        duration: 0.4,
        ease: 'easeOut',
      },
    }),
  },
};

export default function SplitText({
  children,
  type = 'chars', // 'chars' | 'words' | 'lines'
  animation = 'fadeUp',
  as: Component = 'span',
  className = '',
  style = {},
  delay = 0,
  stagger = 0.03,
  triggerOnce = true,
  threshold = 0.3,
  tag = 'span',
  charClassName = '',
  wordClassName = '',
  lineClassName = '',
  onAnimationComplete,
  playOnMount = false,
  ...props
}) {
  const ref = useRef(null);
  const controls = useAnimation();
  const isInView = useInView(ref, {
    once: triggerOnce,
    amount: threshold,
  });
  const [hasPlayed, setHasPlayed] = useState(false);

  // Get animation variant
  const animationVariant = typeof animation === 'string'
    ? animations[animation] || animations.fadeUp
    : animation;

  // Modify stagger in animation
  const getVariant = useMemo(() => {
    return {
      hidden: animationVariant.hidden,
      visible: (i) => {
        const base = typeof animationVariant.visible === 'function'
          ? animationVariant.visible(i)
          : animationVariant.visible;

        return {
          ...base,
          transition: {
            ...base.transition,
            delay: (base.transition?.delay || i * stagger) + delay,
          },
        };
      },
    };
  }, [animationVariant, stagger, delay]);

  // Split text into parts
  const parts = useMemo(() => {
    if (typeof children !== 'string') return [];

    switch (type) {
      case 'chars':
        return children.split('').map((char, i) => ({
          content: char === ' ' ? '\u00A0' : char,
          key: `char-${i}`,
          isSpace: char === ' ',
        }));

      case 'words':
        return children.split(' ').map((word, i) => ({
          content: word,
          key: `word-${i}`,
          isSpace: false,
        }));

      case 'lines':
        return children.split('\n').map((line, i) => ({
          content: line.trim(),
          key: `line-${i}`,
          isSpace: false,
        }));

      default:
        return [];
    }
  }, [children, type]);

  // Trigger animation when in view
  useEffect(() => {
    if ((isInView || playOnMount) && !hasPlayed) {
      controls.start('visible');
      setHasPlayed(true);
    } else if (!isInView && !triggerOnce && hasPlayed) {
      controls.start('hidden');
      setHasPlayed(false);
    }
  }, [isInView, controls, hasPlayed, triggerOnce, playOnMount]);

  // Check for reduced motion
  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

  if (prefersReducedMotion) {
    return (
      <Component className={className} style={style} {...props}>
        {children}
      </Component>
    );
  }

  const Tag = tag;

  return (
    <Component
      ref={ref}
      className={`${styles.splitText} ${className}`}
      style={{ ...style, perspective: '1000px' }}
      aria-label={typeof children === 'string' ? children : undefined}
      {...props}
    >
      {type === 'chars' && (
        <>
          {/* Group chars by word for proper wrapping */}
          {children.split(' ').map((word, wordIndex) => (
            <span
              key={`word-${wordIndex}`}
              className={`${styles.word} ${wordClassName}`}
              style={{ display: 'inline-block' }}
            >
              {word.split('').map((char, charIndex) => {
                // Calculate global index for stagger
                const globalIndex =
                  children.split(' ').slice(0, wordIndex).join(' ').length +
                  (wordIndex > 0 ? 1 : 0) +
                  charIndex;

                return (
                  <motion.span
                    key={`char-${wordIndex}-${charIndex}`}
                    className={`${styles.char} ${charClassName}`}
                    custom={globalIndex}
                    variants={getVariant}
                    initial="hidden"
                    animate={controls}
                    style={{
                      display: 'inline-block',
                      transformOrigin: 'center bottom',
                      willChange: 'transform, opacity',
                    }}
                  >
                    {char}
                  </motion.span>
                );
              })}
              {/* Add space between words */}
              {wordIndex < children.split(' ').length - 1 && (
                <span className={styles.space}>&nbsp;</span>
              )}
            </span>
          ))}
        </>
      )}

      {type === 'words' && (
        <>
          {parts.map((part, index) => (
            <motion.span
              key={part.key}
              className={`${styles.word} ${wordClassName}`}
              custom={index}
              variants={getVariant}
              initial="hidden"
              animate={controls}
              style={{
                display: 'inline-block',
                marginRight: '0.25em',
                willChange: 'transform, opacity',
              }}
              onAnimationComplete={
                index === parts.length - 1 ? onAnimationComplete : undefined
              }
            >
              {part.content}
            </motion.span>
          ))}
        </>
      )}

      {type === 'lines' && (
        <>
          {parts.map((part, index) => (
            <motion.span
              key={part.key}
              className={`${styles.line} ${lineClassName}`}
              custom={index}
              variants={getVariant}
              initial="hidden"
              animate={controls}
              style={{
                display: 'block',
                willChange: 'transform, opacity',
              }}
              onAnimationComplete={
                index === parts.length - 1 ? onAnimationComplete : undefined
              }
            >
              {part.content}
            </motion.span>
          ))}
        </>
      )}
    </Component>
  );
}

/**
 * Highlight - Animated text highlight/underline
 */
export function AnimatedHighlight({
  children,
  color = 'rgba(255, 107, 157, 0.2)',
  delay = 0,
  className = '',
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });

  return (
    <span ref={ref} className={`${styles.highlight} ${className}`}>
      {children}
      <motion.span
        className={styles.highlightBg}
        style={{ backgroundColor: color }}
        initial={{ scaleX: 0 }}
        animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
        transition={{
          delay,
          duration: 0.6,
          ease: [0.16, 1, 0.3, 1],
        }}
      />
    </span>
  );
}