/* ============================================
   TextReveal Component
   Animated text reveal effects:
   - Character-by-character stagger
   - Word-by-word stagger
   - Clip-path reveal
   - Gradient text reveal
   ============================================ */

'use client';

import { useMemo } from 'react';
import { motion } from 'framer-motion';
import useIntersectionObserver from '@/hooks/useIntersectionObserver';
import { usePrefersReducedMotion } from '@/hooks/useMediaQuery';
import {
  textRevealContainer,
  textRevealCharacter,
  wordRevealContainer,
  wordRevealWord,
  clipReveal,
  easing,
} from '@/lib/animations';

/**
 * @param {Object} props
 * @param {string} props.text - Text to reveal
 * @param {'character'|'word'|'clip'|'gradient'|'line'} props.type - Reveal type
 * @param {string} props.as - HTML element ('h1','h2','p', etc.)
 * @param {string} props.className
 * @param {number} props.delay
 * @param {boolean} props.triggerOnce
 */
export default function TextReveal({
  text,
  type = 'word',
  as = 'p',
  className = '',
  delay = 0,
  triggerOnce = true,
  threshold = 0.3,
  ...props
}) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const { ref, hasBeenVisible } = useIntersectionObserver({
    threshold,
    triggerOnce,
    enabled: !prefersReducedMotion,
  });

  // Split text into characters or words
  const parts = useMemo(() => {
    if (type === 'character') {
      return text.split('').map((char, i) => ({
        key: `${char}-${i}`,
        content: char === ' ' ? '\u00A0' : char,
      }));
    }
    if (type === 'word') {
      return text.split(' ').map((word, i) => ({
        key: `${word}-${i}`,
        content: word,
      }));
    }
    return [{ key: 'full', content: text }];
  }, [text, type]);

  // Return plain text for reduced motion
  if (prefersReducedMotion) {
    const Component = as;
    return (
      <Component className={className} {...props}>
        {text}
      </Component>
    );
  }

  const MotionTag = motion[as] || motion.p;

  // Character-by-character reveal
  if (type === 'character') {
    return (
      <MotionTag
        ref={ref}
        className={className}
        variants={textRevealContainer}
        initial="hidden"
        animate={hasBeenVisible ? 'visible' : 'hidden'}
        aria-label={text}
        style={{ display: 'flex', flexWrap: 'wrap' }}
        {...props}
      >
        {parts.map((part) => (
          <motion.span
            key={part.key}
            variants={textRevealCharacter}
            style={{
              display: 'inline-block',
              transformOrigin: 'bottom',
            }}
            aria-hidden="true"
          >
            {part.content}
          </motion.span>
        ))}
      </MotionTag>
    );
  }

  // Word-by-word reveal
  if (type === 'word') {
    return (
      <MotionTag
        ref={ref}
        className={className}
        variants={wordRevealContainer}
        initial="hidden"
        animate={hasBeenVisible ? 'visible' : 'hidden'}
        aria-label={text}
        style={{ display: 'flex', flexWrap: 'wrap', gap: '0.3em' }}
        {...props}
      >
        {parts.map((part) => (
          <motion.span
            key={part.key}
            variants={wordRevealWord}
            style={{ display: 'inline-block' }}
            aria-hidden="true"
          >
            {part.content}
          </motion.span>
        ))}
      </MotionTag>
    );
  }

  // Clip-path reveal
  if (type === 'clip') {
    const clipVariant = clipReveal('left');
    return (
      <MotionTag
        ref={ref}
        className={className}
        variants={clipVariant}
        initial="hidden"
        animate={hasBeenVisible ? 'visible' : 'hidden'}
        {...props}
      >
        {text}
      </MotionTag>
    );
  }

  // Gradient reveal (text appears with gradient sweep)
  if (type === 'gradient') {
    return (
      <MotionTag
        ref={ref}
        className={className}
        initial={{
          backgroundSize: '0% 100%',
          opacity: 0.3,
        }}
        animate={
          hasBeenVisible
            ? {
                backgroundSize: '100% 100%',
                opacity: 1,
                transition: {
                  duration: 1.2,
                  ease: easing.smooth,
                  delay,
                },
              }
            : {}
        }
        style={{
          background: `linear-gradient(90deg, var(--color-text-primary) 50%, var(--color-text-light) 50%)`,
          backgroundRepeat: 'no-repeat',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
        }}
        {...props}
      >
        {text}
      </MotionTag>
    );
  }

  // Line reveal (simple fade up per line)
  return (
    <MotionTag
      ref={ref}
      className={className}
      initial={{ opacity: 0, y: 30 }}
      animate={
        hasBeenVisible
          ? {
              opacity: 1,
              y: 0,
              transition: {
                duration: 0.8,
                ease: easing.smooth,
                delay,
              },
            }
          : {}
      }
      {...props}
    >
      {text}
    </MotionTag>
  );
}