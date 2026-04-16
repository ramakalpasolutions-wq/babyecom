'use client';

/**
 * CountdownTimer Component
 * Live countdown display with animated flip digits
 */

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { getTimeRemaining } from '@/lib/utils';

function TimeUnit({ value, label }) {
  const display = String(value).padStart(2, '0');

  return (
    <div className="flex flex-col items-center">
      <div className="relative w-12 h-12 bg-gray-900 rounded-xl flex items-center justify-center overflow-hidden shadow-inner">
        {/* Divider line */}
        <div className="absolute inset-x-0 top-1/2 h-px bg-black/30 z-10" />
        <AnimatePresence mode="wait">
          <motion.span
            key={display}
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 20, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="text-white font-bold text-lg tabular-nums z-20 relative"
            style={{ fontFamily: "'Poppins', sans-serif" }}
          >
            {display}
          </motion.span>
        </AnimatePresence>
      </div>
      <span className="text-[10px] text-gray-500 font-semibold mt-1 uppercase tracking-wider">
        {label}
      </span>
    </div>
  );
}

export default function CountdownTimer({ targetDate, onExpire, className = '' }) {
  const [timeLeft, setTimeLeft] = useState(() => getTimeRemaining(targetDate));
  const intervalRef = useRef(null);

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      const remaining = getTimeRemaining(targetDate);
      setTimeLeft(remaining);
      if (remaining.total <= 0) {
        clearInterval(intervalRef.current);
        onExpire?.();
      }
    }, 1000);

    return () => clearInterval(intervalRef.current);
  }, [targetDate, onExpire]);

  if (timeLeft.total <= 0) {
    return (
      <p className="text-red-500 font-semibold text-sm">Deal Expired!</p>
    );
  }

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <TimeUnit value={timeLeft.days} label="Days" />
      <span className="text-gray-400 font-bold text-lg mb-4">:</span>
      <TimeUnit value={timeLeft.hours} label="Hrs" />
      <span className="text-gray-400 font-bold text-lg mb-4">:</span>
      <TimeUnit value={timeLeft.minutes} label="Min" />
      <span className="text-gray-400 font-bold text-lg mb-4">:</span>
      <TimeUnit value={timeLeft.seconds} label="Sec" />
    </div>
  );
}