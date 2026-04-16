'use client';

/**
 * AddressForm - Shipping address form with validation
 * Features: Animated field labels, validation states, saved address selection
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './AddressForm.module.css';

const SAVED_ADDRESSES = [
  {
    id: 'addr1',
    name: 'John Doe',
    phone: '9876543210',
    line1: '123 Main Street, Apt 4B',
    line2: 'Koramangala',
    city: 'Bangalore',
    state: 'Karnataka',
    pincode: '560034',
    type: 'Home',
    isDefault: true,
  },
  {
    id: 'addr2',
    name: 'John Doe',
    phone: '9876543210',
    line1: '456 Tech Park, Building C',
    line2: 'Whitefield',
    city: 'Bangalore',
    state: 'Karnataka',
    pincode: '560066',
    type: 'Work',
    isDefault: false,
  },
];

const INDIAN_STATES = [
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh',
  'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand',
  'Karnataka', 'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur',
  'Meghalaya', 'Mizoram', 'Nagaland', 'Odisha', 'Punjab',
  'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana', 'Tripura',
  'Uttar Pradesh', 'Uttarakhand', 'West Bengal', 'Delhi',
];

export default function AddressForm({ onSubmit, onBack }) {
  const [selectedAddress, setSelectedAddress] = useState(SAVED_ADDRESSES[0]?.id || null);
  const [showNewForm, setShowNewForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    line1: '',
    line2: '',
    city: '',
    state: '',
    pincode: '',
    type: 'Home',
  });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  const validate = (data) => {
    const errs = {};
    if (!data.name?.trim()) errs.name = 'Full name is required';
    if (!data.phone?.trim()) errs.phone = 'Phone number is required';
    else if (!/^[6-9]\d{9}$/.test(data.phone)) errs.phone = 'Invalid phone number';
    if (!data.line1?.trim()) errs.line1 = 'Address is required';
    if (!data.city?.trim()) errs.city = 'City is required';
    if (!data.state?.trim()) errs.state = 'State is required';
    if (!data.pincode?.trim()) errs.pincode = 'PIN code is required';
    else if (!/^\d{6}$/.test(data.pincode)) errs.pincode = 'Invalid PIN code';
    return errs;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (touched[name]) {
      const newErrors = validate({ ...formData, [name]: value });
      setErrors(prev => ({ ...prev, [name]: newErrors[name] || null }));
    }
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched(prev => ({ ...prev, [name]: true }));
    const newErrors = validate(formData);
    setErrors(prev => ({ ...prev, [name]: newErrors[name] || null }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!showNewForm && selectedAddress) {
      const addr = SAVED_ADDRESSES.find(a => a.id === selectedAddress);
      onSubmit?.(addr);
      return;
    }

    const validationErrors = validate(formData);
    setErrors(validationErrors);
    setTouched(Object.keys(formData).reduce((acc, key) => ({ ...acc, [key]: true }), {}));

    if (Object.keys(validationErrors).length === 0) {
      onSubmit?.(formData);
    }
  };

  const renderField = (name, label, type = 'text', options = {}) => (
    <div className={`${styles.field} ${errors[name] && touched[name] ? styles.fieldError : ''} ${formData[name] ? styles.fieldFilled : ''}`}>
      <label className={styles.label} htmlFor={name}>{label}</label>
      {type === 'select' ? (
        <select
          id={name}
          name={name}
          value={formData[name]}
          onChange={handleChange}
          onBlur={handleBlur}
          className={styles.select}
        >
          <option value="">Select {label}</option>
          {options.items?.map(item => (
            <option key={item} value={item}>{item}</option>
          ))}
        </select>
      ) : (
        <input
          type={type}
          id={name}
          name={name}
          value={formData[name]}
          onChange={handleChange}
          onBlur={handleBlur}
          className={styles.input}
          placeholder={options.placeholder || ''}
          maxLength={options.maxLength}
        />
      )}
      <AnimatePresence>
        {errors[name] && touched[name] && (
          <motion.span
            className={styles.errorText}
            initial={{ opacity: 0, y: -5, height: 0 }}
            animate={{ opacity: 1, y: 0, height: 'auto' }}
            exit={{ opacity: 0, y: -5, height: 0 }}
          >
            {errors[name]}
          </motion.span>
        )}
      </AnimatePresence>
    </div>
  );

  return (
    <div className={styles.container}>
      <motion.h2
        className={styles.title}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        📦 Shipping Address
      </motion.h2>

      {/* Saved addresses */}
      {SAVED_ADDRESSES.length > 0 && !showNewForm && (
        <div className={styles.savedAddresses}>
          <p className={styles.sectionLabel}>Saved Addresses</p>
          <div className={styles.addressList}>
            {SAVED_ADDRESSES.map((addr, index) => (
              <motion.div
                key={addr.id}
                className={`${styles.addressCard} ${selectedAddress === addr.id ? styles.addressSelected : ''}`}
                onClick={() => setSelectedAddress(addr.id)}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
              >
                <div className={styles.addressRadio}>
                  <div className={`${styles.radioOuter} ${selectedAddress === addr.id ? styles.radioChecked : ''}`}>
                    {selectedAddress === addr.id && (
                      <motion.div
                        className={styles.radioInner}
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: 'spring', stiffness: 500 }}
                      />
                    )}
                  </div>
                </div>
                <div className={styles.addressInfo}>
                  <div className={styles.addressTop}>
                    <strong>{addr.name}</strong>
                    <span className={styles.addressType}>{addr.type}</span>
                    {addr.isDefault && <span className={styles.defaultBadge}>Default</span>}
                  </div>
                  <p className={styles.addressText}>
                    {addr.line1}, {addr.line2}
                  </p>
                  <p className={styles.addressText}>
                    {addr.city}, {addr.state} - {addr.pincode}
                  </p>
                  <p className={styles.addressPhone}>📞 {addr.phone}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.button
            className={styles.addNewButton}
            onClick={() => setShowNewForm(true)}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="12" y1="5" x2="12" y2="19" />
              <line x1="5" y1="12" x2="19" y2="12" />
            </svg>
            Add New Address
          </motion.button>
        </div>
      )}

      {/* New address form */}
      <AnimatePresence>
        {showNewForm && (
          <motion.form
            className={styles.form}
            onSubmit={handleSubmit}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
          >
            {SAVED_ADDRESSES.length > 0 && (
              <motion.button
                type="button"
                className={styles.backToSaved}
                onClick={() => setShowNewForm(false)}
                whileHover={{ x: -3 }}
              >
                ← Back to saved addresses
              </motion.button>
            )}

            <div className={styles.formGrid}>
              {renderField('name', 'Full Name', 'text', { placeholder: 'John Doe' })}
              {renderField('phone', 'Phone Number', 'tel', { placeholder: '9876543210', maxLength: 10 })}
              {renderField('line1', 'Address Line 1', 'text', { placeholder: 'House/Flat No, Street' })}
              {renderField('line2', 'Address Line 2 (Optional)', 'text', { placeholder: 'Landmark, Area' })}
              {renderField('city', 'City', 'text', { placeholder: 'Bangalore' })}
              {renderField('state', 'State', 'select', { items: INDIAN_STATES })}
              {renderField('pincode', 'PIN Code', 'text', { placeholder: '560034', maxLength: 6 })}
            </div>

            {/* Address type */}
            <div className={styles.typeSelector}>
              <p className={styles.typeLabel}>Address Type:</p>
              <div className={styles.typeOptions}>
                {['Home', 'Work', 'Other'].map(type => (
                  <motion.button
                    key={type}
                    type="button"
                    className={`${styles.typeOption} ${formData.type === type ? styles.typeActive : ''}`}
                    onClick={() => setFormData(prev => ({ ...prev, type }))}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {type === 'Home' ? '🏠' : type === 'Work' ? '🏢' : '📍'} {type}
                  </motion.button>
                ))}
              </div>
            </div>
          </motion.form>
        )}
      </AnimatePresence>

      {/* Action buttons */}
      <div className={styles.actions}>
        {onBack && (
          <motion.button
            type="button"
            className={styles.backButton}
            onClick={onBack}
            whileHover={{ x: -3 }}
            whileTap={{ scale: 0.95 }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M19 12H5M12 19l-7-7 7-7" />
            </svg>
            Back to Cart
          </motion.button>
        )}
        <motion.button
          type="submit"
          className={styles.continueButton}
          onClick={handleSubmit}
          whileHover={{ scale: 1.02, y: -2 }}
          whileTap={{ scale: 0.98 }}
        >
          Continue to Payment
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </motion.button>
      </div>
    </div>
  );
}