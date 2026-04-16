/* ============================================
   Hook: useWindowSize
   Tracks window dimensions with debounce
   ============================================ */

'use client';

import { useState, useEffect, useRef } from 'react';

/**
 * @param {number} debounceDelay - Debounce delay in ms
 * @returns {{ width, height, isMobile, isTablet, isDesktop }}
 */
export default function useWindowSize(debounceDelay = 100) {
  const [windowSize, setWindowSize] = useState({
    width: 0,
    height: 0,
  });

  const timeoutRef = useRef(null);

  useEffect(() => {
    // Only run on client
    if (typeof window === 'undefined') return;

    const handleResize = () => {
      // Clear previous timeout
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }

      // Debounce the resize handler
      timeoutRef.current = setTimeout(() => {
        setWindowSize({
          width: window.innerWidth,
          height: window.innerHeight,
        });
      }, debounceDelay);
    };

    // Set initial size immediately
    setWindowSize({
      width: window.innerWidth,
      height: window.innerHeight,
    });

    window.addEventListener('resize', handleResize, { passive: true });

    return () => {
      window.removeEventListener('resize', handleResize);
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [debounceDelay]);

  return {
    width: windowSize.width,
    height: windowSize.height,
    isMobile: windowSize.width > 0 && windowSize.width < 768,
    isTablet: windowSize.width >= 768 && windowSize.width < 1024,
    isDesktop: windowSize.width >= 1024,
  };
}