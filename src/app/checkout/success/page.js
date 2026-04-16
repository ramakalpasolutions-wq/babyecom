'use client';

/**
 * Order Success Page - Confirmation with confetti animation
 * Features: Confetti burst, order details, animated checkmark
 */

import { useEffect, useState, useRef } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import MagneticButton from '@/components/effects/MagneticButton/MagneticButton';
import styles from './success.module.css';

export default function OrderSuccessPage() {
  const [showConfetti, setShowConfetti] = useState(true);
  const canvasRef = useRef(null);
  const orderNumber = `BB${Date.now().toString().slice(-8)}`;

  // Confetti animation
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const confettiPieces = [];
    const colors = ['#FF6B9D', '#6C5CE7', '#FECA57', '#00D2A0', '#FF9F43', '#54A0FF', '#FF6B6B'];

    // Create confetti
    for (let i = 0; i < 150; i++) {
      confettiPieces.push({
        x: canvas.width / 2,
        y: canvas.height / 2,
        w: Math.random() * 10 + 5,
        h: Math.random() * 6 + 3,
        vx: (Math.random() - 0.5) * 20,
        vy: Math.random() * -20 - 5,
        color: colors[Math.floor(Math.random() * colors.length)],
        rotation: Math.random() * 360,
        rotationSpeed: (Math.random() - 0.5) * 10,
        gravity: 0.3,
        opacity: 1,
        decay: 0.005 + Math.random() * 0.01,
      });
    }

    let animFrameId;
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      let allDone = true;
      confettiPieces.forEach(p => {
        if (p.opacity <= 0) return;
        allDone = false;

        p.x += p.vx;
        p.vy += p.gravity;
        p.y += p.vy;
        p.rotation += p.rotationSpeed;
        p.vx *= 0.98;
        p.opacity -= p.decay;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate((p.rotation * Math.PI) / 180);
        ctx.globalAlpha = Math.max(0, p.opacity);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      });

      if (!allDone) {
        animFrameId = requestAnimationFrame(animate);
      } else {
        setShowConfetti(false);
      }
    };

    animate();

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <main className={styles.main}>
      {/* Confetti canvas */}
      {showConfetti && (
        <canvas ref={canvasRef} className={styles.confettiCanvas} />
      )}

      <div className={styles.container}>
        {/* Animated checkmark */}
        <motion.div
          className={styles.checkmarkWrapper}
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 200, delay: 0.3 }}
        >
          <div className={styles.checkmarkCircle}>
            <motion.svg
              width="60"
              height="60"
              viewBox="0 0 24 24"
              fill="none"
              stroke="white"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <motion.polyline
                points="20 6 9 17 4 12"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.6, delay: 0.8, ease: 'easeOut' }}
              />
            </motion.svg>
          </div>
          {/* Pulsing rings */}
          <motion.div
            className={styles.pulseRing}
            animate={{
              scale: [1, 1.5, 2],
              opacity: [0.5, 0.2, 0],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: 'easeOut',
            }}
          />
        </motion.div>

        {/* Content */}
        <motion.h1
          className={styles.title}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          Order Placed Successfully! 🎉
        </motion.h1>

        <motion.p
          className={styles.subtitle}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          Thank you for your purchase! Your little one is going to love it.
        </motion.p>

        {/* Order details card */}
        <motion.div
          className={styles.orderCard}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
        >
          <div className={styles.orderRow}>
            <span className={styles.orderLabel}>Order Number</span>
            <span className={styles.orderValue}>{orderNumber}</span>
          </div>
          <div className={styles.orderRow}>
            <span className={styles.orderLabel}>Order Date</span>
            <span className={styles.orderValue}>
              {new Date().toLocaleDateString('en-IN', {
                day: 'numeric',
                month: 'long',
                year: 'numeric',
              })}
            </span>
          </div>
          <div className={styles.orderRow}>
            <span className={styles.orderLabel}>Estimated Delivery</span>
            <span className={styles.orderValueGreen}>
              {new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toLocaleDateString('en-IN', {
                weekday: 'long',
                day: 'numeric',
                month: 'long',
              })}
            </span>
          </div>
          <div className={styles.orderRow}>
            <span className={styles.orderLabel}>Payment Status</span>
            <span className={styles.statusBadge}>Confirmed ✓</span>
          </div>
        </motion.div>

        {/* Email notification */}
        <motion.p
          className={styles.emailNote}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
        >
          📧 A confirmation email has been sent to your registered email address.
        </motion.p>

        {/* Action buttons */}
        <motion.div
          className={styles.actions}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
        >
          <Link href="/orders">
            <motion.button
              className={styles.trackButton}
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
            >
              📦 Track Order
            </motion.button>
          </Link>

          <Link href="/products">
            <MagneticButton className={styles.shopButton}>
              Continue Shopping →
            </MagneticButton>
          </Link>
        </motion.div>

        {/* Fun fact */}
        <motion.div
          className={styles.funFact}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
        >
          <span className={styles.funFactIcon}>💡</span>
          <p className={styles.funFactText}>
            <strong>Did you know?</strong> Babies recognize their mother&apos;s 
            voice from birth. Talk, sing, and read to your little one often!
          </p>
        </motion.div>
      </div>
    </main>
  );
}