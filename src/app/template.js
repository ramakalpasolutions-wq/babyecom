/* ============================================
   BabyBliss - Template (Page Transition Wrapper)
   Wraps each page with AnimatePresence for
   smooth page transitions
   ============================================ */

'use client';

import PageTransition from '@/components/effects/PageTransition/PageTransition';

export default function Template({ children }) {
  return <PageTransition>{children}</PageTransition>;
}