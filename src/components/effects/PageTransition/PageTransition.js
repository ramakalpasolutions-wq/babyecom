/* ============================================
   PageTransition Component
   Wraps each page with AnimatePresence for
   smooth enter/exit transitions.
   ============================================ */

'use client';

import { motion } from 'framer-motion';
import { usePathname } from 'next/navigation';
import { pageTransition, easing } from '@/lib/animations';
import { usePrefersReducedMotion } from '@/hooks/useMediaQuery';

export default function PageTransition({ children }) {
  const pathname = usePathname();
  const prefersReducedMotion = usePrefersReducedMotion();

  // Skip animation for reduced motion preference
  if (prefersReducedMotion) {
    return <>{children}</>;
  }

  return (
    <motion.div
      key={pathname}
      initial={pageTransition.initial}
      animate={pageTransition.animate}
      exit={pageTransition.exit}
      transition={{
        duration: 0.5,
        ease: easing.smooth,
      }}
    >
      {children}
    </motion.div>
  );
}