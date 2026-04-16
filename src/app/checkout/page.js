'use client';

/**
 * Checkout Page - Multi-step checkout with animated transitions
 * Features: Step navigation, address form, payment, order review
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { useCartStore } from '@/store/cartSlice';
import CheckoutSteps from '@/components/checkout/CheckoutSteps/CheckoutSteps';
import AddressForm from '@/components/checkout/AddressForm/AddressForm';
import PaymentMethods from '@/components/checkout/PaymentMethods/PaymentMethods';
import OrderSummary from '@/components/checkout/OrderSummary/OrderSummary';
import EmptyCart from '@/components/cart/EmptyCart/EmptyCart';
import styles from './checkout.module.css';

const stepVariants = {
  initial: (direction) => ({
    x: direction > 0 ? 100 : -100,
    opacity: 0,
  }),
  animate: {
    x: 0,
    opacity: 1,
    transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] },
  },
  exit: (direction) => ({
    x: direction > 0 ? -100 : 100,
    opacity: 0,
    transition: { duration: 0.3 },
  }),
};

export default function CheckoutPage() {
  const [currentStep, setCurrentStep] = useState(2); // Start at shipping (1=cart, 2=shipping, 3=payment, 4=confirm)
  const [direction, setDirection] = useState(1);
  const [shippingAddress, setShippingAddress] = useState(null);
  const router = useRouter();
  const { items, clearCart } = useCartStore();

  if (items.length === 0) {
    return <EmptyCart />;
  }

  const goToStep = (step) => {
    setDirection(step > currentStep ? 1 : -1);
    setCurrentStep(step);
  };

  const handleAddressSubmit = (address) => {
    setShippingAddress(address);
    goToStep(3);
  };

  const handlePaymentSubmit = (paymentData) => {
    // Simulate order placement
    setTimeout(() => {
      clearCart();
      router.push('/checkout/success');
    }, 1500);
  };

  return (
    <main className={styles.main}>
      <div className="container">
        {/* Steps indicator */}
        <CheckoutSteps currentStep={currentStep} />

        <div className={styles.grid}>
          {/* Main content */}
          <div className={styles.content}>
            <AnimatePresence mode="wait" custom={direction}>
              {/* Step 2: Shipping */}
              {currentStep === 2 && (
                <motion.div
                  key="shipping"
                  custom={direction}
                  variants={stepVariants}
                  initial="initial"
                  animate="animate"
                  exit="exit"
                >
                  <AddressForm
                    onSubmit={handleAddressSubmit}
                    onBack={() => router.push('/cart')}
                  />
                </motion.div>
              )}

              {/* Step 3: Payment */}
              {currentStep === 3 && (
                <motion.div
                  key="payment"
                  custom={direction}
                  variants={stepVariants}
                  initial="initial"
                  animate="animate"
                  exit="exit"
                >
                  <PaymentMethods
                    onSubmit={handlePaymentSubmit}
                    onBack={() => goToStep(2)}
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Sidebar */}
          <div className={styles.sidebar}>
            <OrderSummary showItems />

            {/* Delivery address (after step 2) */}
            {shippingAddress && currentStep > 2 && (
              <motion.div
                className={styles.addressPreview}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <div className={styles.previewHeader}>
                  <h4>📦 Delivering to</h4>
                  <button
                    className={styles.editBtn}
                    onClick={() => goToStep(2)}
                  >
                    Edit
                  </button>
                </div>
                <p className={styles.previewName}>{shippingAddress.name}</p>
                <p className={styles.previewAddress}>
                  {shippingAddress.line1}
                  {shippingAddress.line2 && `, ${shippingAddress.line2}`}
                </p>
                <p className={styles.previewAddress}>
                  {shippingAddress.city}, {shippingAddress.state} - {shippingAddress.pincode}
                </p>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}