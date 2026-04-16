/* ============================================
   Hook: useLockBodyScroll
   Prevents body scroll when modals/drawers open.
   Preserves scroll position and prevents layout shift.
   ============================================ */

'use client';

import { useEffect, useRef } from 'react';

/**
 * @param {boolean} locked - Whether body scroll should be locked
 */
export default function useLockBodyScroll(locked = false) {
  const scrollPosition = useRef(0);

  useEffect(() => {
    if (!locked) return;

    // Save current scroll position
    scrollPosition.current = window.scrollY;

    // Calculate scrollbar width to prevent layout shift
    const scrollbarWidth =
      window.innerWidth - document.documentElement.clientWidth;

    // Apply styles to lock scroll
    const originalStyles = {
      overflow: document.body.style.overflow,
      position: document.body.style.position,
      top: document.body.style.top,
      width: document.body.style.width,
      paddingRight: document.body.style.paddingRight,
    };

    document.body.style.overflow = 'hidden';
    document.body.style.position = 'fixed';
    document.body.style.top = `-${scrollPosition.current}px`;
    document.body.style.width = '100%';

    // Compensate for scrollbar removal
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }

    // Cleanup: restore original styles
    return () => {
      document.body.style.overflow = originalStyles.overflow;
      document.body.style.position = originalStyles.position;
      document.body.style.top = originalStyles.top;
      document.body.style.width = originalStyles.width;
      document.body.style.paddingRight = originalStyles.paddingRight;

      // Restore scroll position
      window.scrollTo(0, scrollPosition.current);
    };
  }, [locked]);
}