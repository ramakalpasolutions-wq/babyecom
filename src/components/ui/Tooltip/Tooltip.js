'use client';

/**
 * Tooltip - Animated tooltip on hover/focus
 * Supports multiple positions and arrow pointer
 * Auto-repositions to stay within viewport
 */

import { useState, useRef, useCallback, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { createPortal } from 'react-dom';
import styles from './Tooltip.module.css';

export default function Tooltip({
  children,
  content,
  position = 'top', // 'top' | 'bottom' | 'left' | 'right'
  align = 'center', // 'start' | 'center' | 'end'
  delay = 200,
  showArrow = true,
  maxWidth = 250,
  variant = 'dark', // 'dark' | 'light' | 'primary'
  disabled = false,
  className = '',
  triggerClassName = '',
  asChild = false,
  forceOpen,
}) {
  const [isVisible, setIsVisible] = useState(false);
  const [coords, setCoords] = useState({ top: 0, left: 0 });
  const [actualPosition, setActualPosition] = useState(position);
  const [mounted, setMounted] = useState(false);
  const triggerRef = useRef(null);
  const tooltipRef = useRef(null);
  const timeoutRef = useRef(null);

  useEffect(() => {
    setMounted(true);
    return () => setMounted(false);
  }, []);

  const show = forceOpen !== undefined ? forceOpen : isVisible;

  // Calculate tooltip position
  const calculatePosition = useCallback(() => {
    if (!triggerRef.current) return;

    const triggerRect = triggerRef.current.getBoundingClientRect();
    const scrollX = window.scrollX;
    const scrollY = window.scrollY;
    const gap = 10;

    let top = 0;
    let left = 0;
    let finalPosition = position;

    // Measure tooltip if available
    const tooltipWidth = tooltipRef.current?.offsetWidth || maxWidth;
    const tooltipHeight = tooltipRef.current?.offsetHeight || 40;

    // Calculate position
    switch (position) {
      case 'top':
        top = triggerRect.top + scrollY - tooltipHeight - gap;
        left = triggerRect.left + scrollX + triggerRect.width / 2;
        // Flip if not enough space above
        if (triggerRect.top < tooltipHeight + gap) {
          top = triggerRect.bottom + scrollY + gap;
          finalPosition = 'bottom';
        }
        break;

      case 'bottom':
        top = triggerRect.bottom + scrollY + gap;
        left = triggerRect.left + scrollX + triggerRect.width / 2;
        // Flip if not enough space below
        if (window.innerHeight - triggerRect.bottom < tooltipHeight + gap) {
          top = triggerRect.top + scrollY - tooltipHeight - gap;
          finalPosition = 'top';
        }
        break;

      case 'left':
        top = triggerRect.top + scrollY + triggerRect.height / 2;
        left = triggerRect.left + scrollX - gap;
        if (triggerRect.left < tooltipWidth + gap) {
          left = triggerRect.right + scrollX + gap;
          finalPosition = 'right';
        }
        break;

      case 'right':
        top = triggerRect.top + scrollY + triggerRect.height / 2;
        left = triggerRect.right + scrollX + gap;
        if (window.innerWidth - triggerRect.right < tooltipWidth + gap) {
          left = triggerRect.left + scrollX - gap;
          finalPosition = 'left';
        }
        break;
    }

    // Handle alignment
    if (finalPosition === 'top' || finalPosition === 'bottom') {
      switch (align) {
        case 'start':
          left = triggerRect.left + scrollX;
          break;
        case 'end':
          left = triggerRect.right + scrollX;
          break;
        // 'center' is default
      }
    }

    setActualPosition(finalPosition);
    setCoords({ top, left });
  }, [position, align, maxWidth]);

  // Show tooltip
  const handleShow = useCallback(() => {
    if (disabled) return;
    timeoutRef.current = setTimeout(() => {
      calculatePosition();
      setIsVisible(true);
    }, delay);
  }, [delay, disabled, calculatePosition]);

  // Hide tooltip
  const handleHide = useCallback(() => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    setIsVisible(false);
  }, []);

  // Cleanup
  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  // Recalculate on scroll/resize
  useEffect(() => {
    if (!show) return;

    const handleUpdate = () => calculatePosition();
    window.addEventListener('scroll', handleUpdate, true);
    window.addEventListener('resize', handleUpdate);

    return () => {
      window.removeEventListener('scroll', handleUpdate, true);
      window.removeEventListener('resize', handleUpdate);
    };
  }, [show, calculatePosition]);

  // Animation variants based on position
  const getAnimationVariants = useMemo(() => {
    const offset = 8;
    const origins = {
      top: { y: offset, opacity: 0, scale: 0.95 },
      bottom: { y: -offset, opacity: 0, scale: 0.95 },
      left: { x: offset, opacity: 0, scale: 0.95 },
      right: { x: -offset, opacity: 0, scale: 0.95 },
    };

    return {
      initial: origins[actualPosition] || origins.top,
      animate: { x: 0, y: 0, opacity: 1, scale: 1 },
      exit: origins[actualPosition] || origins.top,
    };
  }, [actualPosition]);

  // Transform origin based on position
  const transformOrigin = useMemo(() => {
    const origins = {
      top: 'center bottom',
      bottom: 'center top',
      left: 'right center',
      right: 'left center',
    };
    return origins[actualPosition] || 'center bottom';
  }, [actualPosition]);

  if (!content || disabled) {
    return asChild ? children : <span className={triggerClassName}>{children}</span>;
  }

  const tooltipElement = mounted && show && (
    <AnimatePresence>
      <motion.div
        ref={tooltipRef}
        className={`${styles.tooltip} ${styles[variant]} ${styles[actualPosition]} ${className}`}
        style={{
          position: 'absolute',
          top: coords.top,
          left: coords.left,
          maxWidth,
          transformOrigin,
          zIndex: 10000,
        }}
        {...getAnimationVariants}
        transition={{ duration: 0.15, ease: [0.16, 1, 0.3, 1] }}
        role="tooltip"
      >
        {/* Arrow */}
        {showArrow && (
          <span
            className={`${styles.arrow} ${styles[`arrow_${actualPosition}`]}`}
          />
        )}

        {/* Content */}
        <span className={styles.tooltipContent}>
          {content}
        </span>
      </motion.div>
    </AnimatePresence>
  );

  return (
    <>
      {/* Trigger */}
      <span
        ref={triggerRef}
        className={`${styles.trigger} ${triggerClassName}`}
        onMouseEnter={handleShow}
        onMouseLeave={handleHide}
        onFocus={handleShow}
        onBlur={handleHide}
        aria-describedby={show ? 'tooltip' : undefined}
      >
        {children}
      </span>

      {/* Portal tooltip */}
      {mounted && show && createPortal(tooltipElement, document.body)}
    </>
  );
}