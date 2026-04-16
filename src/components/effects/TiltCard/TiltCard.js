/* ============================================
   TiltCard Component
   3D tilt effect following cursor position.
   - perspective(1000px)
   - Max 10deg rotation
   - Glare overlay
   - Shadow moves opposite to tilt
   ============================================ */

'use client';

import { useRef, useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import { usePrefersReducedMotion, useIsTouchDevice } from '@/hooks/useMediaQuery';
import styles from './TiltCard.module.css';

/**
 * @param {Object} props
 * @param {React.ReactNode} props.children
 * @param {number} props.maxTilt - Maximum tilt angle in degrees
 * @param {boolean} props.glare - Enable glare overlay
 * @param {number} props.scale - Scale on hover
 * @param {string} props.className
 * @param {boolean} props.flip - Enable 3D flip on hover
 * @param {React.ReactNode} props.flipContent - Content for flip back
 */
export default function TiltCard({
  children,
  maxTilt = 10,
  glare = true,
  scale = 1.02,
  className = '',
  flip = false,
  flipContent = null,
  ...props
}) {
  const cardRef = useRef(null);
  const [tiltStyle, setTiltStyle] = useState({
    rotateX: 0,
    rotateY: 0,
    scale: 1,
  });
  const [glareStyle, setGlareStyle] = useState({
    x: 50,
    y: 50,
    opacity: 0,
  });
  const [isFlipped, setIsFlipped] = useState(false);

  const prefersReducedMotion = usePrefersReducedMotion();
  const isTouchDevice = useIsTouchDevice();

  // Calculate tilt based on mouse position
  const handleMouseMove = useCallback(
    (e) => {
      if (prefersReducedMotion || isTouchDevice) return;
      if (!cardRef.current) return;

      const rect = cardRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      // Normalize mouse position (-1 to 1)
      const mouseX = (e.clientX - centerX) / (rect.width / 2);
      const mouseY = (e.clientY - centerY) / (rect.height / 2);

      // Clamp values
      const clampedX = Math.max(-1, Math.min(1, mouseX));
      const clampedY = Math.max(-1, Math.min(1, mouseY));

      setTiltStyle({
        rotateX: -clampedY * maxTilt,
        rotateY: clampedX * maxTilt,
        scale,
      });

      // Update glare position
      if (glare) {
        setGlareStyle({
          x: ((clampedX + 1) / 2) * 100,
          y: ((clampedY + 1) / 2) * 100,
          opacity: 0.15,
        });
      }
    },
    [maxTilt, scale, glare, prefersReducedMotion, isTouchDevice]
  );

  // Reset tilt on mouse leave
  const handleMouseLeave = useCallback(() => {
    setTiltStyle({ rotateX: 0, rotateY: 0, scale: 1 });
    setGlareStyle({ x: 50, y: 50, opacity: 0 });
  }, []);

  // Handle flip
  const handleClick = useCallback(() => {
    if (flip) {
      setIsFlipped((prev) => !prev);
    }
  }, [flip]);

  // No tilt on reduced motion or touch
  if (prefersReducedMotion || isTouchDevice) {
    return (
      <div className={`${styles.tiltCard} ${className}`} {...props}>
        {children}
      </div>
    );
  }

  // Calculate opposite shadow
  const shadowX = -tiltStyle.rotateY * 1.5;
  const shadowY = tiltStyle.rotateX * 1.5;

  return (
    <div className={styles.perspective} {...props}>
      <motion.div
        ref={cardRef}
        className={`${styles.tiltCard} ${className} ${flip ? styles.flippable : ''}`}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onClick={handleClick}
        animate={{
          rotateX: flip && isFlipped ? 180 : tiltStyle.rotateX,
          rotateY: flip && isFlipped ? 180 : tiltStyle.rotateY,
          scale: tiltStyle.scale,
        }}
        transition={{
          type: 'spring',
          stiffness: 300,
          damping: 20,
          mass: 0.5,
        }}
        style={{
          boxShadow: `${shadowX}px ${shadowY}px 30px rgba(0, 0, 0, 0.1)`,
          transformStyle: flip ? 'preserve-3d' : 'flat',
        }}
      >
        {/* Front face */}
        <div className={`${styles.face} ${styles.front}`}>
          {children}
        </div>

        {/* Back face (for flip) */}
        {flip && flipContent && (
          <div className={`${styles.face} ${styles.back}`}>
            {flipContent}
          </div>
        )}

        {/* Glare overlay */}
        {glare && (
          <div
            className={styles.glare}
            style={{
              background: `radial-gradient(circle at ${glareStyle.x}% ${glareStyle.y}%, rgba(255,255,255,${glareStyle.opacity}) 0%, transparent 60%)`,
            }}
          />
        )}
      </motion.div>
    </div>
  );
}