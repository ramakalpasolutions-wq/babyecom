'use client';

/**
 * Dropdown - Animated dropdown menu component
 * Supports single/multi select, search, and custom rendering
 * Auto-positions to stay within viewport
 */

import {
  useState,
  useRef,
  useCallback,
  useEffect,
  useMemo,
} from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiChevronDown, FiCheck, FiSearch, FiX } from 'react-icons/fi';
import styles from './Dropdown.module.css';

export default function Dropdown({
  options = [],
  value,
  onChange,
  placeholder = 'Select...',
  label,
  error,
  helperText,
  disabled = false,
  searchable = false,
  clearable = false,
  multiple = false,
  size = 'md', // 'sm' | 'md' | 'lg'
  variant = 'default', // 'default' | 'outlined' | 'filled'
  className = '',
  menuClassName = '',
  renderOption,
  renderValue,
  emptyMessage = 'No options found',
  maxHeight = 280,
  id,
  name,
  required = false,
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [highlightedIndex, setHighlightedIndex] = useState(-1);
  const containerRef = useRef(null);
  const inputRef = useRef(null);
  const listRef = useRef(null);
  const [dropDirection, setDropDirection] = useState('down'); // 'up' | 'down'

  // Normalize value to array for multi-select
  const selectedValues = useMemo(() => {
    if (multiple) {
      return Array.isArray(value) ? value : [];
    }
    return value !== undefined && value !== null ? [value] : [];
  }, [value, multiple]);

  // Filter options based on search
  const filteredOptions = useMemo(() => {
    if (!searchQuery) return options;

    return options.filter((option) => {
      const label = typeof option === 'string' ? option : option.label;
      return label.toLowerCase().includes(searchQuery.toLowerCase());
    });
  }, [options, searchQuery]);

  // Get option value and label
  const getOptionValue = useCallback(
    (option) => (typeof option === 'string' ? option : option.value),
    []
  );

  const getOptionLabel = useCallback(
    (option) => (typeof option === 'string' ? option : option.label),
    []
  );

  const getOptionDisabled = useCallback(
    (option) => (typeof option === 'object' ? option.disabled : false),
    []
  );

  // Check if option is selected
  const isSelected = useCallback(
    (option) => selectedValues.includes(getOptionValue(option)),
    [selectedValues, getOptionValue]
  );

  // Handle option selection
  const selectOption = useCallback(
    (option) => {
      const optionValue = getOptionValue(option);

      if (multiple) {
        const newValues = isSelected(option)
          ? selectedValues.filter((v) => v !== optionValue)
          : [...selectedValues, optionValue];
        onChange?.(newValues);
      } else {
        onChange?.(optionValue);
        setIsOpen(false);
        setSearchQuery('');
      }
    },
    [multiple, isSelected, selectedValues, getOptionValue, onChange]
  );

  // Clear selection
  const clearSelection = useCallback(
    (e) => {
      e.stopPropagation();
      onChange?.(multiple ? [] : null);
      setSearchQuery('');
    },
    [multiple, onChange]
  );

  // Determine drop direction
  useEffect(() => {
    if (!isOpen || !containerRef.current) return;

    const rect = containerRef.current.getBoundingClientRect();
    const spaceBelow = window.innerHeight - rect.bottom;
    const spaceAbove = rect.top;

    if (spaceBelow < maxHeight && spaceAbove > spaceBelow) {
      setDropDirection('up');
    } else {
      setDropDirection('down');
    }
  }, [isOpen, maxHeight]);

  // Toggle dropdown
  const toggleDropdown = useCallback(() => {
    if (disabled) return;
    setIsOpen((prev) => !prev);
    setHighlightedIndex(-1);
    setSearchQuery('');
  }, [disabled]);

  // Close on outside click
  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setIsOpen(false);
        setSearchQuery('');
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen]);

  // Keyboard navigation
  const handleKeyDown = useCallback(
    (e) => {
      if (!isOpen) {
        if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowDown') {
          e.preventDefault();
          setIsOpen(true);
          return;
        }
      }

      switch (e.key) {
        case 'ArrowDown':
          e.preventDefault();
          setHighlightedIndex((prev) => {
            const nextIndex = prev + 1;
            return nextIndex >= filteredOptions.length ? 0 : nextIndex;
          });
          break;

        case 'ArrowUp':
          e.preventDefault();
          setHighlightedIndex((prev) => {
            const nextIndex = prev - 1;
            return nextIndex < 0 ? filteredOptions.length - 1 : nextIndex;
          });
          break;

        case 'Enter':
          e.preventDefault();
          if (highlightedIndex >= 0 && filteredOptions[highlightedIndex]) {
            const option = filteredOptions[highlightedIndex];
            if (!getOptionDisabled(option)) {
              selectOption(option);
            }
          }
          break;

        case 'Escape':
          e.preventDefault();
          setIsOpen(false);
          setSearchQuery('');
          break;

        default:
          break;
      }
    },
    [isOpen, highlightedIndex, filteredOptions, selectOption, getOptionDisabled]
  );

  // Scroll highlighted option into view
  useEffect(() => {
    if (highlightedIndex >= 0 && listRef.current) {
      const items = listRef.current.querySelectorAll('[data-option]');
      items[highlightedIndex]?.scrollIntoView({ block: 'nearest' });
    }
  }, [highlightedIndex]);

  // Focus search input when opened
  useEffect(() => {
    if (isOpen && searchable && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen, searchable]);

  // Get display value
  const displayValue = useMemo(() => {
    if (selectedValues.length === 0) return null;

    if (renderValue) {
      const selectedOptions = options.filter((opt) =>
        selectedValues.includes(getOptionValue(opt))
      );
      return renderValue(selectedOptions);
    }

    if (multiple) {
      return `${selectedValues.length} selected`;
    }

    const selected = options.find(
      (opt) => getOptionValue(opt) === selectedValues[0]
    );
    return selected ? getOptionLabel(selected) : null;
  }, [selectedValues, options, getOptionValue, getOptionLabel, renderValue, multiple]);

  // Dropdown menu animation
  const menuVariants = {
    hidden: {
      opacity: 0,
      y: dropDirection === 'down' ? -8 : 8,
      scale: 0.98,
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.2,
        ease: [0.16, 1, 0.3, 1],
      },
    },
    exit: {
      opacity: 0,
      y: dropDirection === 'down' ? -8 : 8,
      scale: 0.98,
      transition: { duration: 0.15 },
    },
  };

  return (
    <div
      ref={containerRef}
      className={`
        ${styles.dropdown}
        ${styles[size]}
        ${styles[variant]}
        ${isOpen ? styles.open : ''}
        ${disabled ? styles.disabled : ''}
        ${error ? styles.error : ''}
        ${className}
      `}
      onKeyDown={handleKeyDown}
    >
      {/* Label */}
      {label && (
        <label className={styles.label} htmlFor={id}>
          {label}
          {required && <span className={styles.required}>*</span>}
        </label>
      )}

      {/* Trigger */}
      <button
        type="button"
        className={styles.trigger}
        onClick={toggleDropdown}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-label={label || placeholder}
        disabled={disabled}
        id={id}
      >
        <span
          className={`${styles.triggerValue} ${!displayValue ? styles.placeholder : ''}`}
        >
          {displayValue || placeholder}
        </span>

        <span className={styles.triggerIcons}>
          {/* Clear button */}
          {clearable && selectedValues.length > 0 && (
            <span
              className={styles.clearBtn}
              onClick={clearSelection}
              role="button"
              aria-label="Clear selection"
              tabIndex={-1}
            >
              <FiX />
            </span>
          )}

          {/* Chevron */}
          <motion.span
            className={styles.chevron}
            animate={{ rotate: isOpen ? 180 : 0 }}
            transition={{ duration: 0.2 }}
          >
            <FiChevronDown />
          </motion.span>
        </span>
      </button>

      {/* Hidden input for forms */}
      {name && (
        <input
          type="hidden"
          name={name}
          value={multiple ? JSON.stringify(selectedValues) : selectedValues[0] || ''}
        />
      )}

      {/* Dropdown menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className={`${styles.menu} ${styles[dropDirection]} ${menuClassName}`}
            variants={menuVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            style={{ maxHeight }}
          >
            {/* Search input */}
            {searchable && (
              <div className={styles.searchContainer}>
                <FiSearch className={styles.searchIcon} />
                <input
                  ref={inputRef}
                  type="text"
                  className={styles.searchInput}
                  placeholder="Search..."
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setHighlightedIndex(0);
                  }}
                  onClick={(e) => e.stopPropagation()}
                />
              </div>
            )}

            {/* Options list */}
            <ul
              ref={listRef}
              className={styles.optionList}
              role="listbox"
              aria-multiselectable={multiple}
              style={{ maxHeight: maxHeight - (searchable ? 48 : 0) }}
            >
              {filteredOptions.length === 0 ? (
                <li className={styles.emptyMessage}>{emptyMessage}</li>
              ) : (
                filteredOptions.map((option, index) => {
                  const optionValue = getOptionValue(option);
                  const optionLabel = getOptionLabel(option);
                  const optionDisabled = getOptionDisabled(option);
                  const selected = isSelected(option);
                  const highlighted = index === highlightedIndex;

                  return (
                    <li
                      key={optionValue}
                      className={`
                        ${styles.option}
                        ${selected ? styles.optionSelected : ''}
                        ${highlighted ? styles.optionHighlighted : ''}
                        ${optionDisabled ? styles.optionDisabled : ''}
                      `}
                      onClick={() => {
                        if (!optionDisabled) selectOption(option);
                      }}
                      onMouseEnter={() => setHighlightedIndex(index)}
                      role="option"
                      aria-selected={selected}
                      aria-disabled={optionDisabled}
                      data-option
                    >
                      {renderOption ? (
                        renderOption(option, { selected, highlighted })
                      ) : (
                        <>
                          {/* Checkbox for multi-select */}
                          {multiple && (
                            <span
                              className={`${styles.checkbox} ${selected ? styles.checkboxChecked : ''}`}
                            >
                              {selected && <FiCheck />}
                            </span>
                          )}

                          <span className={styles.optionLabel}>{optionLabel}</span>

                          {/* Check icon for single select */}
                          {!multiple && selected && (
                            <FiCheck className={styles.checkIcon} />
                          )}

                          {/* Description if available */}
                          {option.description && (
                            <span className={styles.optionDescription}>
                              {option.description}
                            </span>
                          )}
                        </>
                      )}
                    </li>
                  );
                })
              )}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Error / Helper text */}
      {(error || helperText) && (
        <span className={`${styles.helperText} ${error ? styles.errorText : ''}`}>
          {error || helperText}
        </span>
      )}
    </div>
  );
}