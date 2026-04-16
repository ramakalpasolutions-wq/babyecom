'use client';

/**
 * Toast Component - Individual toast notification
 * Features: animated entrance/exit, auto-dismiss, progress bar, icons
 */

import { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

const icons = {
  success: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
      <polyline points="22 4 12 14.01 9 11.01" />
    </svg>
  ),
  error: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <line x1="15" y1="9" x2="9" y2="15" />
      <line x1="9" y1="9" x2="15" y2="15" />
    </svg>
  ),
  warning: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
      <line x1="12" y1="9" x2="12" y2="13" />
      <line x1="12" y1="17" x2="12.01" y2="17" />
    </svg>
  ),
  info: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <line x1="12" y1="16" x2="12" y2="12" />
      <line x1="12" y1="8" x2="12.01" y2="8" />
    </svg>
  ),
};

const colorMap = {
  success: { bg: '#ECFDF5', border: '#00D2A0', icon: '#00D2A0', progress: '#00D2A0' },
  error: { bg: '#FEF2F2', border: '#FF6B6B', icon: '#FF6B6B', progress: '#FF6B6B' },
  warning: { bg: '#FFFBEB', border: '#FF9F43', icon: '#FF9F43', progress: '#FF9F43' },
  info: { bg: '#EFF6FF', border: '#54A0FF', icon: '#54A0FF', progress: '#54A0FF' },
};

const positionVariants = {
  'top-right': {
    initial: { opacity: 0, x: 100, scale: 0.9 },
    animate: { opacity: 1, x: 0, scale: 1 },
    exit: { opacity: 0, x: 100, scale: 0.9 },
  },
  'top-left': {
    initial: { opacity: 0, x: -100, scale: 0.9 },
    animate: { opacity: 1, x: 0, scale: 1 },
    exit: { opacity: 0, x: -100, scale: 0.9 },
  },
  'bottom-right': {
    initial: { opacity: 0, x: 100, scale: 0.9 },
    animate: { opacity: 1, x: 0, scale: 1 },
    exit: { opacity: 0, x: 100, scale: 0.9 },
  },
  'bottom-left': {
    initial: { opacity: 0, x: -100, scale: 0.9 },
    animate: { opacity: 1, x: 0, scale: 1 },
    exit: { opacity: 0, x: -100, scale: 0.9 },
  },
  'top-center': {
    initial: { opacity: 0, y: -50, scale: 0.9 },
    animate: { opacity: 1, y: 0, scale: 1 },
    exit: { opacity: 0, y: -50, scale: 0.9 },
  },
  'bottom-center': {
    initial: { opacity: 0, y: 50, scale: 0.9 },
    animate: { opacity: 1, y: 0, scale: 1 },
    exit: { opacity: 0, y: 50, scale: 0.9 },
  },
};

export default function Toast({
  id,
  message,
  title,
  type = 'info',
  duration = 5000,
  position = 'top-right',
  onClose,
  action,
  showProgress = true,
}) {
  const [isPaused, setIsPaused] = useState(false);
  const [progress, setProgress] = useState(100);
  const colors = colorMap[type] || colorMap.info;
  const variant = positionVariants[position] || positionVariants['top-right'];

  // Auto-dismiss with progress
  useEffect(() => {
    if (duration <= 0) return;

    let startTime = Date.now();
    let remaining = duration;
    let intervalId;

    const tick = () => {
      if (isPaused) return;
      const elapsed = Date.now() - startTime;
      const newProgress = Math.max(0, ((remaining - elapsed) / duration) * 100);
      setProgress(newProgress);
      if (newProgress <= 0) {
        onClose(id);
      }
    };

    intervalId = setInterval(tick, 50);

    return () => clearInterval(intervalId);
  }, [id, duration, isPaused, onClose]);

  // Pause on hover
  const handleMouseEnter = () => setIsPaused(true);
  const handleMouseLeave = () => setIsPaused(false);

  return (
    <motion.div
      layout
      variants={variant}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={{ type: 'spring', damping: 25, stiffness: 300 }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      role="alert"
      aria-live="assertive"
      style={{
        position: 'relative',
        display: 'flex',
        alignItems: 'flex-start',
        gap: '0.75rem',
        padding: '1rem 1.25rem',
        background: colors.bg,
        borderLeft: `4px solid ${colors.border}`,
        borderRadius: '12px',
        boxShadow: '0 10px 40px rgba(0,0,0,0.1)',
        minWidth: '320px',
        maxWidth: '420px',
        overflow: 'hidden',
        cursor: 'default',
        fontFamily: "'Poppins', sans-serif",
      }}
    >
      {/* Icon */}
      <span style={{ color: colors.icon, flexShrink: 0, marginTop: '2px' }}>
        {icons[type]}
      </span>

      {/* Content */}
      <div style={{ flex: 1, minWidth: 0 }}>
        {title && (
          <p style={{
            fontWeight: 600,
            fontSize: '0.9rem',
            color: '#2D3436',
            marginBottom: '2px',
            lineHeight: 1.3,
          }}>
            {title}
          </p>
        )}
        <p style={{
          fontSize: '0.85rem',
          color: '#636E72',
          lineHeight: 1.4,
          margin: 0,
        }}>
          {message}
        </p>
        {action && (
          <button
            onClick={action.onClick}
            style={{
              marginTop: '0.5rem',
              padding: '4px 12px',
              fontSize: '0.8rem',
              fontWeight: 600,
              color: colors.icon,
              background: 'transparent',
              border: `1px solid ${colors.border}`,
              borderRadius: '6px',
              cursor: 'pointer',
              transition: 'background 0.2s',
              fontFamily: 'inherit',
            }}
            onMouseEnter={(e) => { e.currentTarget.style.background = colors.border + '20'; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; }}
          >
            {action.label}
          </button>
        )}
      </div>

      {/* Close Button */}
      <button
        onClick={() => onClose(id)}
        aria-label="Dismiss notification"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: '24px',
          height: '24px',
          borderRadius: '50%',
          border: 'none',
          background: 'transparent',
          color: '#B2BEC3',
          cursor: 'pointer',
          flexShrink: 0,
          transition: 'all 0.2s',
          padding: 0,
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.background = 'rgba(0,0,0,0.05)';
          e.currentTarget.style.color = '#636E72';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.background = 'transparent';
          e.currentTarget.style.color = '#B2BEC3';
        }}
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <line x1="18" y1="6" x2="6" y2="18" />
          <line x1="6" y1="6" x2="18" y2="18" />
        </svg>
      </button>

      {/* Progress Bar */}
      {showProgress && duration > 0 && (
        <div style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: '3px',
          background: 'rgba(0,0,0,0.05)',
        }}>
          <motion.div
            style={{
              height: '100%',
              background: colors.progress,
              borderRadius: '0 3px 3px 0',
              width: `${progress}%`,
            }}
            transition={{ duration: 0.05 }}
          />
        </div>
      )}
    </motion.div>
  );
}