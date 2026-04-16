'use client';

/**
 * SearchBar Component
 * Animated search with live suggestions and category filters
 */

import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { searchProducts } from '@/data/products';
import { debounce, formatPrice } from '@/lib/utils';

const POPULAR_SEARCHES = [
  'Baby romper', 'Stroller', 'Soft toys', 'Diapers',
  'Baby shampoo', 'Educational toys', 'Baby carrier', 'Blanket',
];

export default function SearchBar({ isOpen, onClose }) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const inputRef = useRef(null);
  const containerRef = useRef(null);
  const router = useRouter();

  // Focus input when opened
  useEffect(() => {
    if (isOpen && inputRef.current) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  // Close on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        onClose?.();
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [onClose]);

  // Debounced search
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const performSearch = useCallback(
    debounce((q) => {
      if (q.trim().length < 2) {
        setResults([]);
        setIsLoading(false);
        return;
      }
      setIsLoading(true);
      setTimeout(() => {
        const found = searchProducts(q);
        setResults(found.slice(0, 6));
        setIsLoading(false);
      }, 200);
    }, 300),
    []
  );

  const handleChange = (e) => {
    const val = e.target.value;
    setQuery(val);
    if (val.trim()) {
      setIsLoading(true);
      performSearch(val);
    } else {
      setResults([]);
      setIsLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) {
      router.push(`/search?q=${encodeURIComponent(query.trim())}`);
      onClose?.();
    }
  };

  const handleSuggestionClick = (slug) => {
    router.push(`/product/${slug}`);
    onClose?.();
    setQuery('');
  };

  const handlePopularClick = (term) => {
    setQuery(term);
    performSearch(term);
  };

  const showDropdown = isFocused && (query.length > 0 || results.length === 0);

  return (
    <div ref={containerRef} className="relative w-full max-w-2xl">
      {/* Search Input */}
      <form onSubmit={handleSubmit}>
        <div
          className={`relative flex items-center rounded-2xl border-2 transition-all duration-300 bg-white ${
            isFocused
              ? 'border-[#FF6B9D] shadow-[0_0_0_4px_rgba(255,107,157,0.15)]'
              : 'border-gray-200 shadow-sm'
          }`}
        >
          {/* Search icon */}
          <div className="pl-4 text-gray-400">
            {isLoading ? (
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                className="w-5 h-5 border-2 border-[#FF6B9D] border-t-transparent rounded-full"
              />
            ) : (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            )}
          </div>

          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={handleChange}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setTimeout(() => setIsFocused(false), 200)}
            placeholder="Search for baby products, brands..."
            className="flex-1 py-3 px-3 bg-transparent outline-none text-gray-800 placeholder-gray-400 text-sm"
            autoComplete="off"
          />

          {/* Clear button */}
          <AnimatePresence>
            {query && (
              <motion.button
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                type="button"
                onClick={() => { setQuery(''); setResults([]); inputRef.current?.focus(); }}
                className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </motion.button>
            )}
          </AnimatePresence>

          {/* Search button */}
          <button
            type="submit"
            className="m-1.5 px-5 py-2 bg-gradient-to-r from-[#FF6B9D] to-[#6C5CE7] text-white rounded-xl text-sm font-semibold hover:opacity-90 transition-opacity"
          >
            Search
          </button>
        </div>
      </form>

      {/* Dropdown */}
      <AnimatePresence>
        {showDropdown && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full left-0 right-0 mt-2 bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden z-50"
          >
            {/* Results */}
            {results.length > 0 ? (
              <div>
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider px-4 pt-3 pb-1">
                  Products
                </p>
                {results.map((product, i) => (
                  <motion.button
                    key={product.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.04 }}
                    onClick={() => handleSuggestionClick(product.slug)}
                    className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition-colors text-left group"
                  >
                    {/* Product image placeholder */}
                    <div className="w-12 h-12 rounded-lg bg-gray-100 flex-shrink-0 overflow-hidden">
                      <div className="w-full h-full bg-gradient-to-br from-pink-100 to-purple-100 flex items-center justify-center text-lg">
                        🧸
                      </div>
                    </div>

                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-800 truncate group-hover:text-[#FF6B9D] transition-colors">
                        {product.name}
                      </p>
                      <p className="text-xs text-gray-500">{product.category}</p>
                    </div>

                    <div className="flex-shrink-0 text-right">
                      <p className="text-sm font-bold text-[#FF6B9D]">{formatPrice(product.price)}</p>
                      {product.discount > 0 && (
                        <p className="text-xs text-green-600">{product.discount}% off</p>
                      )}
                    </div>
                  </motion.button>
                ))}

                {/* View all results */}
                <div className="border-t border-gray-100 p-3">
                  <button
                    onClick={handleSubmit}
                    className="w-full text-center text-sm text-[#6C5CE7] font-semibold hover:text-[#FF6B9D] transition-colors py-1"
                  >
                    View all results for &quot;{query}&quot; →
                  </button>
                </div>
              </div>
            ) : query.length >= 2 && !isLoading ? (
              /* No results */
              <div className="p-6 text-center">
                <div className="text-3xl mb-2">🔍</div>
                <p className="text-gray-600 font-medium">No results for &quot;{query}&quot;</p>
                <p className="text-gray-400 text-sm mt-1">Try a different search term</p>
              </div>
            ) : (
              /* Popular searches */
              <div className="p-4">
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">
                  Popular Searches
                </p>
                <div className="flex flex-wrap gap-2">
                  {POPULAR_SEARCHES.map((term) => (
                    <button
                      key={term}
                      onClick={() => handlePopularClick(term)}
                      className="px-3 py-1.5 bg-gray-100 hover:bg-pink-50 hover:text-[#FF6B9D] rounded-full text-sm text-gray-600 transition-colors"
                    >
                      {term}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}