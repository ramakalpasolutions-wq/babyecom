'use client';

/**
 * MobileMenu Component
 * Slide-in drawer navigation for mobile devices
 */

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { MAIN_NAVIGATION, SOCIAL_LINKS } from '@/lib/constants';
import useLockBodyScroll from '@/hooks/useLockBodyScroll';

function AccordionItem({ item, onClose }) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="border-b border-gray-100">
      <button
        onClick={() => setIsExpanded((prev) => !prev)}
        className="w-full flex items-center justify-between px-5 py-4"
      >
        <div className="flex items-center gap-3">
          <span className="text-xl">{item.icon}</span>
          <span className="text-base font-semibold text-gray-800">{item.label}</span>
        </div>
        <motion.svg
          className="w-4 h-4 text-gray-400"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          animate={{ rotate: isExpanded ? 180 : 0 }}
          transition={{ duration: 0.2 }}
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </motion.svg>
      </button>

      <AnimatePresence>
        {isExpanded && item.columns && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden"
          >
            <div className="px-5 pb-4 space-y-4">
              {item.columns.map((col) => (
                <div key={col.title}>
                  <p className="text-xs font-bold text-[#FF6B9D] uppercase tracking-wider mb-2">
                    {col.title}
                  </p>
                  <div className="grid grid-cols-2 gap-1">
                    {col.links.map((link) => (
                      <Link
                        key={link.href}
                        href={link.href}
                        onClick={onClose}
                        className="text-sm text-gray-600 hover:text-[#6C5CE7] py-1 transition-colors"
                      >
                        {link.label}
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
              <Link
                href={item.href}
                onClick={onClose}
                className="inline-block text-sm font-semibold text-[#6C5CE7] hover:text-[#FF6B9D] transition-colors mt-2"
              >
                View All in {item.label} →
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function MobileMenu({ isOpen, onClose }) {
  useLockBodyScroll(isOpen);

  // Close on escape key
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', stiffness: 400, damping: 40 }}
            className="fixed top-0 left-0 bottom-0 w-[85vw] max-w-sm bg-white z-50 lg:hidden flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-5 border-b border-gray-100 bg-gradient-to-r from-[#FF6B9D]/10 to-[#6C5CE7]/10">
              <div>
                <p className="text-lg font-bold text-gray-800">
                  Baby<span className="text-[#FF6B9D]">Bliss</span>
                </p>
                <p className="text-xs text-gray-500">Premium Baby & Kids Store</p>
              </div>
              <button
                onClick={onClose}
                className="w-9 h-9 flex items-center justify-center rounded-xl bg-gray-100 hover:bg-gray-200 transition-colors"
                aria-label="Close menu"
              >
                <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Quick actions */}
            <div className="grid grid-cols-3 gap-3 p-4 bg-gray-50 border-b border-gray-100">
              {[
                { icon: '🔑', label: 'Login', href: '/auth/login' },
                { icon: '❤️', label: 'Wishlist', href: '/wishlist' },
                { icon: '📦', label: 'Orders', href: '/account/orders' },
              ].map((action) => (
                <Link
                  key={action.href}
                  href={action.href}
                  onClick={onClose}
                  className="flex flex-col items-center gap-1 p-2 rounded-xl bg-white hover:bg-pink-50 transition-colors border border-gray-100"
                >
                  <span className="text-xl">{action.icon}</span>
                  <span className="text-xs font-medium text-gray-600">{action.label}</span>
                </Link>
              ))}
            </div>

            {/* Navigation */}
            <div className="flex-1 overflow-y-auto">
              <p className="text-xs font-bold text-gray-400 uppercase tracking-widest px-5 py-3">
                Categories
              </p>
              {MAIN_NAVIGATION.map((item) => (
                <AccordionItem key={item.id} item={item} onClose={onClose} />
              ))}

              {/* Extra links */}
              <div className="px-5 py-4 border-t border-gray-100 mt-2">
                <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">Quick Links</p>
                {[
                  { label: '🎉 Sale & Offers', href: '/sale' },
                  { label: '⭐ New Arrivals', href: '/new-arrivals' },
                  { label: '🔥 Best Sellers', href: '/best-sellers' },
                  { label: '🎁 Gift Cards', href: '/gift-cards' },
                ].map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={onClose}
                    className="block py-2 text-sm font-medium text-gray-700 hover:text-[#FF6B9D] transition-colors"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>

            {/* Footer */}
            <div className="p-5 border-t border-gray-100 bg-gray-50">
              <p className="text-xs text-gray-500 mb-3 font-medium">Follow Us</p>
              <div className="flex gap-3">
                {SOCIAL_LINKS.slice(0, 4).map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 rounded-full bg-gray-200 hover:bg-[#FF6B9D] hover:text-white flex items-center justify-center text-gray-500 text-sm transition-all"
                    aria-label={social.name}
                  >
                    {social.name[0]}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}