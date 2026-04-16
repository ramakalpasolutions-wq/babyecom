// src/lib/a11y.js

/**
 * Accessibility utility helpers
 * Used across components for consistent a11y patterns
 */

/**
 * Generate unique IDs for aria attributes
 */
let idCounter = 0;
export function generateId(prefix = 'bb') {
  return `${prefix}-${++idCounter}-${Math.random().toString(36).substring(2, 7)}`;
}

/**
 * Trap focus within an element (for modals, drawers)
 */
export function trapFocus(element) {
  const focusableElements = element.querySelectorAll(
    'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
  );

  const firstFocusable = focusableElements[0];
  const lastFocusable = focusableElements[focusableElements.length - 1];

  const handleKeyDown = (e) => {
    if (e.key !== 'Tab') return;

    if (e.shiftKey) {
      if (document.activeElement === firstFocusable) {
        lastFocusable?.focus();
        e.preventDefault();
      }
    } else {
      if (document.activeElement === lastFocusable) {
        firstFocusable?.focus();
        e.preventDefault();
      }
    }
  };

  element.addEventListener('keydown', handleKeyDown);

  // Focus first element
  firstFocusable?.focus();

  return () => {
    element.removeEventListener('keydown', handleKeyDown);
  };
}

/**
 * Announce message to screen readers via live region
 */
export function announce(message, priority = 'polite') {
  if (typeof document === 'undefined') return;

  let announcer = document.getElementById('bb-announcer');

  if (!announcer) {
    announcer = document.createElement('div');
    announcer.id = 'bb-announcer';
    announcer.setAttribute('aria-live', priority);
    announcer.setAttribute('aria-atomic', 'true');
    announcer.setAttribute('role', 'status');
    announcer.style.cssText =
      'position: absolute; width: 1px; height: 1px; margin: -1px; padding: 0; overflow: hidden; clip: rect(0, 0, 0, 0); border: 0;';
    document.body.appendChild(announcer);
  }

  announcer.setAttribute('aria-live', priority);
  announcer.textContent = '';

  // Small delay to trigger screen reader
  requestAnimationFrame(() => {
    announcer.textContent = message;
  });
}

/**
 * visually-hidden class string (for screen reader only text)
 */
export const srOnly =
  'absolute w-px h-px p-0 -m-px overflow-hidden whitespace-nowrap border-0';

/**
 * Skip to main content link data
 */
export const skipLinks = [
  { id: 'main-content', label: 'Skip to main content' },
  { id: 'main-nav', label: 'Skip to navigation' },
  { id: 'footer', label: 'Skip to footer' },
];