'use client';

/**
 * Tabs - Animated tab navigation component
 * Supports horizontal and vertical orientation
 * Animated indicator that slides between tabs
 */

import { useState, useRef, useEffect, useCallback, useMemo, createContext, useContext } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './Tabs.module.css';

/* ─── Context ─── */
const TabsContext = createContext(null);

/**
 * Tabs container component
 */
export default function Tabs({
  children,
  defaultValue,
  value: controlledValue,
  onChange,
  orientation = 'horizontal', // 'horizontal' | 'vertical'
  variant = 'default', // 'default' | 'pills' | 'underline' | 'enclosed' | 'soft'
  size = 'md', // 'sm' | 'md' | 'lg'
  fullWidth = false,
  animated = true,
  className = '',
}) {
  const [uncontrolledValue, setUncontrolledValue] = useState(defaultValue);
  const isControlled = controlledValue !== undefined;
  const activeValue = isControlled ? controlledValue : uncontrolledValue;

  const [indicatorStyle, setIndicatorStyle] = useState({});
  const tabListRef = useRef(null);
  const tabRefs = useRef(new Map());

  const setActiveValue = useCallback(
    (val) => {
      if (!isControlled) {
        setUncontrolledValue(val);
      }
      onChange?.(val);
    },
    [isControlled, onChange]
  );

  // Update indicator position
  const updateIndicator = useCallback(() => {
    if (!animated || variant === 'pills' || variant === 'soft') return;

    const activeTab = tabRefs.current.get(activeValue);
    const tabList = tabListRef.current;

    if (!activeTab || !tabList) return;

    const tabRect = activeTab.getBoundingClientRect();
    const listRect = tabList.getBoundingClientRect();

    if (orientation === 'horizontal') {
      setIndicatorStyle({
        left: tabRect.left - listRect.left,
        width: tabRect.width,
        top: 'auto',
        height: variant === 'underline' ? 3 : '100%',
      });
    } else {
      setIndicatorStyle({
        top: tabRect.top - listRect.top,
        height: tabRect.height,
        left: 'auto',
        width: 3,
      });
    }
  }, [activeValue, animated, variant, orientation]);

  useEffect(() => {
    updateIndicator();
    window.addEventListener('resize', updateIndicator);
    return () => window.removeEventListener('resize', updateIndicator);
  }, [updateIndicator]);

  // Register tab ref
  const registerTab = useCallback((value, element) => {
    if (element) {
      tabRefs.current.set(value, element);
    } else {
      tabRefs.current.delete(value);
    }
  }, []);

  const contextValue = useMemo(
    () => ({
      activeValue,
      setActiveValue,
      registerTab,
      orientation,
      variant,
      size,
      animated,
    }),
    [activeValue, setActiveValue, registerTab, orientation, variant, size, animated]
  );

  return (
    <TabsContext.Provider value={contextValue}>
      <div
        className={`
          ${styles.tabs}
          ${styles[orientation]}
          ${styles[variant]}
          ${styles[size]}
          ${fullWidth ? styles.fullWidth : ''}
          ${className}
        `}
      >
        {children}
      </div>
    </TabsContext.Provider>
  );
}

/**
 * TabList - Container for tab triggers
 */
export function TabList({ children, className = '' }) {
  const { orientation, variant, animated } = useContext(TabsContext);
  const listRef = useRef(null);

  // Expose ref for indicator calculations
  const context = useContext(TabsContext);

  return (
    <div
      ref={listRef}
      className={`${styles.tabList} ${className}`}
      role="tablist"
      aria-orientation={orientation}
    >
      {children}

      {/* Animated indicator (for underline and default variants) */}
      {animated && (variant === 'underline' || variant === 'default') && (
        <TabIndicator listRef={listRef} />
      )}
    </div>
  );
}

/**
 * TabIndicator - Animated sliding indicator
 */
function TabIndicator({ listRef }) {
  const { activeValue, orientation, variant } = useContext(TabsContext);
  const [style, setStyle] = useState({});

  useEffect(() => {
    if (!listRef.current) return;

    const list = listRef.current;
    const activeTab = list.querySelector('[data-active="true"]');

    if (!activeTab) return;

    const listRect = list.getBoundingClientRect();
    const tabRect = activeTab.getBoundingClientRect();

    if (orientation === 'horizontal') {
      setStyle({
        left: tabRect.left - listRect.left + list.scrollLeft,
        width: tabRect.width,
        bottom: 0,
        height: variant === 'underline' ? 3 : '100%',
      });
    } else {
      setStyle({
        top: tabRect.top - listRect.top + list.scrollTop,
        height: tabRect.height,
        left: 0,
        width: 3,
      });
    }
  }, [activeValue, listRef, orientation, variant]);

  return (
    <motion.div
      className={styles.indicator}
      layoutId="tab-indicator"
      style={style}
      transition={{
        type: 'spring',
        stiffness: 400,
        damping: 30,
      }}
    />
  );
}

/**
 * Tab - Individual tab trigger button
 */
export function Tab({
  value,
  children,
  disabled = false,
  icon,
  badge,
  className = '',
}) {
  const { activeValue, setActiveValue, registerTab, variant } =
    useContext(TabsContext);
  const ref = useRef(null);
  const isActive = activeValue === value;

  useEffect(() => {
    registerTab(value, ref.current);
    return () => registerTab(value, null);
  }, [value, registerTab]);

  const handleClick = () => {
    if (!disabled) {
      setActiveValue(value);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleClick();
    }
  };

  return (
    <button
      ref={ref}
      className={`
        ${styles.tab}
        ${isActive ? styles.tabActive : ''}
        ${disabled ? styles.tabDisabled : ''}
        ${className}
      `}
      role="tab"
      aria-selected={isActive}
      aria-disabled={disabled}
      data-active={isActive}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      tabIndex={isActive ? 0 : -1}
      type="button"
    >
      {/* Pill/soft background */}
      {(variant === 'pills' || variant === 'soft') && isActive && (
        <motion.span
          className={styles.pillBg}
          layoutId="tab-pill"
          transition={{
            type: 'spring',
            stiffness: 400,
            damping: 30,
          }}
        />
      )}

      <span className={styles.tabContent}>
        {icon && <span className={styles.tabIcon}>{icon}</span>}
        <span className={styles.tabLabel}>{children}</span>
        {badge !== undefined && (
          <span className={styles.tabBadge}>{badge}</span>
        )}
      </span>
    </button>
  );
}

/**
 * TabPanels - Container for tab content panels
 */
export function TabPanels({ children, className = '' }) {
  return (
    <div className={`${styles.tabPanels} ${className}`}>
      {children}
    </div>
  );
}

/**
 * TabPanel - Individual tab content panel
 */
export function TabPanel({ value, children, className = '', forceMount = false }) {
  const { activeValue, animated } = useContext(TabsContext);
  const isActive = activeValue === value;

  if (!isActive && !forceMount) return null;

  const content = (
    <div
      className={`${styles.tabPanel} ${!isActive && forceMount ? styles.tabPanelHidden : ''} ${className}`}
      role="tabpanel"
      aria-hidden={!isActive}
      tabIndex={0}
    >
      {children}
    </div>
  );

  if (!animated) return isActive ? content : null;

  return (
    <AnimatePresence mode="wait">
      {isActive && (
        <motion.div
          key={value}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{
            duration: 0.25,
            ease: [0.16, 1, 0.3, 1],
          }}
          className={`${styles.tabPanel} ${className}`}
          role="tabpanel"
          tabIndex={0}
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
}