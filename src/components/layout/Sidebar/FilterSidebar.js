// src/components/layout/Sidebar/FilterSidebar.js
'use client';

/**
 * FilterSidebar Component
 * Complete filter panel with price range, categories, brands,
 * colors, sizes, and ratings
 */

import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useFilterContext } from '@/context/FilterContext';
import { getAllCategories } from '@/data/categories';
import { getAllBrands } from '@/data/brands';
import { COLOR_OPTIONS } from '@/lib/constants';
import styles from './FilterSidebar.module.css';

const categories = getAllCategories();
const brands = getAllBrands().slice(0, 12);

// ─── Collapsible Section ──────────────────────────────────────
function FilterSection({ title, children, defaultOpen = true }) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className="border-b border-gray-100 pb-4 mb-4 last:border-0 last:mb-0">
      <button
        onClick={() => setIsOpen((p) => !p)}
        className="w-full flex items-center justify-between py-1 group"
        aria-expanded={isOpen}
      >
        <span className="text-sm font-bold text-gray-900 uppercase tracking-wider">
          {title}
        </span>
        <motion.svg
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.2 }}
          className="w-4 h-4 text-gray-400 group-hover:text-[#FF6B9D] transition-colors"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </motion.svg>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <div className="pt-3">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ─── Price Range Slider ───────────────────────────────────────
function PriceRangeFilter() {
  const { filters, updateFilter } = useFilterContext();
  const [localMin, setLocalMin] = useState(filters.priceMin);
  const [localMax, setLocalMax] = useState(filters.priceMax);
  const MAX = 10000;

  const handleMinChange = (e) => {
    const val = Math.min(Number(e.target.value), localMax - 100);
    setLocalMin(val);
  };
  const handleMaxChange = (e) => {
    const val = Math.max(Number(e.target.value), localMin + 100);
    setLocalMax(val);
  };
  const handleApply = () => {
    updateFilter('priceMin', localMin);
    updateFilter('priceMax', localMax);
  };

  const minPct = (localMin / MAX) * 100;
  const maxPct = (localMax / MAX) * 100;

  return (
    <div>
      {/* Price display */}
      <div className="flex items-center justify-between mb-3">
        <span className="text-sm font-semibold text-gray-700">
          ₹{localMin.toLocaleString('en-IN')}
        </span>
        <span className="text-xs text-gray-400">to</span>
        <span className="text-sm font-semibold text-gray-700">
          ₹{localMax.toLocaleString('en-IN')}
        </span>
      </div>

      {/* Dual range slider track */}
      <div className="relative h-2 mb-4">
        <div className="absolute inset-0 bg-gray-200 rounded-full" />
        <div
          className="absolute h-full bg-gradient-to-r from-[#FF6B9D] to-[#6C5CE7] rounded-full"
          style={{ left: `${minPct}%`, right: `${100 - maxPct}%` }}
        />
        {/* Min thumb */}
        <input
          type="range"
          min={0}
          max={MAX}
          step={100}
          value={localMin}
          onChange={handleMinChange}
          onMouseUp={handleApply}
          onTouchEnd={handleApply}
          className={styles.rangeInput}
        />
        {/* Max thumb */}
        <input
          type="range"
          min={0}
          max={MAX}
          step={100}
          value={localMax}
          onChange={handleMaxChange}
          onMouseUp={handleApply}
          onTouchEnd={handleApply}
          className={styles.rangeInput}
        />
      </div>

      {/* Quick price presets */}
      <div className="flex flex-wrap gap-1.5">
        {[
          { label: 'Under ₹500', min: 0, max: 500 },
          { label: '₹500-₹1K', min: 500, max: 1000 },
          { label: '₹1K-₹3K', min: 1000, max: 3000 },
          { label: '₹3K+', min: 3000, max: 10000 },
        ].map((preset) => (
          <button
            key={preset.label}
            onClick={() => {
              setLocalMin(preset.min);
              setLocalMax(preset.max);
              updateFilter('priceMin', preset.min);
              updateFilter('priceMax', preset.max);
            }}
            className={`text-xs px-2.5 py-1 rounded-full border transition-all ${
              localMin === preset.min && localMax === preset.max
                ? 'bg-[#FF6B9D] text-white border-[#FF6B9D]'
                : 'border-gray-200 text-gray-600 hover:border-[#FF6B9D] hover:text-[#FF6B9D]'
            }`}
          >
            {preset.label}
          </button>
        ))}
      </div>
    </div>
  );
}

// ─── Checkbox Filter ──────────────────────────────────────────
function CheckboxFilter({ items, filterKey, labelKey = 'name', valueKey = 'slug', countKey = 'productCount', showCount = true, maxVisible = 6 }) {
  const { filters, toggleArrayFilter } = useFilterContext();
  const [showAll, setShowAll] = useState(false);
  const visible = showAll ? items : items.slice(0, maxVisible);

  return (
    <div className="space-y-2">
      {visible.map((item) => {
        const value = item[valueKey];
        const label = item[labelKey];
        const count = item[countKey];
        const isChecked = filters[filterKey]?.includes(value);

        return (
          <label
            key={value}
            className="flex items-center gap-2.5 cursor-pointer group"
          >
            <div className="relative flex-shrink-0">
              <input
                type="checkbox"
                checked={isChecked}
                onChange={() => toggleArrayFilter(filterKey, value)}
                className="sr-only"
              />
              <div
                className={`w-4 h-4 rounded border-2 flex items-center justify-center transition-all ${
                  isChecked
                    ? 'bg-[#FF6B9D] border-[#FF6B9D]'
                    : 'border-gray-300 group-hover:border-[#FF6B9D]'
                }`}
              >
                {isChecked && (
                  <motion.svg
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="w-2.5 h-2.5 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </motion.svg>
                )}
              </div>
            </div>
            <span className={`text-sm flex-1 transition-colors ${isChecked ? 'text-[#FF6B9D] font-semibold' : 'text-gray-600 group-hover:text-gray-900'}`}>
              {label}
            </span>
            {showCount && count && (
              <span className="text-xs text-gray-400">({count > 999 ? `${(count/1000).toFixed(1)}k` : count})</span>
            )}
          </label>
        );
      })}

      {items.length > maxVisible && (
        <button
          onClick={() => setShowAll((p) => !p)}
          className="text-xs font-semibold text-[#6C5CE7] hover:text-[#FF6B9D] transition-colors mt-1"
        >
          {showAll ? '− Show Less' : `+ Show ${items.length - maxVisible} More`}
        </button>
      )}
    </div>
  );
}

// ─── Color Filter ─────────────────────────────────────────────
function ColorFilter() {
  const { filters, toggleArrayFilter } = useFilterContext();

  return (
    <div className="flex flex-wrap gap-2">
      {COLOR_OPTIONS.map((color) => {
        const isSelected = filters.colors?.includes(color.name);
        return (
          <button
            key={color.name}
            onClick={() => toggleArrayFilter('colors', color.name)}
            title={color.name}
            className={`relative w-7 h-7 rounded-full border-2 transition-all ${
              isSelected ? 'border-[#FF6B9D] scale-110' : 'border-transparent hover:border-gray-300'
            }`}
            style={{
              background: color.value.startsWith('linear')
                ? color.value
                : color.value,
              boxShadow: color.value === '#FFFFFF' ? 'inset 0 0 0 1px #e5e7eb' : 'none',
            }}
          >
            {isSelected && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute inset-0 rounded-full flex items-center justify-center"
              >
                <svg className="w-3 h-3 text-white drop-shadow" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                </svg>
              </motion.div>
            )}
          </button>
        );
      })}
    </div>
  );
}

// ─── Rating Filter ────────────────────────────────────────────
function RatingFilter() {
  const { filters, updateFilter } = useFilterContext();

  return (
    <div className="space-y-2">
      {[4, 3, 2, 1].map((rating) => (
        <button
          key={rating}
          onClick={() => updateFilter('rating', filters.rating === rating ? 0 : rating)}
          className={`w-full flex items-center gap-2 px-3 py-2 rounded-xl transition-all ${
            filters.rating === rating
              ? 'bg-[#FF6B9D]/10 border border-[#FF6B9D]'
              : 'hover:bg-gray-50 border border-transparent'
          }`}
        >
          <div className="flex text-[#FECA57] text-sm">
            {Array.from({ length: 5 }, (_, i) => (
              <span key={i}>{i < rating ? '★' : '☆'}</span>
            ))}
          </div>
          <span className="text-xs text-gray-600 font-medium">{rating}+ Stars</span>
        </button>
      ))}
    </div>
  );
}

// ─── Size Filter ──────────────────────────────────────────────
function SizeFilter() {
  const { filters, toggleArrayFilter } = useFilterContext();
  const sizes = ['0-3M', '3-6M', '6-12M', '1-2Y', '2-3Y', '3-4Y', '4-5Y', '5-6Y', '6-7Y', '7-8Y', 'XS', 'S', 'M', 'L', 'XL'];

  return (
    <div className="flex flex-wrap gap-2">
      {sizes.map((size) => {
        const isSelected = filters.sizes?.includes(size);
        return (
          <button
            key={size}
            onClick={() => toggleArrayFilter('sizes', size)}
            className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
              isSelected
                ? 'bg-[#FF6B9D] text-white border-[#FF6B9D]'
                : 'border-gray-200 text-gray-600 hover:border-[#FF6B9D] hover:text-[#FF6B9D]'
            }`}
          >
            {size}
          </button>
        );
      })}
    </div>
  );
}

// ─── Main FilterSidebar ───────────────────────────────────────
export default function FilterSidebar({ isDrawer = false, onClose }) {
  const { filters, activeFilterCount, resetFilters, updateFilter } = useFilterContext();

  return (
    <aside
      className={`${styles.sidebar} ${isDrawer ? styles.sidebarDrawer : styles.sidebarStatic}`}
      aria-label="Product filters"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-5 pb-4 border-b border-gray-100">
        <div className="flex items-center gap-2">
          <svg className="w-4 h-4 text-[#FF6B9D]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
          </svg>
          <span className="font-bold text-gray-900 text-sm">Filters</span>
          {activeFilterCount > 0 && (
            <span className="bg-[#FF6B9D] text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full min-w-[18px] text-center">
              {activeFilterCount}
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          {activeFilterCount > 0 && (
            <button
              onClick={resetFilters}
              className="text-xs font-semibold text-[#6C5CE7] hover:text-[#FF6B9D] transition-colors"
            >
              Clear All
            </button>
          )}
          {isDrawer && onClose && (
            <button
              onClick={onClose}
              className="w-8 h-8 flex items-center justify-center rounded-xl bg-gray-100 hover:bg-gray-200 transition-colors"
              aria-label="Close filters"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          )}
        </div>
      </div>

      {/* Scrollable filters area */}
      <div className={styles.filtersScrollArea}>
        {/* Quick toggles */}
        <div className="flex flex-wrap gap-2 mb-5">
          {[
            { key: 'inStock', label: '✅ In Stock' },
            { key: 'onSale', label: '🔥 On Sale' },
          ].map(({ key, label }) => (
            <button
              key={key}
              onClick={() => updateFilter(key, !filters[key])}
              className={`text-xs font-semibold px-3 py-1.5 rounded-full border transition-all ${
                filters[key]
                  ? 'bg-[#FF6B9D] text-white border-[#FF6B9D]'
                  : 'border-gray-200 text-gray-600 hover:border-[#FF6B9D]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Price Range */}
        <FilterSection title="Price Range">
          <PriceRangeFilter />
        </FilterSection>

        {/* Categories */}
        <FilterSection title="Categories">
          <CheckboxFilter
            items={categories}
            filterKey="categories"
            valueKey="slug"
            labelKey="name"
            countKey="productCount"
          />
        </FilterSection>

        {/* Brands */}
        <FilterSection title="Brands" defaultOpen={false}>
          <CheckboxFilter
            items={brands}
            filterKey="brands"
            valueKey="slug"
            labelKey="name"
            countKey="productCount"
          />
        </FilterSection>

        {/* Colors */}
        <FilterSection title="Colors" defaultOpen={false}>
          <ColorFilter />
        </FilterSection>

        {/* Sizes */}
        <FilterSection title="Sizes" defaultOpen={false}>
          <SizeFilter />
        </FilterSection>

        {/* Rating */}
        <FilterSection title="Customer Rating" defaultOpen={false}>
          <RatingFilter />
        </FilterSection>
      </div>
    </aside>
  );
}