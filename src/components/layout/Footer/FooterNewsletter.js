'use client';

/**
 * FooterNewsletter Component
 * Email subscription input in footer
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { isValidEmail } from '@/lib/utils';

export default function FooterNewsletter() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle'); // idle | loading | success | error
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isValidEmail(email)) {
      setError('Please enter a valid email address');
      return;
    }
    setError('');
    setStatus('loading');
    // Simulate API call
    await new Promise((r) => setTimeout(r, 1500));
    setStatus('success');
  };

  return (
    <div>
      <h3 className="text-sm font-bold text-white mb-2 uppercase tracking-wider">
        Newsletter
      </h3>
      <p className="text-gray-400 text-sm mb-4">
        Get exclusive deals and parenting tips delivered to your inbox!
      </p>

      <AnimatePresence mode="wait">
        {status === 'success' ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex items-center gap-2 text-green-400 font-medium text-sm"
          >
            <span className="text-xl">🎉</span>
            <span>Thank you! Welcome to BabyBliss family!</span>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            onSubmit={handleSubmit}
            className="space-y-2"
          >
            <div className="flex gap-2">
              <input
                type="email"
                value={email}
                onChange={(e) => { setEmail(e.target.value); setError(''); }}
                placeholder="Your email address"
                className="flex-1 px-4 py-2.5 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 text-sm outline-none focus:border-[#FF6B9D] transition-colors"
              />
              <motion.button
                type="submit"
                disabled={status === 'loading'}
                whileTap={{ scale: 0.95 }}
                className="px-4 py-2.5 bg-gradient-to-r from-[#FF6B9D] to-[#6C5CE7] text-white rounded-xl text-sm font-semibold hover:opacity-90 transition-opacity disabled:opacity-60 flex-shrink-0"
              >
                {status === 'loading' ? (
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  'Subscribe'
                )}
              </motion.button>
            </div>
            {error && (
              <p className="text-red-400 text-xs">{error}</p>
            )}
            <p className="text-gray-500 text-xs">
              No spam, ever. Unsubscribe anytime.
            </p>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}