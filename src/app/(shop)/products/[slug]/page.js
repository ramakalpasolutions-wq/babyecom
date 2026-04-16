// src/app/(shop)/products/[slug]/page.js
'use client';

import { useState, useEffect, useMemo } from 'react';
import { useParams } from 'next/navigation';
import { motion } from 'framer-motion';
import Breadcrumb from '@/components/layout/Breadcrumb/Breadcrumb';
import ProductGallery from '@/components/product/ProductGallery/ProductGallery';
import ProductInfo from '@/components/product/ProductInfo/ProductInfo';
import ProductTabs from '@/components/product/ProductTabs/ProductTabs';
import RelatedProducts from '@/components/product/RelatedProducts/RelatedProducts';
import RevealOnScroll from '@/components/effects/RevealOnScroll/RevealOnScroll';
import { products } from '@/data/products';
import { staggerContainer, fadeInUp } from '@/lib/animations';

/**
 * Product detail page - displays full product information
 * with gallery, info, tabs, and related products
 */
export default function ProductDetailPage() {
  const { slug } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate API call to fetch product
    const timer = setTimeout(() => {
      const found = products.find(p => p.slug === slug);
      setProduct(found || null);
      setLoading(false);
    }, 300);

    return () => clearTimeout(timer);
  }, [slug]);

  // Get related products - same category, excluding current
  const relatedProducts = useMemo(() => {
    if (!product) return [];
    return products
      .filter(p => p.category === product.category && p.id !== product.id)
      .slice(0, 8);
  }, [product]);

  // Recently viewed products
  const recentlyViewed = useMemo(() => {
    if (!product) return [];
    return products
      .filter(p => p.id !== product.id)
      .sort(() => 0.5 - Math.random())
      .slice(0, 6);
  }, [product]);

  // Breadcrumb items
  const breadcrumbItems = useMemo(() => {
    if (!product) return [];
    return [
      { label: 'Home', href: '/' },
      { label: 'Products', href: '/products' },
      { label: product.category || 'Category', href: `/categories/${product.categorySlug || 'all'}` },
      { label: product.name }
    ];
  }, [product]);

  // Loading state
  if (loading) {
    return <ProductDetailSkeleton />;
  }

  // Product not found
  if (!product) {
    return <ProductNotFound slug={slug} />;
  }

  return (
    <main className="min-h-screen bg-white">
      {/* Breadcrumb */}
      <div className="bg-[var(--color-bg-secondary)] border-b border-gray-100">
        <div className="container mx-auto px-4">
          <Breadcrumb items={breadcrumbItems} />
        </div>
      </div>

      {/* Main Product Section */}
      <section className="container mx-auto px-4 py-8 lg:py-12">
        <motion.div
          variants={staggerContainer}
          initial="initial"
          animate="animate"
          className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12"
        >
          {/* Product Gallery */}
          <motion.div variants={fadeInUp}>
            <ProductGallery
              images={product.images || [product.image]}
              productName={product.name}
            />
          </motion.div>

          {/* Product Info */}
          <motion.div variants={fadeInUp}>
            <ProductInfo product={product} />
          </motion.div>
        </motion.div>
      </section>

      {/* Product Tabs */}
      <RevealOnScroll animation="fadeUp">
        <section className="bg-[var(--color-bg-secondary)] py-8 lg:py-12">
          <div className="container mx-auto px-4">
            <ProductTabs product={product} />
          </div>
        </section>
      </RevealOnScroll>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <RevealOnScroll animation="fadeUp">
          <section className="container mx-auto px-4 py-12 lg:py-16">
            <RelatedProducts
              products={relatedProducts}
              title="You May Also Like"
              subtitle="Similar products you might love"
            />
          </section>
        </RevealOnScroll>
      )}

      {/* Recently Viewed */}
      {recentlyViewed.length > 0 && (
        <RevealOnScroll animation="fadeUp">
          <section className="bg-[var(--color-bg-secondary)] py-12 lg:py-16">
            <div className="container mx-auto px-4">
              <RelatedProducts
                products={recentlyViewed}
                title="Recently Viewed"
                subtitle="Products you've looked at"
              />
            </div>
          </section>
        </RevealOnScroll>
      )}

      {/* Trust Badges */}
      <RevealOnScroll animation="fadeUp">
        <section className="container mx-auto px-4 py-12">
          <TrustBadges />
        </section>
      </RevealOnScroll>
    </main>
  );
}

/**
 * Trust badges section at bottom of product page
 */
function TrustBadges() {
  const badges = [
    {
      icon: '🔒',
      title: '100% Secure Payment',
      description: 'All transactions are encrypted'
    },
    {
      icon: '🚚',
      title: 'Free Shipping',
      description: 'On orders above ₹499'
    },
    {
      icon: '↩️',
      title: 'Easy Returns',
      description: '30-day return policy'
    },
    {
      icon: '✅',
      title: 'Genuine Products',
      description: '100% authentic guarantee'
    },
    {
      icon: '📞',
      title: '24/7 Support',
      description: 'Dedicated customer service'
    }
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
      {badges.map((badge, index) => (
        <motion.div
          key={badge.title}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: index * 0.1, duration: 0.5 }}
          className="text-center p-4 rounded-xl bg-[var(--color-bg-secondary)] hover:shadow-md transition-shadow"
        >
          <div className="text-3xl mb-2">{badge.icon}</div>
          <h4 className="font-semibold text-sm text-[var(--color-text-primary)] mb-1">
            {badge.title}
          </h4>
          <p className="text-xs text-[var(--color-text-tertiary)]">
            {badge.description}
          </p>
        </motion.div>
      ))}
    </div>
  );
}

/**
 * Skeleton loading state for product detail page
 */
function ProductDetailSkeleton() {
  return (
    <main className="min-h-screen bg-white">
      <div className="bg-[var(--color-bg-secondary)] border-b border-gray-100">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-2">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="flex items-center gap-2">
                <div className="h-4 bg-gray-200 rounded animate-pulse" style={{ width: 60 + i * 20 }} />
                {i < 3 && <div className="h-4 w-4 bg-gray-200 rounded animate-pulse" />}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 lg:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Gallery skeleton */}
          <div className="space-y-4">
            <div className="aspect-square bg-gray-100 rounded-2xl animate-pulse" />
            <div className="flex gap-3">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="w-20 h-20 bg-gray-100 rounded-xl animate-pulse" />
              ))}
            </div>
          </div>

          {/* Info skeleton */}
          <div className="space-y-4">
            <div className="h-4 bg-gray-100 rounded w-24 animate-pulse" />
            <div className="h-8 bg-gray-100 rounded w-3/4 animate-pulse" />
            <div className="flex items-center gap-2">
              <div className="h-5 bg-gray-100 rounded w-28 animate-pulse" />
              <div className="h-5 bg-gray-100 rounded w-16 animate-pulse" />
            </div>
            <div className="flex items-center gap-3">
              <div className="h-10 bg-gray-100 rounded w-32 animate-pulse" />
              <div className="h-6 bg-gray-100 rounded w-20 animate-pulse line-through" />
              <div className="h-6 bg-green-50 rounded w-16 animate-pulse" />
            </div>
            <div className="h-px bg-gray-100 my-4" />
            <div className="space-y-2">
              <div className="h-4 bg-gray-100 rounded w-full animate-pulse" />
              <div className="h-4 bg-gray-100 rounded w-5/6 animate-pulse" />
              <div className="h-4 bg-gray-100 rounded w-4/6 animate-pulse" />
            </div>
            <div className="h-px bg-gray-100 my-4" />
            <div className="space-y-3">
              <div className="h-5 bg-gray-100 rounded w-16 animate-pulse" />
              <div className="flex gap-2">
                {Array.from({ length: 4 }).map((_, i) => (
                  <div key={i} className="w-10 h-10 bg-gray-100 rounded-lg animate-pulse" />
                ))}
              </div>
            </div>
            <div className="space-y-3">
              <div className="h-5 bg-gray-100 rounded w-16 animate-pulse" />
              <div className="flex gap-3">
                {Array.from({ length: 5 }).map((_, i) => (
                  <div key={i} className="w-8 h-8 bg-gray-100 rounded-full animate-pulse" />
                ))}
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <div className="h-14 bg-gray-100 rounded-xl flex-1 animate-pulse" />
              <div className="h-14 bg-gray-100 rounded-xl flex-1 animate-pulse" />
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

/**
 * Product not found component
 */
function ProductNotFound({ slug }) {
  return (
    <main className="min-h-screen bg-white flex items-center justify-center">
      <div className="text-center px-4">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 200, damping: 15 }}
          className="text-8xl mb-6"
        >
          🍼
        </motion.div>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-3xl font-bold text-[var(--color-text-primary)] mb-3 font-heading"
        >
          Product Not Found
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-[var(--color-text-secondary)] mb-6 max-w-md mx-auto"
        >
          We couldn&apos;t find a product matching &quot;{slug}&quot;. 
          It may have been removed or the link might be incorrect.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="flex gap-4 justify-center"
        >
          <a
            href="/products"
            className="px-6 py-3 bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-secondary)] text-white rounded-xl font-semibold hover:shadow-lg transition-shadow"
          >
            Browse Products
          </a>
          <a
            href="/"
            className="px-6 py-3 border-2 border-gray-200 rounded-xl font-semibold text-[var(--color-text-primary)] hover:border-[var(--color-primary)] transition-colors"
          >
            Go Home
          </a>
        </motion.div>
      </div>
    </main>
  );
}