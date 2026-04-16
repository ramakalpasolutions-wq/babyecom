'use client';

/**
 * Header Component
 * Sticky header with blur effect on scroll, search, mega menu
 */

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import TopBar from './TopBar';
import SearchBar from './SearchBar';
import CartIcon from './CartIcon';
import UserMenu from './UserMenu';
import MegaMenu from './MegaMenu';
import MobileMenu from './MobileMenu';
import Logo from '@/components/shared/Logo/Logo';
import styles from './Header.module.css';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrollY, setScrollY] = useState(0);

  // Handle scroll
  const handleScroll = useCallback(() => {
    const y = window.scrollY;
    setScrollY(y);
    setIsScrolled(y > 20);
  }, []);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  // Close search on scroll
  useEffect(() => {
    if (scrollY > 100 && isSearchOpen) {
      setIsSearchOpen(false);
    }
  }, [scrollY, isSearchOpen]);

  return (
    <>
      {/* Announcement Bar */}
      <TopBar />

      {/* Main Header */}
      <header
        className={`sticky top-0 z-30 transition-all duration-300 ${
          isScrolled
            ? 'bg-white/90 backdrop-blur-xl shadow-[0_2px_20px_rgba(0,0,0,0.08)] border-b border-white/50'
            : 'bg-white border-b border-gray-100'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          {/* Main row */}
          <div className="flex items-center gap-4 h-16 md:h-18">
            {/* Mobile menu button */}
            <button
              onClick={() => setIsMobileMenuOpen(true)}
              className="lg:hidden flex items-center justify-center w-10 h-10 rounded-xl hover:bg-gray-100 transition-colors"
              aria-label="Open navigation menu"
            >
              <div className="space-y-1.5">
                <span className="block w-5 h-0.5 bg-gray-700 rounded-full" />
                <span className="block w-4 h-0.5 bg-gray-700 rounded-full" />
                <span className="block w-5 h-0.5 bg-gray-700 rounded-full" />
              </div>
            </button>

            {/* Logo */}
            <Link href="/" className="flex-shrink-0">
              <Logo variant={isScrolled ? 'default' : 'default'} />
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex flex-1 items-center justify-center">
              <MegaMenu />
            </div>

            {/* Search bar - desktop */}
            <div className="hidden md:flex flex-1 max-w-xs lg:max-w-sm xl:max-w-md">
              <SearchBar
                isOpen={isSearchOpen}
                onClose={() => setIsSearchOpen(false)}
              />
            </div>

            {/* Right actions */}
            <div className="flex items-center gap-1 ml-auto lg:ml-0">
              {/* Mobile search toggle */}
              <button
                onClick={() => setIsSearchOpen((prev) => !prev)}
                className="md:hidden flex items-center justify-center w-10 h-10 rounded-xl hover:bg-gray-100 transition-colors"
                aria-label="Toggle search"
              >
                <svg className="w-5 h-5 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8}
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>

              {/* Wishlist */}
              <Link
                href="/wishlist"
                className="hidden sm:flex items-center justify-center w-10 h-10 rounded-xl hover:bg-gray-100 transition-colors group"
                aria-label="Wishlist"
              >
                <motion.svg
                  whileHover={{ scale: 1.1 }}
                  className="w-6 h-6 text-gray-700 group-hover:text-red-500 transition-colors"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8}
                    d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </motion.svg>
              </Link>

              {/* User menu */}
              <UserMenu />

              {/* Cart */}
              <CartIcon />
            </div>
          </div>

          {/* Mobile search bar */}
          <AnimatePresence>
            {isSearchOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="md:hidden pb-3 overflow-hidden"
              >
                <SearchBar
                  isOpen={isSearchOpen}
                  onClose={() => setIsSearchOpen(false)}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Category quick links bar - visible on scroll */}
        <AnimatePresence>
          {isScrolled && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="hidden lg:block border-t border-gray-100 overflow-hidden"
            >
              <div className="max-w-7xl mx-auto px-6">
                <div className="flex items-center gap-6 overflow-x-auto py-2 scrollbar-hide">
                  {[
                    { label: '🔥 Sale', href: '/sale', hot: true },
                    { label: '👕 Clothing', href: '/category/clothing' },
                    { label: '🧸 Toys', href: '/category/toys-games' },
                    { label: '🍼 Feeding', href: '/category/feeding-nursing' },
                    { label: '🧷 Diapers', href: '/category/diapering' },
                    { label: '🛁 Bath', href: '/category/bath-skin-care' },
                    { label: '👟 Footwear', href: '/category/footwear' },
                    { label: '🚗 Gear', href: '/category/gear-safety' },
                    { label: '🛏️ Nursery', href: '/category/nursery' },
                    { label: '🤰 Maternity', href: '/category/maternity' },
                  ].map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className={`whitespace-nowrap text-xs font-semibold py-1 hover:text-[#FF6B9D] transition-colors flex-shrink-0 ${
                        link.hot ? 'text-[#FF6B6B]' : 'text-gray-600'
                      }`}
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Mobile Menu Drawer */}
      <MobileMenu
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
      />
    </>
  );
}