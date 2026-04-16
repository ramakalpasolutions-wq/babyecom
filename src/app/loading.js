/* ============================================
   BabyBliss - Root Loading State
   Displayed during page/route transitions
   ============================================ */

import LoadingSpinner from '@/components/ui/LoadingSpinner/LoadingSpinner';

export default function Loading() {
  return (
    <div
      className="fixed inset-0 z-[9990] flex items-center justify-center bg-white/80 backdrop-blur-sm"
      role="progressbar"
      aria-label="Loading page content"
    >
      <div className="flex flex-col items-center gap-4">
        {/* Animated spinner */}
        <LoadingSpinner size="lg" />

        {/* Loading text */}
        <p className="font-heading text-lg text-text-secondary animate-pulse-soft">
          Loading magic...
        </p>
      </div>
    </div>
  );
}