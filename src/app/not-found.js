/* ============================================
   BabyBliss - Custom 404 Page
   Playful, branded 404 with Lottie animation
   ============================================ */

'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { containerVariants, itemVariants } from '@/lib/animations';

export default function NotFound() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-hero px-4">
      <motion.div
        className="text-center max-w-lg mx-auto"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* 404 Number with gradient */}
        <motion.div variants={itemVariants} className="mb-6">
          <h1 className="text-[8rem] md:text-[12rem] font-heading font-bold leading-none gradient-text select-none">
            404
          </h1>
        </motion.div>

        {/* Illustration placeholder */}
        <motion.div
          variants={itemVariants}
          className="w-48 h-48 mx-auto mb-8 relative"
        >
          {/* Cute animated illustration */}
          <div className="w-full h-full rounded-full bg-primary-50 flex items-center justify-center animate-float">
            <span className="text-7xl" role="img" aria-label="Lost baby">
              👶
            </span>
          </div>
          {/* Decorative floating elements */}
          <span
            className="absolute -top-2 -right-2 text-3xl animate-float-delayed"
            role="img"
            aria-hidden="true"
          >
            ⭐
          </span>
          <span
            className="absolute -bottom-2 -left-2 text-2xl animate-bounce-gentle"
            role="img"
            aria-hidden="true"
          >
            🧸
          </span>
        </motion.div>

        {/* Message */}
        <motion.h2
          variants={itemVariants}
          className="font-heading text-2xl md:text-3xl text-text-primary mb-3"
        >
          Oops! Page Not Found
        </motion.h2>

        <motion.p
          variants={itemVariants}
          className="text-text-muted mb-8 text-base md:text-lg"
        >
          Looks like this little one wandered off! The page you're looking for
          doesn't exist or has been moved.
        </motion.p>

        {/* Action buttons */}
        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link
            href="/"
            className="btn-gradient px-8 py-3.5 rounded-xl font-semibold text-base min-w-[180px]"
          >
            Go Home
          </Link>
          <Link
            href="/products"
            className="btn-outline px-8 py-3.5 rounded-xl font-semibold text-base min-w-[180px] border-2 border-primary text-primary hover:bg-primary hover:text-white transition-all"
          >
            Browse Products
          </Link>
        </motion.div>

        {/* Fun suggestion */}
        <motion.p
          variants={itemVariants}
          className="mt-8 text-sm text-text-light"
        >
          💡 Try searching for what you need or check our latest deals!
        </motion.p>
      </motion.div>
    </main>
  );
}