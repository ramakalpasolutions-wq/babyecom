// src/app/(shop)/categories/page.js
'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import Breadcrumb from '@/components/layout/Breadcrumb/Breadcrumb';
import RevealOnScroll from '@/components/effects/RevealOnScroll/RevealOnScroll';
import TiltCard from '@/components/effects/TiltCard/TiltCard';
import { categories } from '@/data/categories';
import { products } from '@/data/products';
import { staggerContainer, fadeInUp } from '@/lib/animations';

/**
 * Categories listing page
 * Displays all product categories with product counts and subcategories
 */
export default function CategoriesPage() {
  const breadcrumbItems = [
    { label: 'Home', href: '/' },
    { label: 'Categories' }
  ];

  // Count products per category
  const getCategoryProductCount = (categorySlug) => {
    return products.filter(
      p => p.categorySlug === categorySlug || p.category?.toLowerCase() === categorySlug
    ).length;
  };

  return (
    <main className="min-h-screen bg-[var(--color-bg-secondary)]">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-gray-100">
        <div className="container mx-auto px-4">
          <Breadcrumb items={breadcrumbItems} />
        </div>
      </div>

      {/* Page Header */}
      <section className="bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-secondary)] py-12 lg:py-16">
        <div className="container mx-auto px-4 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 font-heading"
          >
            Shop by Category
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-white/80 text-lg max-w-2xl mx-auto"
          >
            Explore our wide range of categories for your little ones.
            From clothing to toys, we have everything you need!
          </motion.p>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="container mx-auto px-4 py-12 lg:py-16">
        <motion.div
          variants={staggerContainer}
          initial="initial"
          animate="animate"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
          {categories.map((category, index) => (
            <motion.div key={category.id || index} variants={fadeInUp}>
              <CategoryFullCard
                category={category}
                productCount={getCategoryProductCount(category.slug)}
                index={index}
              />
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Popular Subcategories */}
      <RevealOnScroll animation="fadeUp">
        <section className="container mx-auto px-4 pb-12 lg:pb-16">
          <h2 className="text-2xl md:text-3xl font-bold text-[var(--color-text-primary)] mb-8 font-heading text-center">
            Popular Subcategories
          </h2>
          <div className="flex flex-wrap gap-3 justify-center">
            {categories
              .flatMap(cat => (cat.subcategories || []).map(sub => ({
                ...sub,
                parentSlug: cat.slug,
                parentName: cat.name
              })))
              .slice(0, 20)
              .map((sub, index) => (
                <motion.div
                  key={`${sub.parentSlug}-${sub.slug || index}`}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.03, duration: 0.4 }}
                >
                  <Link
                    href={`/categories/${sub.parentSlug}?sub=${sub.slug || ''}`}
                    className="inline-block px-5 py-2.5 bg-white rounded-full text-sm font-medium text-[var(--color-text-secondary)] hover:text-[var(--color-primary)] hover:shadow-md hover:border-[var(--color-primary)] border-2 border-gray-100 transition-all duration-300"
                  >
                    {sub.name || sub}
                  </Link>
                </motion.div>
              ))}
          </div>
        </section>
      </RevealOnScroll>
    </main>
  );
}

/**
 * Full category card with image, details, and subcategories
 */
function CategoryFullCard({ category, productCount, index }) {
  // Generate background colors based on index
  const bgColors = [
    'from-pink-50 to-rose-50',
    'from-purple-50 to-indigo-50',
    'from-blue-50 to-cyan-50',
    'from-green-50 to-emerald-50',
    'from-yellow-50 to-amber-50',
    'from-orange-50 to-red-50',
    'from-teal-50 to-green-50',
    'from-indigo-50 to-purple-50',
    'from-rose-50 to-pink-50',
    'from-cyan-50 to-blue-50',
  ];

  const bgColor = bgColors[index % bgColors.length];

  return (
    <TiltCard
      maxTilt={5}
      scale={1.02}
      className="h-full"
    >
      <Link href={`/categories/${category.slug}`} className="block h-full">
        <div className={`bg-gradient-to-br ${bgColor} rounded-2xl overflow-hidden h-full border border-gray-100 hover:shadow-xl transition-shadow duration-500 group`}>
          {/* Category Image */}
          <div className="relative h-48 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/20 z-10" />
            {category.image ? (
              <Image
                src={category.image}
                alt={category.name}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[var(--color-primary)]/10 to-[var(--color-secondary)]/10">
                <span className="text-6xl">{category.icon || '📦'}</span>
              </div>
            )}

            {/* Product count badge */}
            <div className="absolute top-3 right-3 z-20 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1 text-xs font-semibold text-[var(--color-text-secondary)]">
              {productCount}+ Products
            </div>

            {/* Icon overlay */}
            <div className="absolute bottom-3 left-3 z-20 w-12 h-12 bg-white rounded-xl shadow-lg flex items-center justify-center text-2xl group-hover:scale-110 transition-transform duration-300">
              {category.icon || '📦'}
            </div>
          </div>

          {/* Category Info */}
          <div className="p-5">
            <h3 className="text-lg font-bold text-[var(--color-text-primary)] mb-1 font-heading group-hover:text-[var(--color-primary)] transition-colors">
              {category.name}
            </h3>

            {category.description && (
              <p className="text-sm text-[var(--color-text-tertiary)] mb-3 line-clamp-2">
                {category.description}
              </p>
            )}

            {/* Subcategories */}
            {category.subcategories && category.subcategories.length > 0 && (
              <div className="flex flex-wrap gap-1.5 mb-3">
                {category.subcategories.slice(0, 3).map((sub, i) => (
                  <span
                    key={i}
                    className="text-xs px-2 py-1 bg-white rounded-md text-[var(--color-text-tertiary)]"
                  >
                    {sub.name || sub}
                  </span>
                ))}
                {category.subcategories.length > 3 && (
                  <span className="text-xs px-2 py-1 bg-white rounded-md text-[var(--color-primary)] font-medium">
                    +{category.subcategories.length - 3} more
                  </span>
                )}
              </div>
            )}

            {/* Explore link */}
            <div className="flex items-center text-sm font-semibold text-[var(--color-primary)] group-hover:gap-3 gap-1.5 transition-all duration-300">
              Explore
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                className="transition-transform duration-300 group-hover:translate-x-1"
              >
                <path
                  d="M6 12L10 8L6 4"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>
        </div>
      </Link>
    </TiltCard>
  );
}