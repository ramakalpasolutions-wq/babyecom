// src/lib/performance.js

/**
 * Performance monitoring utilities
 * Helps ensure 60fps animations and 90+ Lighthouse scores
 */

/**
 * Debounce function for scroll/resize handlers
 */
export function debounce(fn, delay = 100) {
  let timer;
  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), delay);
  };
}

/**
 * Throttle function for frequent events
 */
export function throttle(fn, limit = 16) {
  let inThrottle = false;
  return function (...args) {
    if (!inThrottle) {
      fn.apply(this, args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
}

/**
 * RAF-based throttle for smooth animations
 */
export function rafThrottle(fn) {
  let ticking = false;
  return function (...args) {
    if (!ticking) {
      requestAnimationFrame(() => {
        fn.apply(this, args);
        ticking = false;
      });
      ticking = true;
    }
  };
}

/**
 * Linear interpolation (lerp) for smooth animations
 */
export function lerp(start, end, factor) {
  return start + (end - start) * factor;
}

/**
 * Clamp value between min and max
 */
export function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

/**
 * Map a value from one range to another
 */
export function mapRange(value, inMin, inMax, outMin, outMax) {
  return ((value - inMin) * (outMax - outMin)) / (inMax - inMin) + outMin;
}

/**
 * Check if element is in viewport
 */
export function isInViewport(element, threshold = 0) {
  if (!element) return false;
  const rect = element.getBoundingClientRect();
  return (
    rect.top < window.innerHeight + threshold &&
    rect.bottom > -threshold &&
    rect.left < window.innerWidth + threshold &&
    rect.right > -threshold
  );
}

/**
 * Preload image
 */
export function preloadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

/**
 * Preload multiple images
 */
export function preloadImages(srcs) {
  return Promise.all(srcs.map(preloadImage));
}

/**
 * Wait for idle callback
 */
export function onIdle(callback) {
  if ('requestIdleCallback' in window) {
    return requestIdleCallback(callback);
  }
  return setTimeout(callback, 1);
}

/**
 * FPS Monitor (dev only)
 */
export class FPSMonitor {
  constructor() {
    this.frames = [];
    this.lastFrameTime = performance.now();
    this.isRunning = false;
  }

  start() {
    this.isRunning = true;
    this.measure();
  }

  stop() {
    this.isRunning = false;
  }

  measure() {
    if (!this.isRunning) return;

    const now = performance.now();
    const delta = now - this.lastFrameTime;
    this.lastFrameTime = now;

    this.frames.push(1000 / delta);

    // Keep last 60 frames
    if (this.frames.length > 60) {
      this.frames.shift();
    }

    requestAnimationFrame(() => this.measure());
  }

  get fps() {
    if (this.frames.length === 0) return 0;
    const sum = this.frames.reduce((a, b) => a + b, 0);
    return Math.round(sum / this.frames.length);
  }

  get isSmooth() {
    return this.fps >= 55;
  }
}

/**
 * Performance timing decorator
 */
export function measureTime(label) {
  return function (target, name, descriptor) {
    const original = descriptor.value;
    descriptor.value = function (...args) {
      const start = performance.now();
      const result = original.apply(this, args);
      const end = performance.now();
      console.log(`[Performance] ${label || name}: ${(end - start).toFixed(2)}ms`);
      return result;
    };
    return descriptor;
  };
}

/**
 * Check browser support for GPU-accelerated animations
 */
export function supportsGPUAcceleration() {
  if (typeof window === 'undefined') return false;

  const canvas = document.createElement('canvas');
  const gl =
    canvas.getContext('webgl') || canvas.getContext('experimental-webgl');

  return !!gl;
}

/**
 * Optimize animation properties for GPU
 * Only use transform and opacity for animations
 */
export const gpuOptimizedStyles = {
  willChange: 'transform, opacity',
  backfaceVisibility: 'hidden',
  perspective: 1000,
  transform: 'translateZ(0)',
};

/**
 * Intersection Observer with performance optimizations
 */
export function createOptimizedObserver(callback, options = {}) {
  const {
    root = null,
    rootMargin = '50px',
    threshold = 0,
    once = true,
  } = options;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          callback(entry);
          if (once) {
            observer.unobserve(entry.target);
          }
        }
      });
    },
    { root, rootMargin, threshold }
  );

  return observer;
}