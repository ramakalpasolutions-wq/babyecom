/**
 * CategoryGrid Component
 * 10-category grid with 3D tilt cards and stagger animations
 */

import { getAllCategories } from '@/data/categories';
import CategoryCard from './CategoryCard';
import RevealOnScroll from '@/components/effects/RevealOnScroll/RevealOnScroll';
import styles from './CategoryGrid.module.css';

const allCategories = getAllCategories();

export default function CategoryGrid() {
  return (
    <section className="py-16 bg-[#FFF8FA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <RevealOnScroll animation="fadeUp">
          <div className="text-center mb-10">
            <span className="inline-block text-xs font-bold text-[#FF6B9D] uppercase tracking-widest mb-2">
              Browse by Category
            </span>
            <h2
              className="text-3xl md:text-4xl font-bold text-gray-900"
              style={{ fontFamily: "'Fredoka', sans-serif" }}
            >
              What are you shopping for?
            </h2>
            <p className="text-gray-500 mt-2 text-base">
              Explore our curated collection of {allCategories.length}+ categories
            </p>
          </div>
        </RevealOnScroll>

        {/* Category Grid */}
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-5 gap-4">
          {allCategories.map((category, i) => (
            <CategoryCard key={category.id} category={category} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}