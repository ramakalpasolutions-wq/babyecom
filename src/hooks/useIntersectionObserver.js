/* ============================================
   Hook: useIntersectionObserver
   Observes element visibility with configurable
   threshold and root margin. Used for reveal
   animations and lazy loading.
   ============================================ */

'use client';

import { useState, useEffect, useRef, useCallback } from 'react';

/**
 * @param {Object} options
 * @param {number} options.threshold - 0-1 visibility threshold
 * @param {string} options.rootMargin - CSS margin around root
 * @param {boolean} options.triggerOnce - Only trigger once
 * @param {boolean} options.enabled - Enable/disable observer
 * @returns {{ ref, isIntersecting, entry, hasBeenVisible }}
 */
export default function useIntersectionObserver({
  threshold = 0.2,
  rootMargin = '0px 0px -50px 0px',
  triggerOnce = true,
  enabled = true,
} = {}) {
  const [isIntersecting, setIsIntersecting] = useState(false);
  const [hasBeenVisible, setHasBeenVisible] = useState(false);
  const [entry, setEntry] = useState(null);

  const elementRef = useRef(null);
  const observerRef = useRef(null);

  const setRef = useCallback((node) => {
    elementRef.current = node;
  }, []);

  useEffect(() => {
    if (!enabled || !elementRef.current) return;

    // Cleanup previous observer
    if (observerRef.current) {
      observerRef.current.disconnect();
    }

    // Check for IntersectionObserver support
    if (typeof IntersectionObserver === 'undefined') {
      // Fallback: assume visible
      setIsIntersecting(true);
      setHasBeenVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        const isVisible = entry.isIntersecting;

        setIsIntersecting(isVisible);
        setEntry(entry);

        if (isVisible) {
          setHasBeenVisible(true);

          // Unobserve if triggerOnce
          if (triggerOnce && elementRef.current) {
            observer.unobserve(elementRef.current);
          }
        }
      },
      {
        threshold,
        rootMargin,
      }
    );

    observer.observe(elementRef.current);
    observerRef.current = observer;

    return () => {
      observer.disconnect();
    };
  }, [threshold, rootMargin, triggerOnce, enabled]);

  return {
    ref: setRef,
    isIntersecting,
    hasBeenVisible,
    entry,
  };
}