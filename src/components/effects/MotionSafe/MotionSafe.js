// src/components/effects/MotionSafe/MotionSafe.js
'use client';

/**
 * MotionSafe - Wrapper that respects prefers-reduced-motion
 * Renders animated version for normal preference, static for reduced
 */

import { useEffect, useState } from 'react';

export default function MotionSafe({
  children,
  fallback = null,
}) {
  const [prefersReduced, setPrefersReduced] = useState(false);

  useEffect(() => {
    const mql = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReduced(mql.matches);

    const handler = (e) => setPrefersReduced(e.matches);
    mql.addEventListener('change', handler);
    return () => mql.removeEventListener('change', handler);
  }, []);

  if (prefersReduced) {
    return fallback || (typeof children === 'function' ? children(true) : children);
  }

  return typeof children === 'function' ? children(false) : children;
}

/**
 * useReducedMotion hook
 */
export function useReducedMotion() {
  const [prefersReduced, setPrefersReduced] = useState(false);

  useEffect(() => {
    const mql = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReduced(mql.matches);

    const handler = (e) => setPrefersReduced(e.matches);
    mql.addEventListener('change', handler);
    return () => mql.removeEventListener('change', handler);
  }, []);

  return prefersReduced;
}