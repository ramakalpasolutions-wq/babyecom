'use client';

/**
 * Accordion - Expandable/collapsible content panels
 * Used for FAQ page, product details, filter sections
 * Supports single and multi-expand modes
 */

import { useState, useCallback, useRef, useEffect, createContext, useContext } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiChevronDown, FiPlus, FiMinus } from 'react-icons/fi';
import styles from './Accordion.module.css';

/* ─── Context for accordion group ─── */
const AccordionContext = createContext(null);

/**
 * AccordionGroup - Manages state for multiple accordion items
 */
export function AccordionGroup({
  children,
  allowMultiple = false,
  defaultOpen = [],
  onChange,
  className = '',
  variant = 'default', // 'default' | 'bordered' | 'separated' | 'minimal'
  iconStyle = 'chevron', // 'chevron' | 'plus'
}) {
  const [openItems, setOpenItems] = useState(new Set(defaultOpen));

  const toggleItem = useCallback(
    (id) => {
      setOpenItems((prev) => {
        const newSet = new Set(prev);

        if (newSet.has(id)) {
          newSet.delete(id);
        } else {
          if (!allowMultiple) {
            newSet.clear();
          }
          newSet.add(id);
        }

        onChange?.([...newSet]);
        return newSet;
      });
    },
    [allowMultiple, onChange]
  );

  const isOpen = useCallback(
    (id) => openItems.has(id),
    [openItems]
  );

  const openAll = useCallback(() => {
    // Requires item ids to be known - handled via children
  }, []);

  const closeAll = useCallback(() => {
    setOpenItems(new Set());
    onChange?.([]);
  }, [onChange]);

  return (
    <AccordionContext.Provider
      value={{ toggleItem, isOpen, openAll, closeAll, variant, iconStyle }}
    >
      <div
        className={`${styles.accordionGroup} ${styles[variant]} ${className}`}
        role="list"
      >
        {children}
      </div>
    </AccordionContext.Provider>
  );
}

/**
 * AccordionItem - Individual expandable panel
 */
export function AccordionItem({
  id,
  title,
  subtitle,
  icon,
  badge,
  children,
  disabled = false,
  className = '',
  defaultOpen = false,
  headerClassName = '',
  contentClassName = '',
}) {
  const context = useContext(AccordionContext);

  // Standalone mode (no group)
  const [standaloneOpen, setStandaloneOpen] = useState(defaultOpen);
  const contentRef = useRef(null);
  const [contentHeight, setContentHeight] = useState(0);

  const isControlled = context !== null;
  const isOpen = isControlled ? context.isOpen(id) : standaloneOpen;
  const variant = context?.variant || 'default';
  const iconStyle = context?.iconStyle || 'chevron';

  const toggle = useCallback(() => {
    if (disabled) return;

    if (isControlled) {
      context.toggleItem(id);
    } else {
      setStandaloneOpen((prev) => !prev);
    }
  }, [disabled, isControlled, context, id]);

  // Measure content height for smooth animation
  useEffect(() => {
    if (contentRef.current) {
      const observer = new ResizeObserver((entries) => {
        for (const entry of entries) {
          setContentHeight(entry.contentRect.height);
        }
      });

      observer.observe(contentRef.current);
      return () => observer.disconnect();
    }
  }, [children]);

  // Animation variants
  const contentVariants = {
    hidden: {
      height: 0,
      opacity: 0,
      transition: {
        height: {
          duration: 0.3,
          ease: [0.16, 1, 0.3, 1],
        },
        opacity: {
          duration: 0.2,
        },
      },
    },
    visible: {
      height: 'auto',
      opacity: 1,
      transition: {
        height: {
          duration: 0.4,
          ease: [0.16, 1, 0.3, 1],
        },
        opacity: {
          duration: 0.3,
          delay: 0.1,
        },
      },
    },
  };

  const iconVariants = {
    closed: { rotate: 0 },
    open: { rotate: iconStyle === 'chevron' ? 180 : 45 },
  };

  return (
    <div
      className={`
        ${styles.accordionItem} 
        ${styles[variant]}
        ${isOpen ? styles.open : ''} 
        ${disabled ? styles.disabled : ''} 
        ${className}
      `}
      role="listitem"
    >
      {/* Header / Trigger */}
      <button
        className={`${styles.accordionHeader} ${headerClassName}`}
        onClick={toggle}
        disabled={disabled}
        aria-expanded={isOpen}
        aria-controls={`accordion-content-${id}`}
        id={`accordion-header-${id}`}
        type="button"
      >
        <div className={styles.headerLeft}>
          {/* Optional icon */}
          {icon && <span className={styles.headerIcon}>{icon}</span>}

          {/* Title & subtitle */}
          <div className={styles.headerText}>
            <span className={styles.headerTitle}>{title}</span>
            {subtitle && (
              <span className={styles.headerSubtitle}>{subtitle}</span>
            )}
          </div>
        </div>

        <div className={styles.headerRight}>
          {/* Optional badge */}
          {badge && <span className={styles.headerBadge}>{badge}</span>}

          {/* Toggle icon */}
          <motion.span
            className={styles.toggleIcon}
            variants={iconVariants}
            animate={isOpen ? 'open' : 'closed'}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            {iconStyle === 'plus' ? (
              isOpen ? <FiMinus /> : <FiPlus />
            ) : (
              <FiChevronDown />
            )}
          </motion.span>
        </div>
      </button>

      {/* Content */}
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="content"
            id={`accordion-content-${id}`}
            role="region"
            aria-labelledby={`accordion-header-${id}`}
            className={styles.accordionContent}
            variants={contentVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
            style={{ overflow: 'hidden' }}
          >
            <div
              ref={contentRef}
              className={`${styles.contentInner} ${contentClassName}`}
            >
              {children}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/**
 * Default export - Simple standalone accordion
 */
export default function Accordion({
  items = [],
  allowMultiple = false,
  defaultOpen = [],
  variant = 'default',
  iconStyle = 'chevron',
  className = '',
  onChange,
}) {
  return (
    <AccordionGroup
      allowMultiple={allowMultiple}
      defaultOpen={defaultOpen}
      variant={variant}
      iconStyle={iconStyle}
      className={className}
      onChange={onChange}
    >
      {items.map((item, index) => (
        <AccordionItem
          key={item.id || index}
          id={item.id || index}
          title={item.title}
          subtitle={item.subtitle}
          icon={item.icon}
          badge={item.badge}
          disabled={item.disabled}
        >
          {typeof item.content === 'string' ? (
            <p>{item.content}</p>
          ) : (
            item.content
          )}
        </AccordionItem>
      ))}
    </AccordionGroup>
  );
}