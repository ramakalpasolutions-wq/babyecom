'use client';

/**
 * Input Component - Animated form input with floating label
 * Features: floating label, validation states, icons, animated focus
 */

import { useState, forwardRef, useId } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './Input.module.css';
import { cn } from '@/lib/utils';

const Input = forwardRef(({
  label,
  type = 'text',
  name,
  value,
  defaultValue,
  placeholder,
  error,
  success,
  helperText,
  icon: Icon,
  rightIcon: RightIcon,
  onRightIconClick,
  disabled = false,
  required = false,
  className,
  containerClassName,
  labelClassName,
  onChange,
  onFocus,
  onBlur,
  autoComplete,
  maxLength,
  min,
  max,
  pattern,
  rows,
  ...props
}, ref) => {
  const [isFocused, setIsFocused] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const uniqueId = useId();
  const inputId = props.id || `input-${uniqueId}`;

  const isTextarea = type === 'textarea';
  const inputType = type === 'password' && showPassword ? 'text' : type;
  const hasValue = value !== undefined ? value !== '' : false;
  const isFloating = isFocused || hasValue || placeholder;

  const handleFocus = (e) => {
    setIsFocused(true);
    onFocus?.(e);
  };

  const handleBlur = (e) => {
    setIsFocused(false);
    onBlur?.(e);
  };

  const handlePasswordToggle = () => {
    setShowPassword(prev => !prev);
  };

  const getStateClass = () => {
    if (error) return styles.error;
    if (success) return styles.success;
    if (isFocused) return styles.focused;
    return '';
  };

  const InputTag = isTextarea ? 'textarea' : 'input';

  return (
    <div className={cn(styles.container, containerClassName)}>
      <div className={cn(styles.inputWrapper, getStateClass(), disabled && styles.disabled)}>
        {/* Left Icon */}
        {Icon && (
          <span className={styles.leftIcon}>
            <Icon size={18} />
          </span>
        )}

        {/* Input Field */}
        <InputTag
          ref={ref}
          id={inputId}
          name={name}
          type={isTextarea ? undefined : inputType}
          value={value}
          defaultValue={defaultValue}
          placeholder={isFocused ? placeholder : ' '}
          disabled={disabled}
          required={required}
          autoComplete={autoComplete}
          maxLength={maxLength}
          min={min}
          max={max}
          pattern={pattern}
          rows={isTextarea ? (rows || 4) : undefined}
          className={cn(
            styles.input,
            Icon && styles.hasLeftIcon,
            (RightIcon || type === 'password') && styles.hasRightIcon,
            isTextarea && styles.textarea,
            className
          )}
          onChange={onChange}
          onFocus={handleFocus}
          onBlur={handleBlur}
          aria-invalid={!!error}
          aria-describedby={error ? `${inputId}-error` : helperText ? `${inputId}-helper` : undefined}
          {...props}
        />

        {/* Floating Label */}
        {label && (
          <label
            htmlFor={inputId}
            className={cn(
              styles.label,
              isFloating && styles.labelFloating,
              Icon && styles.labelWithIcon,
              labelClassName
            )}
          >
            {label}
            {required && <span className={styles.required}>*</span>}
          </label>
        )}

        {/* Focus Line Animation */}
        <motion.span
          className={styles.focusLine}
          initial={false}
          animate={{
            scaleX: isFocused ? 1 : 0,
            backgroundColor: error ? '#FF6B6B' : success ? '#00D2A0' : '#FF6B9D'
          }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
        />

        {/* Right Icon / Password Toggle */}
        {type === 'password' ? (
          <button
            type="button"
            className={styles.rightIcon}
            onClick={handlePasswordToggle}
            tabIndex={-1}
            aria-label={showPassword ? 'Hide password' : 'Show password'}
          >
            {showPassword ? (
              <EyeOffIcon size={18} />
            ) : (
              <EyeIcon size={18} />
            )}
          </button>
        ) : RightIcon ? (
          <button
            type="button"
            className={cn(styles.rightIcon, onRightIconClick && styles.rightIconClickable)}
            onClick={onRightIconClick}
            tabIndex={-1}
          >
            <RightIcon size={18} />
          </button>
        ) : null}

        {/* Character Count */}
        {maxLength && (
          <span className={styles.charCount}>
            {(value?.length || 0)}/{maxLength}
          </span>
        )}
      </div>

      {/* Error / Helper Text */}
      <AnimatePresence mode="wait">
        {error && (
          <motion.p
            key="error"
            id={`${inputId}-error`}
            className={styles.errorText}
            initial={{ opacity: 0, y: -5, height: 0 }}
            animate={{ opacity: 1, y: 0, height: 'auto' }}
            exit={{ opacity: 0, y: -5, height: 0 }}
            transition={{ duration: 0.2 }}
            role="alert"
          >
            <ErrorCircleIcon size={14} />
            {error}
          </motion.p>
        )}
        {!error && helperText && (
          <motion.p
            key="helper"
            id={`${inputId}-helper`}
            className={styles.helperText}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {helperText}
          </motion.p>
        )}
        {success && typeof success === 'string' && !error && (
          <motion.p
            key="success"
            className={styles.successText}
            initial={{ opacity: 0, y: -5, height: 0 }}
            animate={{ opacity: 1, y: 0, height: 'auto' }}
            exit={{ opacity: 0, y: -5, height: 0 }}
            transition={{ duration: 0.2 }}
          >
            <CheckCircleIcon size={14} />
            {success}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
});

Input.displayName = 'Input';

// Inline SVG Icons for the component
function EyeIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

function EyeOffIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
      <line x1="1" y1="1" x2="23" y2="23" />
    </svg>
  );
}

function ErrorCircleIcon({ size = 14 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z" />
    </svg>
  );
}

function CheckCircleIcon({ size = 14 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
    </svg>
  );
}

export default Input;