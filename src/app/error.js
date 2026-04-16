/* ============================================
   BabyBliss - Error Boundary
   Catches runtime errors and provides recovery
   ============================================ */

'use client';

import { useEffect } from 'react';
import { motion } from 'framer-motion';

export default function Error({ error, reset }) {
  // Log error for debugging
  useEffect(() => {
    console.error('Application error:', error);
  }, [error]);

  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-hero px-4">
      <motion.div
        className="text-center max-w-lg mx-auto"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        {/* Error icon */}
        <div className="w-32 h-32 mx-auto mb-6 rounded-full bg-accent-red/10 flex items-center justify-center">
          <span className="text-6xl" role="img" aria-label="Error">
            😢
          </span>
        </div>

        {/* Error message */}
        <h1 className="font-heading text-2xl md:text-3xl text-text-primary mb-3">
          Something Went Wrong
        </h1>
        <p className="text-text-muted mb-8 text-base md:text-lg">
          We're sorry! Something unexpected happened. Don't worry, our team has
          been notified and we're working on a fix.
        </p>

        {/* Error details (dev only) */}
        {process.env.NODE_ENV === 'development' && error?.message && (
          <div className="mb-6 p-4 bg-red-50 rounded-lg text-left">
            <p className="text-sm font-mono text-red-600 break-words">
              {error.message}
            </p>
          </div>
        )}

        {/* Action buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={() => reset()}
            className="btn-gradient px-8 py-3.5 rounded-xl font-semibold text-base min-w-[180px]"
          >
            Try Again
          </button>
          <a
            href="/"
            className="btn-outline px-8 py-3.5 rounded-xl font-semibold text-base min-w-[180px] border-2 border-primary text-primary hover:bg-primary hover:text-white transition-all"
          >
            Go Home
          </a>
        </div>
      </motion.div>
    </main>
  );
}