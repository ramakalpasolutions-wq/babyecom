'use client';

/**
 * NewsletterSection Component
 * Full-section newsletter signup with floating emoji icons and confetti
 */

import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import RevealOnScroll from '@/components/effects/RevealOnScroll/RevealOnScroll';
import MagneticButton from '@/components/effects/MagneticButton/MagneticButton';
import { isValidEmail } from '@/lib/utils';

// Floating emoji items
const FLOATING_EMOJIS = [
  { emoji: '🍼', x: 5, y: 20, delay: 0, duration: 4 },
  { emoji: '🧸', x: 90, y: 15, delay: 0.5, duration: 3.5 },
  { emoji: '👶', x: 15, y: 75, delay: 1, duration: 5 },
  { emoji: '🎀', x: 85, y: 70, delay: 1.5, duration: 4.5 },
  { emoji: '⭐', x: 50, y: 8, delay: 0.8, duration: 3 },
  { emoji: '🎁', x: 30, y: 85, delay: 1.2, duration: 4 },
  { emoji: '💕', x: 70, y: 10, delay: 0.3, duration: 3.8 },
  { emoji: '🌈', x: 8, y: 50, delay: 1.8, duration: 4.2 },
];

export default function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle'); // idle | loading | success | error
  const [error, setError] = useState('');
  const formRef = useRef(null);

  const fireConfetti = () => {
    const rect = formRef.current?.getBoundingClientRect();
    const x = rect ? (rect.left + rect.width / 2) / window.innerWidth : 0.5;
    const y = rect ? (rect.top + rect.height / 2) / window.innerHeight : 0.5;

    confetti({
      particleCount: 150,
      spread: 90,
      origin: { x, y },
      colors: ['#FF6B9D', '#6C5CE7', '#FECA57', '#00D2A0', '#FF9F43', '#54A0FF'],
      scalar: 1.2,
      gravity: 0.8,
    });
  };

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
    fireConfetti();
  };

  return (
    <section className="relative py-20 overflow-hidden bg-gradient-to-br from-[#FF6B9D] via-[#6C5CE7] to-[#54A0FF]">
      {/* Floating emoji decorations */}
      {FLOATING_EMOJIS.map((item, i) => (
        <motion.div
          key={i}
          className="absolute text-3xl pointer-events-none select-none"
          style={{ left: `${item.x}%`, top: `${item.y}%` }}
          animate={{
            y: [0, -20, 0],
            rotate: [0, 10, -10, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{
            delay: item.delay,
            duration: item.duration,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          <span className="opacity-30">{item.emoji}</span>
        </motion.div>
      ))}

      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_25%,rgba(255,255,255,0.2)_0%,transparent_50%)]" />
      </div>

      {/* Content */}
      <div className="relative max-w-2xl mx-auto px-6 text-center">
        <RevealOnScroll animation="fadeUp">
          <motion.div
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="text-5xl mb-4"
          >
            💌
          </motion.div>

          <h2
            className="text-3xl md:text-4xl font-bold text-white mb-3"
            style={{ fontFamily: "'Fredoka', sans-serif" }}
          >
            Join the BabyBliss Family!
          </h2>
          <p className="text-white/80 text-base mb-8 leading-relaxed">
            Subscribe for exclusive deals, parenting tips, new arrival alerts, and a{' '}
            <strong className="text-[#FECA57]">20% discount</strong> on your first order!
          </p>
        </RevealOnScroll>

        <RevealOnScroll animation="fadeUp" delay={0.2}>
          <AnimatePresence mode="wait">
            {status === 'success' ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.8, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                className="text-center"
              >
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 0.5 }}
                  className="text-6xl mb-4"
                >
                  🎉
                </motion.div>
                <h3 className="text-2xl font-bold text-white mb-2">
                  You&apos;re in!
                </h3>
                <p className="text-white/80">
                  Welcome to the BabyBliss family! Check your inbox for your 20% discount code.
                </p>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                ref={formRef}
                onSubmit={handleSubmit}
                className="space-y-3"
              >
                <div className="flex flex-col sm:flex-row gap-3">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => { setEmail(e.target.value); setError(''); }}
                    placeholder="Enter your email address"
                    disabled={status === 'loading'}
                    className="flex-1 px-5 py-4 rounded-2xl text-gray-900 placeholder-gray-400 bg-white/95 backdrop-blur-sm outline-none focus:ring-2 focus:ring-white/50 text-sm font-medium disabled:opacity-60"
                  />
                  <MagneticButton>
                    <motion.button
                      type="submit"
                      disabled={status === 'loading'}
                      whileTap={{ scale: 0.97 }}
                      className="sm:flex-shrink-0 px-8 py-4 bg-gray-900 text-white rounded-2xl font-bold text-sm hover:bg-gray-800 transition-colors disabled:opacity-60 w-full sm:w-auto flex items-center justify-center gap-2"
                    >
                      {status === 'loading' ? (
                        <>
                          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                          Subscribing...
                        </>
                      ) : (
                        <>
                          Subscribe Free
                          <span>🎁</span>
                        </>
                      )}
                    </motion.button>
                  </MagneticButton>
                </div>

                {error && (
                  <motion.p
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-red-200 text-sm"
                  >
                    {error}
                  </motion.p>
                )}

                <p className="text-white/60 text-xs">
                  No spam, ever. Unsubscribe anytime. We respect your privacy. 🔒
                </p>
              </motion.form>
            )}
          </AnimatePresence>
        </RevealOnScroll>

        {/* Trust badges */}
        <RevealOnScroll animation="fadeUp" delay={0.3}>
          <div className="flex items-center justify-center gap-6 mt-8 flex-wrap">
            {[
              { icon: '👨‍👩‍👧‍👦', label: '2M+ Subscribers' },
              { icon: '🔒', label: '100% Secure' },
              { icon: '🎁', label: '20% Off Welcome' },
            ].map((item) => (
              <div key={item.label} className="flex items-center gap-2 text-white/80 text-xs font-medium">
                <span>{item.icon}</span>
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}