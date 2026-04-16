'use client';

/**
 * ProductCard Component
 * Feature-rich product card with hover effects, quick actions, and animations
 */

import { useState, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import PriceTag from '@/components/shared/PriceTag/PriceTag';
import StarRating from '@/components/ui/StarRating/StarRating';
import Badge from '@/components/ui/Badge/Badge';
import { useCartStore } from '@/store/cartStore';
import { truncateText, formatNumber } from '@/lib/utils';
import styles from './ProductCard.module.css';

export default function ProductCard({
  product,
  showDealBadge = false,
  variant = 'default', // default | compact | horizontal
}) {
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [isAddingToCart, setIsAddingToCart] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const addItem = useCartStore((s) => s.addItem);
  const cardRef = useRef(null);

  const handleAddToCart = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (isAddingToCart) return;
    setIsAddingToCart(true);
    await new Promise((r) => setTimeout(r, 600));
    addItem(product, 1);
    setIsAddingToCart(false);
  };

  const handleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsWishlisted((prev) => !prev);
  };

  const images = product.images?.length > 0 ? product.images : ['/images/placeholder.jpg'];
  const hoverImage = images[1] || images[0];

  return (
    <article
      ref={cardRef}
      className={`${styles.card} group relative bg-white rounded-2xl overflow-hidden border border-gray-100 transition-all duration-300 ${
        isHovered ? 'shadow-2xl shadow-pink-100 border-transparent -translate-y-1' : 'shadow-sm hover:shadow-lg'
      }`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => { setIsHovered(false); setActiveImageIdx(0); }}
    >
      <Link href={`/product/${product.slug}`} className="block">
        {/* Image section */}
        <div className="relative overflow-hidden bg-gray-50 aspect-square">
          {/* Main image */}
          <motion.div
            animate={{ scale: isHovered ? 1.06 : 1 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0"
          >
            {/* Placeholder gradient - replace with next/image in production */}
            <div className="absolute inset-0 bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center text-6xl">
              {product.category === 'Clothing' ? '👕' :
               product.category === 'Toys & Games' ? '🧸' :
               product.category === 'Feeding & Nursing' ? '🍼' :
               product.category === 'Diapering' ? '🧷' :
               product.category === 'Bath & Skin Care' ? '🛁' :
               product.category === 'Footwear' ? '👟' :
               product.category === 'Gear & Safety' ? '🚗' :
               product.category === 'Nursery' ? '🛏️' : '🎁'}
            </div>
          </motion.div>

          {/* Badges */}
          <div className="absolute top-2.5 left-2.5 flex flex-col gap-1.5 z-10">
            {showDealBadge && (
              <motion.span
                animate={{ scale: [1, 1.08, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
                className="bg-[#FF6B6B] text-white text-[10px] font-bold px-2 py-0.5 rounded-md"
              >
                🔥 DEAL
              </motion.span>
            )}
            {product.isNew && (
              <span className="bg-[#00D2A0] text-white text-[10px] font-bold px-2 py-0.5 rounded-md">
                NEW
              </span>
            )}
            {product.isBestseller && !product.isNew && (
              <span className="bg-[#FECA57] text-gray-800 text-[10px] font-bold px-2 py-0.5 rounded-md">
                BESTSELLER
              </span>
            )}
            {product.discount > 0 && (
              <span className="bg-green-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-md">
                {product.discount}% OFF
              </span>
            )}
          </div>

          {/* Wishlist button */}
          <motion.button
            onClick={handleWishlist}
            whileTap={{ scale: 0.9 }}
            className="absolute top-2.5 right-2.5 z-10 w-8 h-8 rounded-full bg-white shadow-md flex items-center justify-center transition-all"
            aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
          >
            <motion.svg
              className="w-4 h-4"
              fill={isWishlisted ? '#FF6B6B' : 'none'}
              stroke={isWishlisted ? '#FF6B6B' : '#9CA3AF'}
              viewBox="0 0 24 24"
              animate={isWishlisted ? { scale: [1, 1.4, 1] } : {}}
              transition={{ duration: 0.3 }}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.8}
                d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
              />
            </motion.svg>
          </motion.button>

          {/* Image navigation dots (multiple images) */}
          {images.length > 1 && isHovered && (
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1 z-10">
              {images.slice(0, 4).map((_, i) => (
                <button
                  key={i}
                  onClick={(e) => { e.preventDefault(); setActiveImageIdx(i); }}
                  className={`w-1.5 h-1.5 rounded-full transition-all ${
                    i === activeImageIdx ? 'bg-[#FF6B9D] w-3' : 'bg-white/70'
                  }`}
                />
              ))}
            </div>
          )}

          {/* Quick view hover overlay */}
          <AnimatePresence>
            {isHovered && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent flex items-end justify-center pb-3 z-10"
              >
                <span className="text-white text-xs font-semibold bg-black/30 backdrop-blur-sm px-3 py-1 rounded-full">
                  Quick View
                </span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Info section */}
        <div className="p-3.5">
          {/* Brand */}
          <p className="text-[11px] font-semibold text-[#6C5CE7] uppercase tracking-wide mb-0.5">
            {product.brand}
          </p>

          {/* Product name */}
          <h3 className="text-sm font-semibold text-gray-800 leading-snug mb-2 line-clamp-2 group-hover:text-[#FF6B9D] transition-colors">
            {product.name}
          </h3>

          {/* Rating */}
          <div className="flex items-center gap-1.5 mb-2.5">
            <StarRating rating={product.rating} size="xs" />
            <span className="text-[11px] text-gray-400 font-medium">
              ({formatNumber(product.reviewCount)})
            </span>
          </div>

          {/* Price */}
          <PriceTag
            price={product.price}
            originalPrice={product.originalPrice}
            discount={product.discount}
            size="sm"
          />
        </div>
      </Link>

      {/* Add to cart button - slides up on hover */}
      <motion.div
        initial={{ y: 10, opacity: 0 }}
        animate={isHovered ? { y: 0, opacity: 1 } : { y: 10, opacity: 0 }}
        transition={{ duration: 0.25 }}
        className="px-3.5 pb-3.5"
      >
        <motion.button
          onClick={handleAddToCart}
          disabled={isAddingToCart || !product.inStock}
          whileTap={{ scale: 0.97 }}
          className={`w-full py-2.5 rounded-xl text-sm font-bold transition-all duration-200 flex items-center justify-center gap-2 ${
            product.inStock
              ? 'bg-gradient-to-r from-[#FF6B9D] to-[#6C5CE7] text-white hover:opacity-90 shadow-lg shadow-pink-500/20'
              : 'bg-gray-100 text-gray-400 cursor-not-allowed'
          }`}
        >
          {isAddingToCart ? (
            <>
              <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              Adding...
            </>
          ) : product.inStock ? (
            <>
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
              Add to Cart
            </>
          ) : (
            'Out of Stock'
          )}
        </motion.button>
      </motion.div>

      {/* Stock warning */}
      {product.inStock && product.stockCount <= 10 && product.stockCount > 0 && (
        <div className="absolute bottom-16 left-3.5 right-3.5">
          <p className="text-[10px] text-orange-500 font-semibold text-center">
            Only {product.stockCount} left!
          </p>
        </div>
      )}
    </article>
  );
}