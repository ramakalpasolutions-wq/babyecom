'use client';

/**
 * MegaMenu Component
 * Multi-column dropdown navigation with images and highlights
 */

import { useState, useRef, useCallback } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { MAIN_NAVIGATION } from '@/lib/constants';
import styles from './MegaMenu.module.css';

// Single nav item with mega menu
function NavItem({ item }) {
  const [isOpen, setIsOpen] = useState(false);
  const timeoutRef = useRef(null);

  const handleMouseEnter = useCallback(() => {
    clearTimeout(timeoutRef.current);
    setIsOpen(true);
  }, []);

  const handleMouseLeave = useCallback(() => {
    timeoutRef.current = setTimeout(() => setIsOpen(false), 150);
  }, []);

  const hasMegaMenu = item.megaMenu && item.columns && item.columns.length > 0;

  return (
    <div
      className="relative"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* Nav trigger */}
      <Link
        href={item.href}
        className={`flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-semibold text-gray-700 hover:text-[#FF6B9D] transition-colors group relative ${
          isOpen ? 'text-[#FF6B9D]' : ''
        }`}
      >
        <span>{item.label}</span>
        {hasMegaMenu && (
          <motion.svg
            className="w-3 h-3"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            animate={{ rotate: isOpen ? 180 : 0 }}
            transition={{ duration: 0.2 }}
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
          </motion.svg>
        )}
        {/* Underline indicator */}
        <span
          className={`absolute bottom-0 left-3 right-3 h-0.5 bg-[#FF6B9D] rounded-full transition-all duration-300 origin-left ${
            isOpen ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
          }`}
        />
      </Link>

      {/* Mega Menu Dropdown */}
      {hasMegaMenu && (
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: 12, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.97 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className={styles.megaMenuDropdown}
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              <div className="flex gap-8">
                {/* Columns */}
                <div className="flex gap-8 flex-1">
                  {item.columns.map((col, colIdx) => (
                    <motion.div
                      key={col.title}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: colIdx * 0.05 }}
                      className="min-w-[160px]"
                    >
                      <h4 className="text-xs font-bold text-[#FF6B9D] uppercase tracking-widest mb-3">
                        {col.title}
                      </h4>
                      <ul className="space-y-1.5">
                        {col.links.map((link) => (
                          <li key={link.href}>
                            <Link
                              href={link.href}
                              onClick={() => setIsOpen(false)}
                              className="text-sm text-gray-600 hover:text-[#6C5CE7] hover:translate-x-1 inline-block transition-all duration-200 font-medium"
                            >
                              {link.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  ))}
                </div>

                {/* Banner / Promo Card */}
                {item.banner && (
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 }}
                    className={styles.megaMenuBanner}
                  >
                    <Link href={item.banner.href} onClick={() => setIsOpen(false)}>
                      <div className="relative h-full rounded-xl overflow-hidden bg-gradient-to-br from-[#FF6B9D] to-[#6C5CE7] group">
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent z-10" />
                        <div className="absolute bottom-0 left-0 right-0 p-4 z-20 text-white">
                          <p className="text-xs font-semibold opacity-80 mb-1">{item.banner.subtitle}</p>
                          <p className="text-base font-bold">{item.banner.title}</p>
                          <span className="inline-block mt-2 text-xs bg-white/20 px-3 py-1 rounded-full group-hover:bg-white/30 transition-colors">
                            Shop Now →
                          </span>
                        </div>
                        {/* Decorative circles */}
                        <div className="absolute top-4 right-4 w-16 h-16 rounded-full bg-white/10" />
                        <div className="absolute top-8 right-8 w-8 h-8 rounded-full bg-white/10" />
                      </div>
                    </Link>
                  </motion.div>
                )}
              </div>

              {/* View all link */}
              <div className="mt-4 pt-4 border-t border-gray-100">
                <Link
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="text-sm font-semibold text-[#6C5CE7] hover:text-[#FF6B9D] transition-colors flex items-center gap-1"
                >
                  View all in {item.label}
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      )}
    </div>
  );
}

export default function MegaMenu() {
  return (
    <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
      {MAIN_NAVIGATION.map((item) => (
        <NavItem key={item.id} item={item} />
      ))}
    </nav>
  );
}