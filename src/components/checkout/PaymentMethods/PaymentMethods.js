'use client';

/**
 * PaymentMethods - Payment method selection and card form
 * Features: Animated selection, card form with formatting, UPI option
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './PaymentMethods.module.css';

const PAYMENT_METHODS = [
  {
    id: 'card',
    name: 'Credit / Debit Card',
    icon: '💳',
    description: 'Visa, Mastercard, RuPay',
  },
  {
    id: 'upi',
    name: 'UPI',
    icon: '📱',
    description: 'Google Pay, PhonePe, Paytm',
  },
  {
    id: 'netbanking',
    name: 'Net Banking',
    icon: '🏦',
    description: 'All major banks supported',
  },
  {
    id: 'cod',
    name: 'Cash on Delivery',
    icon: '💰',
    description: '₹40 extra handling fee',
  },
];

const UPI_APPS = [
  { id: 'gpay', name: 'Google Pay', color: '#4285F4' },
  { id: 'phonepe', name: 'PhonePe', color: '#5F259F' },
  { id: 'paytm', name: 'Paytm', color: '#00BAF2' },
  { id: 'other', name: 'Other UPI', color: '#666' },
];

export default function PaymentMethods({ onSubmit, onBack }) {
  const [selectedMethod, setSelectedMethod] = useState('card');
  const [cardData, setCardData] = useState({
    number: '',
    name: '',
    expiry: '',
    cvv: '',
  });
  const [upiId, setUpiId] = useState('');
  const [saveCard, setSaveCard] = useState(false);
  const [errors, setErrors] = useState({});

  // Format card number with spaces
  const formatCardNumber = (value) => {
    const cleaned = value.replace(/\D/g, '').slice(0, 16);
    return cleaned.replace(/(.{4})/g, '$1 ').trim();
  };

  // Format expiry date
  const formatExpiry = (value) => {
    const cleaned = value.replace(/\D/g, '').slice(0, 4);
    if (cleaned.length >= 3) {
      return `${cleaned.slice(0, 2)}/${cleaned.slice(2)}`;
    }
    return cleaned;
  };

  const handleCardChange = (e) => {
    const { name, value } = e.target;
    let formatted = value;

    if (name === 'number') formatted = formatCardNumber(value);
    if (name === 'expiry') formatted = formatExpiry(value);
    if (name === 'cvv') formatted = value.replace(/\D/g, '').slice(0, 3);

    setCardData(prev => ({ ...prev, [name]: formatted }));
  };

  // Detect card type from number
  const getCardType = (number) => {
    const cleaned = number.replace(/\s/g, '');
    if (/^4/.test(cleaned)) return 'visa';
    if (/^5[1-5]/.test(cleaned)) return 'mastercard';
    if (/^6/.test(cleaned)) return 'rupay';
    return null;
  };

  const cardType = getCardType(cardData.number);

  const handleSubmit = () => {
    const newErrors = {};

    if (selectedMethod === 'card') {
      if (cardData.number.replace(/\s/g, '').length < 16) newErrors.number = 'Invalid card number';
      if (!cardData.name.trim()) newErrors.name = 'Name is required';
      if (cardData.expiry.length < 5) newErrors.expiry = 'Invalid expiry';
      if (cardData.cvv.length < 3) newErrors.cvv = 'Invalid CVV';
    }

    if (selectedMethod === 'upi') {
      if (!upiId.trim() || !upiId.includes('@')) newErrors.upi = 'Invalid UPI ID';
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      onSubmit?.({
        method: selectedMethod,
        ...(selectedMethod === 'card' ? { card: cardData } : {}),
        ...(selectedMethod === 'upi' ? { upiId } : {}),
      });
    }
  };

  return (
    <div className={styles.container}>
      <motion.h2
        className={styles.title}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        💳 Payment Method
      </motion.h2>

      {/* Payment method selection */}
      <div className={styles.methods}>
        {PAYMENT_METHODS.map((method, index) => (
          <motion.div
            key={method.id}
            className={`${styles.methodCard} ${selectedMethod === method.id ? styles.methodActive : ''}`}
            onClick={() => setSelectedMethod(method.id)}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.99 }}
          >
            <div className={styles.methodRadio}>
              <div className={`${styles.radioOuter} ${selectedMethod === method.id ? styles.radioChecked : ''}`}>
                {selectedMethod === method.id && (
                  <motion.div
                    className={styles.radioInner}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 500 }}
                  />
                )}
              </div>
            </div>
            <span className={styles.methodIcon}>{method.icon}</span>
            <div className={styles.methodInfo}>
              <span className={styles.methodName}>{method.name}</span>
              <span className={styles.methodDesc}>{method.description}</span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Payment form based on selection */}
      <AnimatePresence mode="wait">
        {/* Card form */}
        {selectedMethod === 'card' && (
          <motion.div
            key="card-form"
            className={styles.paymentForm}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
          >
            {/* Card preview */}
            <div className={styles.cardPreview}>
              <div className={styles.cardFront}>
                <div className={styles.cardChip} />
                <div className={styles.cardTypeIcon}>
                  {cardType === 'visa' && 'VISA'}
                  {cardType === 'mastercard' && 'MC'}
                  {cardType === 'rupay' && 'RuPay'}
                </div>
                <div className={styles.cardNumber}>
                  {cardData.number || '•••• •••• •••• ••••'}
                </div>
                <div className={styles.cardBottom}>
                  <div>
                    <div className={styles.cardLabel}>CARD HOLDER</div>
                    <div className={styles.cardValue}>
                      {cardData.name || 'YOUR NAME'}
                    </div>
                  </div>
                  <div>
                    <div className={styles.cardLabel}>EXPIRES</div>
                    <div className={styles.cardValue}>
                      {cardData.expiry || 'MM/YY'}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className={styles.cardFields}>
              <div className={`${styles.field} ${styles.fullWidth}`}>
                <label>Card Number</label>
                <input
                  type="text"
                  name="number"
                  value={cardData.number}
                  onChange={handleCardChange}
                  placeholder="1234 5678 9012 3456"
                  maxLength={19}
                  className={errors.number ? styles.inputError : ''}
                />
                {errors.number && <span className={styles.errorText}>{errors.number}</span>}
              </div>

              <div className={`${styles.field} ${styles.fullWidth}`}>
                <label>Cardholder Name</label>
                <input
                  type="text"
                  name="name"
                  value={cardData.name}
                  onChange={handleCardChange}
                  placeholder="John Doe"
                  className={errors.name ? styles.inputError : ''}
                />
                {errors.name && <span className={styles.errorText}>{errors.name}</span>}
              </div>

              <div className={styles.fieldRow}>
                <div className={styles.field}>
                  <label>Expiry Date</label>
                  <input
                    type="text"
                    name="expiry"
                    value={cardData.expiry}
                    onChange={handleCardChange}
                    placeholder="MM/YY"
                    maxLength={5}
                    className={errors.expiry ? styles.inputError : ''}
                  />
                  {errors.expiry && <span className={styles.errorText}>{errors.expiry}</span>}
                </div>
                <div className={styles.field}>
                  <label>CVV</label>
                  <input
                    type="password"
                    name="cvv"
                    value={cardData.cvv}
                    onChange={handleCardChange}
                    placeholder="•••"
                    maxLength={3}
                    className={errors.cvv ? styles.inputError : ''}
                  />
                  {errors.cvv && <span className={styles.errorText}>{errors.cvv}</span>}
                </div>
              </div>

              <label className={styles.saveCard}>
                <input
                  type="checkbox"
                  checked={saveCard}
                  onChange={(e) => setSaveCard(e.target.checked)}
                />
                <span>Save card for faster checkout</span>
              </label>
            </div>
          </motion.div>
        )}

        {/* UPI form */}
        {selectedMethod === 'upi' && (
          <motion.div
            key="upi-form"
            className={styles.paymentForm}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className={styles.upiApps}>
              {UPI_APPS.map((app, i) => (
                <motion.div
                  key={app.id}
                  className={styles.upiApp}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.05 }}
                  whileHover={{ scale: 1.05, y: -3 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <div
                    className={styles.upiIcon}
                    style={{ background: app.color }}
                  >
                    {app.name.charAt(0)}
                  </div>
                  <span className={styles.upiName}>{app.name}</span>
                </motion.div>
              ))}
            </div>

            <div className={styles.upiDivider}>
              <span>OR enter UPI ID</span>
            </div>

            <div className={`${styles.field} ${styles.fullWidth}`}>
              <input
                type="text"
                value={upiId}
                onChange={(e) => setUpiId(e.target.value)}
                placeholder="username@upi"
                className={errors.upi ? styles.inputError : ''}
              />
              {errors.upi && <span className={styles.errorText}>{errors.upi}</span>}
            </div>
          </motion.div>
        )}

        {/* Net banking */}
        {selectedMethod === 'netbanking' && (
          <motion.div
            key="netbanking-form"
            className={styles.paymentForm}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
          >
            <p className={styles.infoText}>
              You will be redirected to your bank&apos;s website to complete the payment.
            </p>
            <select className={styles.bankSelect}>
              <option value="">Select your bank</option>
              <option value="sbi">State Bank of India</option>
              <option value="hdfc">HDFC Bank</option>
              <option value="icici">ICICI Bank</option>
              <option value="axis">Axis Bank</option>
              <option value="kotak">Kotak Mahindra Bank</option>
              <option value="pnb">Punjab National Bank</option>
            </select>
          </motion.div>
        )}

        {/* COD */}
        {selectedMethod === 'cod' && (
          <motion.div
            key="cod-form"
            className={styles.paymentForm}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className={styles.codInfo}>
              <span className={styles.codIcon}>💰</span>
              <div>
                <p className={styles.codTitle}>Pay when you receive</p>
                <p className={styles.codDesc}>
                  An additional ₹40 handling fee applies for Cash on Delivery orders.
                  Please keep exact change ready.
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Actions */}
      <div className={styles.actions}>
        {onBack && (
          <motion.button
            className={styles.backButton}
            onClick={onBack}
            whileHover={{ x: -3 }}
            whileTap={{ scale: 0.95 }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M19 12H5M12 19l-7-7 7-7" />
            </svg>
            Back
          </motion.button>
        )}
        <motion.button
          className={styles.payButton}
          onClick={handleSubmit}
          whileHover={{ scale: 1.02, y: -2 }}
          whileTap={{ scale: 0.98 }}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          </svg>
          Place Order
        </motion.button>
      </div>
    </div>
  );
}