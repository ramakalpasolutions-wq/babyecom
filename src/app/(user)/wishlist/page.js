'use client';

/**
 * Wishlist Page - User's saved items
 * Features: grid layout, remove animation, move to cart, empty state
 */

import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import Button from '@/components/ui/Button/Button';
import Badge from '@/components/ui/Badge/Badge';
import StarRating from '@/components/ui/StarRating/StarRating';
import PriceTag from '@/components/shared/PriceTag/PriceTag';

// Mock wishlist data
const initialWishlist = [
  {
    id: 'wish-1',
    name: 'Organic Cotton Baby Romper',
    slug: 'organic-cotton-baby-romper',
    price: 899,
    originalPrice: 1299,
    discount: 31,
    image: '/images/products/romper.jpg',
    rating: 4.5,
    reviews: 128,
    inStock: true,
    addedAt: '2024-01-10',
  },
  {
    id: 'wish-2',
    name: 'Musical Crib Mobile - Stars',
    slug: 'musical-crib-mobile-stars',
    price: 1499,
    originalPrice: 1999,
    discount: 25,
    image: '/images/products/mobile.jpg',
    rating: 4.8,
    reviews: 256,
    inStock: true,
    addedAt: '2024-01-12',
  },
  {
    id: 'wish-3',
    name: 'Baby Bath Temperature Gauge',
    slug: 'baby-bath-temperature-gauge',
    price: 599,
    originalPrice: 799,
    discount: 25,
    image: '/images/products/temp-gauge.jpg',
    rating: 4.2,
    reviews: 89,
    inStock: false,
    addedAt: '2024-01-15',
  },
  {
    id: 'wish-4',
    name: 'Wooden Stacking Rings Toy',
    slug: 'wooden-stacking-rings-toy',
    price: 699,
    originalPrice: 999,
    discount: 30,
    image: '/images/products/stacking-rings.jpg',
    rating: 4.7,
    reviews: 192,
    inStock: true,
    addedAt: '2024-01-18',
  },
  {
    id: 'wish-5',
    name: 'Soft Plush Bunny',
    slug: 'soft-plush-bunny',
    price: 499,
    originalPrice: 699,
    discount: 29,
    image: '/images/products/plush.jpg',
    rating: 4.9,
    reviews: 312,
    inStock: true,
    addedAt: '2024-01-20',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.06 }
  }
};

const cardVariants = {
  hidden: { opacity: 0, scale: 0.95, y: 20 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] }
  },
  exit: {
    opacity: 0,
    scale: 0.9,
    y: -10,
    transition: { duration: 0.3 }
  }
};

export default function WishlistPage() {
  const [wishlist, setWishlist] = useState(initialWishlist);

  const removeItem = useCallback((id) => {
    setWishlist(prev => prev.filter(item => item.id !== id));
  }, []);

  const moveToCart = useCallback((id) => {
    // In real app, add to cart store then remove from wishlist
    removeItem(id);
  }, [removeItem]);

  const clearAll = useCallback(() => {
    setWishlist([]);
  }, []);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2
            className="text-2xl font-bold text-[#2D3436]"
            style={{ fontFamily: "'Fredoka', sans-serif" }}
          >
            My Wishlist ❤️
          </h2>
          <p className="text-sm text-[#636E72] mt-1">
            {wishlist.length} item{wishlist.length !== 1 ? 's' : ''} saved
          </p>
        </div>
        {wishlist.length > 0 && (
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={clearAll}>
              Clear All
            </Button>
            <Button variant="primary" size="sm" onClick={() => wishlist.forEach(i => moveToCart(i.id))}>
              Add All to Cart
            </Button>
          </div>
        )}
      </div>

      {/* Wishlist Grid */}
      <AnimatePresence mode="popLayout">
        {wishlist.length === 0 ? (
          <motion.div
            key="empty"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-2xl shadow-sm border border-[#F0F0F0] p-16 text-center"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: 'spring', damping: 15 }}
              className="text-7xl mb-6"
            >
              💝
            </motion.div>
            <h3
              className="text-xl font-bold text-[#2D3436] mb-2"
              style={{ fontFamily: "'Fredoka', sans-serif" }}
            >
              Your wishlist is empty
            </h3>
            <p className="text-sm text-[#636E72] mb-6 max-w-sm mx-auto">
              Browse our collection and save items you love. They&apos;ll be waiting for you here!
            </p>
            <Link href="/products">
              <Button variant="primary">Browse Products</Button>
            </Link>
          </motion.div>
        ) : (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5"
          >
            <AnimatePresence mode="popLayout">
              {wishlist.map((item) => (
                <motion.div
                  key={item.id}
                  layout
                  variants={cardVariants}
                  exit="exit"
                  className="bg-white rounded-2xl shadow-sm border border-[#F0F0F0] overflow-hidden group hover:shadow-md transition-shadow duration-300"
                >
                  {/* Image */}
                  <div className="relative aspect-square bg-[#F8F9FA] overflow-hidden">
                    <div className="absolute inset-0 flex items-center justify-center text-6xl group-hover:scale-110 transition-transform duration-500">
                      🧸
                    </div>

                    {/* Badges */}
                    <div className="absolute top-3 left-3 flex flex-col gap-1.5">
                      {item.discount > 0 && (
                        <Badge variant="error" size="sm">-{item.discount}%</Badge>
                      )}
                      {!item.inStock && (
                        <Badge variant="secondary" size="sm">Out of Stock</Badge>
                      )}
                    </div>

                    {/* Remove Button */}
                    <button
                      onClick={() => removeItem(item.id)}
                      className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/90 backdrop-blur-sm shadow-sm flex items-center justify-center text-[#FF6B6B] hover:bg-[#FF6B6B] hover:text-white transition-all duration-200"
                      aria-label="Remove from wishlist"
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="1">
                        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                      </svg>
                    </button>
                  </div>

                  {/* Info */}
                  <div className="p-4">
                    <Link href={`/products/${item.slug}`}>
                      <h4 className="text-sm font-medium text-[#2D3436] hover:text-[#FF6B9D] transition-colors line-clamp-2 mb-2">
                        {item.name}
                      </h4>
                    </Link>

                    {/* Rating */}
                    <div className="flex items-center gap-2 mb-3">
                      <StarRating rating={item.rating} size={14} />
                      <span className="text-xs text-[#B2BEC3]">({item.reviews})</span>
                    </div>

                    {/* Price */}
                    <div className="flex items-center gap-2 mb-4">
                      <span
                        className="text-lg font-bold text-[#FF6B9D]"
                        style={{ fontFamily: "'Fredoka', sans-serif" }}
                      >
                        ₹{item.price.toLocaleString()}
                      </span>
                      {item.originalPrice > item.price && (
                        <span className="text-sm text-[#B2BEC3] line-through">
                          ₹{item.originalPrice.toLocaleString()}
                        </span>
                      )}
                    </div>

                    {/* Add to Cart */}
                    <Button
                      variant={item.inStock ? 'primary' : 'outline'}
                      size="sm"
                      className="w-full justify-center"
                      onClick={() => item.inStock && moveToCart(item.id)}
                      disabled={!item.inStock}
                    >
                      {item.inStock ? (
                        <>
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-1.5">
                            <circle cx="9" cy="21" r="1" />
                            <circle cx="20" cy="21" r="1" />
                            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
                          </svg>
                          Move to Cart
                        </>
                      ) : (
                        'Out of Stock'
                      )}
                    </Button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}