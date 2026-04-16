// src/components/layout/Breadcrumb/Breadcrumb.js
/**
 * Breadcrumb Component
 * Accessible breadcrumb navigation with animation
 */

import Link from 'next/link';
import { motion } from 'framer-motion';

export default function Breadcrumb({ items = [] }) {
  // items = [{ label: 'Home', href: '/' }, { label: 'Products', href: '/products' }, ...]

  const allItems = [{ label: 'Home', href: '/' }, ...items];

  return (
    <nav aria-label="Breadcrumb" className="py-3">
      <ol className="flex items-center flex-wrap gap-1.5">
        {allItems.map((item, index) => {
          const isLast = index === allItems.length - 1;

          return (
            <motion.li
              key={item.href || item.label}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.06, duration: 0.3 }}
              className="flex items-center gap-1.5"
            >
              {/* Separator */}
              {index > 0 && (
                <svg
                  className="w-3 h-3 text-gray-400 flex-shrink-0"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              )}

              {/* Item */}
              {isLast ? (
                <span
                  className="text-sm font-semibold text-gray-900 truncate max-w-[200px]"
                  aria-current="page"
                >
                  {item.label}
                </span>
              ) : (
                <Link
                  href={item.href}
                  className="text-sm text-gray-500 hover:text-[#FF6B9D] transition-colors duration-200 whitespace-nowrap"
                >
                  {item.label}
                </Link>
              )}
            </motion.li>
          );
        })}
      </ol>
    </nav>
  );
}