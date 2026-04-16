/* ============================================
   SmoothLoader Component
   Multi-phase loading animation:
   Phase 1: Logo animation + baby icons
   Phase 2: Progress bar with messages
   Phase 3: Slide up reveal with bounce
   ============================================ */

'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { usePrefersReducedMotion } from '@/hooks/useMediaQuery';
import useLockBodyScroll from '@/hooks/useLockBodyScroll';
import styles from './SmoothLoader.module.css';

// Rotating messages during loading
const loadingMessages = [
  'Preparing adorable finds...',
  'Loading baby magic ✨',
  'Getting things cozy...',
  'Almost there, little one!',
  'Unwrapping happiness...',
];

export default function SmoothLoader() {
  const [isLoading, setIsLoading] = useState(true);
  const [progress, setProgress] = useState(0);
  const [messageIndex, setMessageIndex] = useState(0);
  const [phase, setPhase] = useState(1); // 1: logo, 2: progress, 3: exit

  const prefersReducedMotion = usePrefersReducedMotion();
  const progressInterval = useRef(null);
  const messageInterval = useRef(null);

  // Lock body scroll during loading
  useLockBodyScroll(isLoading);

  // Skip loader for reduced motion
  useEffect(() => {
    if (prefersReducedMotion) {
      setIsLoading(false);
      return;
    }
  }, [prefersReducedMotion]);

  // Progress simulation
  useEffect(() => {
    if (!isLoading || prefersReducedMotion) return;

    // Phase 1: Logo animation (0-800ms)
    const phase1Timer = setTimeout(() => {
      setPhase(2);
    }, 800);

    // Phase 2: Progress bar (800ms-2500ms)
    const phase2Timer = setTimeout(() => {
      progressInterval.current = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            clearInterval(progressInterval.current);
            return 100;
          }
          // Accelerating progress
          const increment = prev < 70 ? 3 : prev < 90 ? 2 : 1;
          return Math.min(prev + increment, 100);
        });
      }, 30);
    }, 900);

    // Rotate messages
    messageInterval.current = setInterval(() => {
      setMessageIndex((prev) => (prev + 1) % loadingMessages.length);
    }, 600);

    // Phase 3: Exit (after progress completes)
    const phase3Timer = setTimeout(() => {
      setPhase(3);
    }, 2600);

    // Remove loader
    const hideTimer = setTimeout(() => {
      setIsLoading(false);
    }, 3200);

    return () => {
      clearTimeout(phase1Timer);
      clearTimeout(phase2Timer);
      clearTimeout(phase3Timer);
      clearTimeout(hideTimer);
      clearInterval(progressInterval.current);
      clearInterval(messageInterval.current);
    };
  }, [isLoading, prefersReducedMotion]);

  // Loader exit variants
  const loaderVariants = {
    visible: { y: 0 },
    exit: {
      y: '-100%',
      transition: {
        duration: 0.8,
        ease: [0.76, 0, 0.24, 1],
      },
    },
  };

  if (!isLoading) return null;

  return (
    <AnimatePresence mode="wait">
      {isLoading && (
        <motion.div
          key="loader"
          className={styles.loader}
          variants={loaderVariants}
          initial="visible"
          animate={phase === 3 ? 'exit' : 'visible'}
          exit="exit"
          aria-label="Loading BabyBliss"
          role="progressbar"
          aria-valuenow={progress}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <div className={styles.content}>
            {/* Logo / Brand */}
            <motion.div
              className={styles.logoWrapper}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{
                opacity: 1,
                scale: 1,
                transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
              }}
            >
              {/* Baby icon */}
              <div className={styles.logoIcon}>
                <span className={styles.babyEmoji} role="img" aria-hidden="true">
                  👶
                </span>
              </div>

              {/* Brand name */}
              <h1 className={styles.brandName}>
                <span className={styles.brandBaby}>Baby</span>
                <span className={styles.brandBliss}>Bliss</span>
              </h1>
            </motion.div>

            {/* Progress section */}
            {phase >= 2 && (
              <motion.div
                className={styles.progressSection}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
              >
                {/* Progress bar */}
                <div className={styles.progressTrack}>
                  <motion.div
                    className={styles.progressFill}
                    initial={{ width: '0%' }}
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 0.1, ease: 'linear' }}
                  />
                  {/* Baby footstep icons along progress */}
                  <div
                    className={styles.progressIcon}
                    style={{ left: `${Math.min(progress, 95)}%` }}
                  >
                    👣
                  </div>
                </div>

                {/* Percentage */}
                <div className={styles.progressInfo}>
                  <span className={styles.percentage}>{progress}%</span>
                  <span className={styles.message}>
                    {loadingMessages[messageIndex]}
                  </span>
                </div>
              </motion.div>
            )}

            {/* Decorative floating elements */}
            <div className={styles.decorElements} aria-hidden="true">
              <span className={`${styles.floatingItem} ${styles.item1}`}>⭐</span>
              <span className={`${styles.floatingItem} ${styles.item2}`}>🍼</span>
              <span className={`${styles.floatingItem} ${styles.item3}`}>🧸</span>
              <span className={`${styles.floatingItem} ${styles.item4}`}>🎀</span>
              <span className={`${styles.floatingItem} ${styles.item5}`}>💕</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}