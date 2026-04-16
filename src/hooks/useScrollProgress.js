/* ============================================
   Hook: useScrollProgress
   Tracks overall page scroll progress (0 to 1)
   and provides direction information
   ============================================ */

'use client';

import { useState, useEffect, useCallback, useRef } from 'react';

/**
 * @returns {{ progress, direction, scrollY, isScrolling }}
 * progress: 0-1 representing scroll position
 * direction: 'up' | 'down' | null
 * scrollY: raw scroll position
 * isScrolling: boolean
 */
export default function useScrollProgress() {
  const [progress, setProgress] = useState(0);
  const [direction, setDirection] = useState(null);
  const [scrollY, setScrollY] = useState(0);
  const [isScrolling, setIsScrolling] = useState(false);

  const prevScrollY = useRef(0);
  const scrollTimeout = useRef(null);
  const ticking = useRef(false);

  const updateScroll = useCallback(() => {
    const currentScrollY = window.scrollY || window.pageYOffset;
    const documentHeight = document.documentElement.scrollHeight;
    const viewportHeight = window.innerHeight;
    const maxScroll = documentHeight - viewportHeight;

    // Calculate progress (0-1)
    const currentProgress = maxScroll > 0 ? currentScrollY / maxScroll : 0;

    // Determine direction
    const currentDirection =
      currentScrollY > prevScrollY.current ? 'down' : 'up';

    prevScrollY.current = currentScrollY;

    setProgress(Math.min(Math.max(currentProgress, 0), 1));
    setDirection(currentDirection);
    setScrollY(currentScrollY);
    setIsScrolling(true);

    // Reset isScrolling after delay
    if (scrollTimeout.current) {
      clearTimeout(scrollTimeout.current);
    }
    scrollTimeout.current = setTimeout(() => {
      setIsScrolling(false);
    }, 150);

    ticking.current = false;
  }, []);

  const handleScroll = useCallback(() => {
    if (!ticking.current) {
      requestAnimationFrame(updateScroll);
      ticking.current = true;
    }
  }, [updateScroll]);

  useEffect(() => {
    // Initial calculation
    updateScroll();

    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (scrollTimeout.current) {
        clearTimeout(scrollTimeout.current);
      }
    };
  }, [handleScroll, updateScroll]);

  return { progress, direction, scrollY, isScrolling };
}