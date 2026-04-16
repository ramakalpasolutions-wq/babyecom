// src/hooks/useInfiniteScroll.js
/**
 * useInfiniteScroll Hook
 * Triggers callback when sentinel element enters viewport
 */

'use client';

import { useEffect, useRef, useCallback } from 'react';

export default function useInfiniteScroll(callback, { threshold = 0.1, enabled = true } = {}) {
  const sentinelRef = useRef(null);
  const observerRef = useRef(null);

  const observe = useCallback(() => {
    if (!enabled || !sentinelRef.current) return;

    observerRef.current = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          callback();
        }
      },
      { threshold }
    );

    observerRef.current.observe(sentinelRef.current);
  }, [callback, threshold, enabled]);

  useEffect(() => {
    observe();
    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, [observe]);

  return { sentinelRef };
}