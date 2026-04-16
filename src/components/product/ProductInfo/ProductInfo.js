// src/components/product/ProductInfo/ProductInfo.js
'use client';

/**
 * ProductInfo Component
 * Main product information panel with all selectors and CTAs
 */

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import PriceDisplay from './PriceDisplay';
import SizeSelector from './SizeSelector';
import ColorSelector from './ColorSelector';
import QuantitySelector from './QuantitySelector';
import StarRating from '@/components/ui/StarRating/StarRating';
import MagneticButton from '@/components/effects/MagneticButton/MagneticButton';
import { useCartStore } from '@/store/cartStore';
import { formatNumber } from '@/lib/utils';
import styles from './ProductInfo.module.css';

export default function ProductInfo({ product }) {
  const [selectedColor, setSelectedColor] = useState(product?.colors?.[0]?.name || '');
  const [selectedSize, setSelectedSize] = useState(product?.sizes?.[0] || '');
  const [quantity, setQuantity] = useState(1);
  const [isAddingToCart, setIsAddingToCart] = useState(false);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [addedToCart, setAddedToCart] = useState(false);
  const addItem = useCartStore((s) => s.addItem);

  const handleAddToCart = async () => {
    if (!product?.inStock || isAddingToCart) return;
    setIsAddingToCart(true);
    await new Promise((r) => setTimeout(r, 700));
    addItem(product, quantity, { color: selectedColor, size: selectedSize });
    setIsAddingToCart(false);
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 3000);
  };

  if (!product) return null;

  return (
    <div className={styles.productInfo}>
      {/* Brand link */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}>
        <Link
          href={`/brands/${product.brandSlug}`}
          className="inline-block text-xs font-bold text-[#6C5CE7] uppercase tracking-widest hover:text-[#FF6B9D] transition-colors mb-2"
        >
          {product.brand} ↗
        </Link>
      </motion.div>

      {/* Product name */}
      <motion.h1
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.5 }}
        className="text-2xl md:text-3xl font-bold text-gray-900 leading-tight mb-3"
        style={{ fontFamily: "'Fredoka', sans-serif" }}
      >
        {product.name}
      </motion.h1>

      {/* Rating & reviews */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        className="flex items-center flex-wrap gap-3 mb-4"
      >
        <StarRating rating={product.rating} size="md" showValue />
        <a href="#reviews" className="text-sm text-gray-500 hover:text-[#FF6B9D] transition-colors">
          {formatNumber(product.reviewCount)} reviews
        </a>
        {product.inStock ? (
          <span className="flex items-center gap-1 text-sm font-semibold text-green-600">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            In Stock
          </span>
        ) : (
          <span className="text-sm font-semibold text-red-500">Out of Stock</span>
        )}
      </motion.div>

      {/* Price */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="mb-5 pb-5 border-b border-gray-100"
      >
        <PriceDisplay
          price={product.price}
          originalPrice={product.originalPrice}
          discount={product.discount}
        />
      </motion.div>

      {/* Short description */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.25 }}
        className="text-gray-600 text-sm leading-relaxed mb-5"
      >
        {product.shortDescription}
      </motion.p>

      {/* Color selector */}
      {product.colors?.length > 0 && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="mb-4">
          <ColorSelector
            colors={product.colors}
            selectedColor={selectedColor}
            onSelect={setSelectedColor}
          />
        </motion.div>
      )}

      {/* Size selector */}
      {product.sizes?.length > 0 && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }} className="mb-4">
          <SizeSelector
            sizes={product.sizes}
            selectedSize={selectedSize}
            onSelect={setSelectedSize}
          />
        </motion.div>
      )}

      {/* Quantity selector */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="mb-6">
        <QuantitySelector
          quantity={quantity}
          onIncrease={() => setQuantity((q) => Math.min(10, q + 1))}
          onDecrease={() => setQuantity((q) => Math.max(1, q - 1))}
          stockCount={product.stockCount}
        />
      </motion.div>

      {/* CTA Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.45 }}
        className="flex gap-3 mb-5"
      >
        {/* Add to cart */}
        <MagneticButton className="flex-1">
          <motion.button
            onClick={handleAddToCart}
            disabled={!product.inStock || isAddingToCart}
            whileTap={{ scale: 0.97 }}
            className={`w-full py-4 rounded-2xl font-bold text-base flex items-center justify-center gap-2 transition-all ${
              addedToCart
                ? 'bg-green-500 text-white'
                : product.inStock
                ? 'bg-gradient-to-r from-[#FF6B9D] to-[#6C5CE7] text-white hover:opacity-90 shadow-lg shadow-pink-300/30'
                : 'bg-gray-200 text-gray-400 cursor-not-allowed'
            }`}
          >
            {isAddingToCart ? (
              <><div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" /> Adding...</>
            ) : addedToCart ? (
              <><span>✓</span> Added to Cart!</>
            ) : (
              <><span>🛒</span> Add to Cart</>
            )}
          </motion.button>
        </MagneticButton>

        {/* Wishlist */}
        <motion.button
          onClick={() => setIsWishlisted((p) => !p)}
          whileTap={{ scale: 0.9 }}
          className={`w-14 h-14 rounded-2xl border-2 flex items-center justify-center transition-all ${
            isWishlisted
              ? 'border-red-400 bg-red-50 text-red-500'
              : 'border-gray-200 hover:border-red-300 hover:text-red-400 text-gray-400'
          }`}
          aria-label="Add to wishlist"
        >
          <motion.svg
            className="w-5 h-5"
            fill={isWishlisted ? 'currentColor' : 'none'}
            stroke="currentColor"
            viewBox="0 0 24 24"
            animate={isWishlisted ? { scale: [1, 1.3, 1] } : {}}
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8}
              d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </motion.svg>
        </motion.button>
      </motion.div>

      {/* Buy now */}
      {product.inStock && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>
          <Link
            href="/checkout"
            onClick={() => addItem(product, quantity, { color: selectedColor, size: selectedSize })}
            className="block w-full py-3.5 rounded-2xl border-2 border-[#6C5CE7] text-[#6C5CE7] font-bold text-center hover:bg-[#6C5CE7] hover:text-white transition-all duration-300"
          >
            ⚡ Buy Now
          </Link>
        </motion.div>
      )}

      {/* Delivery & offers */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.55 }}
        className="mt-6 space-y-2.5"
      >
        {[
          { icon: '🚚', text: 'Free delivery on orders above ₹499', color: 'green' },
          { icon: '↩️', text: '15-day hassle-free returns', color: 'blue' },
          { icon: '🔒', text: '100% secure payment', color: 'purple' },
          { icon: '🏆', text: 'Genuine product guarantee', color: 'yellow' },
        ].map((item) => (
          <div key={item.text} className="flex items-center gap-2 text-sm text-gray-600">
            <span className="text-base">{item.icon}</span>
            <span>{item.text}</span>
          </div>
        ))}
      </motion.div>

      {/* Product metadata */}
      {(product.material || product.ageGroup) && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-5 pt-5 border-t border-gray-100 space-y-1.5"
        >
          {product.ageGroup && (
            <p className="text-xs text-gray-500">
              <span className="font-semibold text-gray-700">Suitable Age:</span>{' '}
              {product.ageGroup.label}
            </p>
          )}
          {product.material && (
            <p className="text-xs text-gray-500">
              <span className="font-semibold text-gray-700">Material:</span>{' '}
              {product.material}
            </p>
          )}
          {product.gender && product.gender !== 'unisex' && (
            <p className="text-xs text-gray-500">
              <span className="font-semibold text-gray-700">Gender:</span>{' '}
              {product.gender.charAt(0).toUpperCase() + product.gender.slice(1)}
            </p>
          )}
        </motion.div>
      )}
    </div>
  );
}