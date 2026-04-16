// src/components/product/QuickView/QuickView.js
'use client';

/**
 * QuickView Component
 * Modal with full product preview, image gallery, and add to cart
 */

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { formatPrice } from '@/lib/utils';
import { useCartStore } from '@/store/cartStore';
import StarRating from '@/components/ui/StarRating/StarRating';
import useLockBodyScroll from '@/hooks/useLockBodyScroll';
import styles from './QuickView.module.css';

export default function QuickView({ product, onClose }) {
  const [selectedColor, setSelectedColor] = useState(product?.colors?.[0]?.name || '');
  const [selectedSize, setSelectedSize] = useState(product?.sizes?.[0] || '');
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(0);
  const [isAdding, setIsAdding] = useState(false);
  const addItem = useCartStore((s) => s.addItem);

  useLockBodyScroll(true);

  // Close on Escape
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onClose]);

  const handleAddToCart = async () => {
    if (!product) return;
    setIsAdding(true);
    await new Promise((r) => setTimeout(r, 500));
    addItem(product, quantity, { color: selectedColor, size: selectedSize });
    setIsAdding(false);
    onClose();
  };

  if (!product) return null;

  const images = product.images?.length
    ? product.images
    : [null, null, null];

  const emojis = {
    'Clothing': '👕', 'Toys & Games': '🧸', 'Feeding & Nursing': '🍼',
    'Diapering': '🧷', 'Bath & Skin Care': '🛁', 'Footwear': '👟',
    'Gear & Safety': '🚗', 'Nursery': '🛏️', 'Health & Safety': '🏥', 'Maternity': '🤰'
  };

  return (
    <AnimatePresence>
      <div className={styles.overlay} onClick={onClose} role="dialog" aria-modal="true" aria-label={`Quick view: ${product.name}`}>
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        />

        {/* Modal */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.92, y: 20 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          onClick={(e) => e.stopPropagation()}
          className={styles.modal}
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-10 w-8 h-8 flex items-center justify-center rounded-full bg-gray-100 hover:bg-red-100 hover:text-red-500 transition-colors"
            aria-label="Close quick view"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          <div className={styles.modalGrid}>
            {/* ─── Left: Images ────────────────────── */}
            <div className="space-y-3">
              {/* Main image */}
              <div className="aspect-square rounded-2xl bg-gradient-to-br from-gray-100 to-gray-200 overflow-hidden relative">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeImage}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="absolute inset-0 flex items-center justify-center text-8xl"
                  >
                    {emojis[product.category] || '🎁'}
                  </motion.div>
                </AnimatePresence>

                {/* Badges */}
                <div className="absolute top-3 left-3 flex flex-col gap-1.5">
                  {product.isNew && <span className="bg-[#00D2A0] text-white text-[10px] font-bold px-2 py-0.5 rounded-md">NEW</span>}
                  {product.discount > 0 && <span className="bg-[#FF6B6B] text-white text-[10px] font-bold px-2 py-0.5 rounded-md">{product.discount}% OFF</span>}
                </div>
              </div>

              {/* Thumbnail strip */}
              <div className="flex gap-2">
                {images.slice(0, 4).map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImage(i)}
                    className={`w-16 h-16 rounded-xl overflow-hidden border-2 transition-all ${
                      activeImage === i ? 'border-[#FF6B9D]' : 'border-gray-200 hover:border-gray-400'
                    }`}
                  >
                    <div className="w-full h-full bg-gray-100 flex items-center justify-center text-2xl">
                      {emojis[product.category] || '🎁'}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* ─── Right: Product Info ──────────────── */}
            <div className="flex flex-col">
              {/* Brand */}
              <p className="text-xs font-bold text-[#6C5CE7] uppercase tracking-widest mb-1">
                {product.brand}
              </p>

              {/* Name */}
              <h2 className="text-xl font-bold text-gray-900 leading-snug mb-3"
                style={{ fontFamily: "'Fredoka', sans-serif" }}>
                {product.name}
              </h2>

              {/* Rating */}
              <div className="flex items-center gap-2 mb-3">
                <StarRating rating={product.rating} size="sm" />
                <span className="text-sm text-gray-500">({product.reviewCount} reviews)</span>
              </div>

              {/* Price */}
              <div className="flex items-center gap-3 mb-4">
                <span className="text-2xl font-bold text-gray-900">
                  {formatPrice(product.price)}
                </span>
                {product.originalPrice > product.price && (
                  <>
                    <span className="text-base text-gray-400 line-through">
                      {formatPrice(product.originalPrice)}
                    </span>
                    <span className="bg-green-100 text-green-700 text-xs font-bold px-2 py-0.5 rounded-md">
                      {product.discount}% off
                    </span>
                  </>
                )}
              </div>

              {/* Short description */}
              <p className="text-sm text-gray-500 leading-relaxed mb-4">
                {product.shortDescription}
              </p>

              {/* Color selector */}
              {product.colors?.length > 0 && (
                <div className="mb-4">
                  <p className="text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">
                    Color: <span className="text-[#FF6B9D] normal-case font-semibold">{selectedColor}</span>
                  </p>
                  <div className="flex gap-2 flex-wrap">
                    {product.colors.map((c) => (
                      <button
                        key={c.name}
                        onClick={() => setSelectedColor(c.name)}
                        title={c.name}
                        className={`w-7 h-7 rounded-full border-2 transition-all ${
                          selectedColor === c.name
                            ? 'border-[#FF6B9D] scale-110'
                            : 'border-gray-200 hover:border-gray-400'
                        }`}
                        style={{ background: c.value }}
                      />
                    ))}
                  </div>
                </div>
              )}

              {/* Size selector */}
              {product.sizes?.length > 0 && (
                <div className="mb-4">
                  <p className="text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">Size</p>
                  <div className="flex gap-2 flex-wrap">
                    {product.sizes.map((s) => (
                      <button
                        key={s}
                        onClick={() => setSelectedSize(s)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
                          selectedSize === s
                            ? 'bg-[#FF6B9D] text-white border-[#FF6B9D]'
                            : 'border-gray-200 text-gray-600 hover:border-[#FF6B9D]'
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Quantity */}
              <div className="flex items-center gap-3 mb-5">
                <p className="text-xs font-bold text-gray-700 uppercase tracking-wider">Qty</p>
                <div className="flex items-center border border-gray-200 rounded-xl overflow-hidden">
                  <button
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="w-9 h-9 flex items-center justify-center text-gray-600 hover:bg-gray-100 transition-colors font-bold"
                  >
                    −
                  </button>
                  <span className="w-10 text-center text-sm font-bold">{quantity}</span>
                  <button
                    onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                    className="w-9 h-9 flex items-center justify-center text-gray-600 hover:bg-gray-100 transition-colors font-bold"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* CTA buttons */}
              <div className="flex gap-3 mt-auto">
                <motion.button
                  onClick={handleAddToCart}
                  disabled={isAdding}
                  whileTap={{ scale: 0.97 }}
                  className="flex-1 py-3 bg-gradient-to-r from-[#FF6B9D] to-[#6C5CE7] text-white font-bold rounded-xl hover:opacity-90 transition-opacity flex items-center justify-center gap-2 disabled:opacity-60"
                >
                  {isAdding ? (
                    <><div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" /> Adding...</>
                  ) : (
                    <><span>🛒</span> Add to Cart</>
                  )}
                </motion.button>

                <Link
                  href={`/products/${product.slug}`}
                  onClick={onClose}
                  className="px-4 py-3 border-2 border-gray-200 text-gray-700 font-bold rounded-xl hover:border-[#6C5CE7] hover:text-[#6C5CE7] transition-all text-sm flex items-center gap-1 whitespace-nowrap"
                >
                  View Details →
                </Link>
              </div>

              {/* Delivery info */}
              <div className="mt-4 p-3 bg-green-50 rounded-xl">
                <p className="text-xs text-green-700 font-medium flex items-center gap-1">
                  <span>🚚</span> Free delivery on orders above ₹499
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}