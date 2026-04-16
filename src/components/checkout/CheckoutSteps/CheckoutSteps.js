'use client';

/**
 * CheckoutSteps - Animated step indicator for checkout flow
 * Features: Step progress animation, active/completed states, connecting lines
 */

import { motion } from 'framer-motion';
import styles from './CheckoutSteps.module.css';

const steps = [
  { id: 1, label: 'Cart', icon: '🛒' },
  { id: 2, label: 'Shipping', icon: '📦' },
  { id: 3, label: 'Payment', icon: '💳' },
  { id: 4, label: 'Confirm', icon: '✅' },
];

export default function CheckoutSteps({ currentStep = 1 }) {
  return (
    <div className={styles.container}>
      <div className={styles.steps}>
        {steps.map((step, index) => {
          const isCompleted = currentStep > step.id;
          const isActive = currentStep === step.id;
          const isUpcoming = currentStep < step.id;

          return (
            <div key={step.id} className={styles.stepWrapper}>
              {/* Connecting line */}
              {index > 0 && (
                <div className={styles.lineWrapper}>
                  <div className={styles.lineTrack} />
                  <motion.div
                    className={styles.lineFill}
                    initial={{ width: 0 }}
                    animate={{
                      width: isCompleted || isActive ? '100%' : '0%',
                    }}
                    transition={{ duration: 0.6, delay: 0.2, ease: 'easeOut' }}
                  />
                </div>
              )}

              {/* Step circle */}
              <motion.div
                className={`${styles.step} ${isActive ? styles.active : ''} ${isCompleted ? styles.completed : ''} ${isUpcoming ? styles.upcoming : ''}`}
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: index * 0.1, type: 'spring', stiffness: 300 }}
              >
                <motion.div
                  className={styles.stepCircle}
                  animate={isActive ? {
                    boxShadow: [
                      '0 0 0 0 rgba(255,107,157,0.4)',
                      '0 0 0 10px rgba(255,107,157,0)',
                    ],
                  } : {}}
                  transition={isActive ? {
                    duration: 1.5,
                    repeat: Infinity,
                    ease: 'easeOut',
                  } : {}}
                >
                  {isCompleted ? (
                    <motion.svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.4 }}
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </motion.svg>
                  ) : (
                    <span className={styles.stepIcon}>{step.icon}</span>
                  )}
                </motion.div>

                <span className={styles.stepLabel}>{step.label}</span>
              </motion.div>
            </div>
          );
        })}
      </div>
    </div>
  );
}