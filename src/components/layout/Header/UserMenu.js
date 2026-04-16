'use client';

/**
 * UserMenu Component
 * User account dropdown with login/profile options
 */

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';

const GUEST_MENU = [
  { label: 'Login', href: '/auth/login', icon: '🔑' },
  { label: 'Sign Up', href: '/auth/signup', icon: '✨' },
  { label: 'Track Order', href: '/track-order', icon: '📦' },
  { label: 'Help Center', href: '/help', icon: '❓' },
];

const AUTH_MENU = [
  { label: 'My Profile', href: '/account', icon: '👤' },
  { label: 'My Orders', href: '/account/orders', icon: '📦' },
  { label: 'Wishlist', href: '/wishlist', icon: '❤️' },
  { label: 'Addresses', href: '/account/addresses', icon: '📍' },
  { label: 'Wallet & Rewards', href: '/account/wallet', icon: '💰' },
  { label: 'Help', href: '/help', icon: '❓' },
];

export default function UserMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoggedIn] = useState(false); // TODO: connect to auth store
  const menuRef = useRef(null);

  const menuItems = isLoggedIn ? AUTH_MENU : GUEST_MENU;

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div ref={menuRef} className="relative">
      <button
        onClick={() => setIsOpen((prev) => !prev)}
        className="flex items-center gap-1.5 w-10 h-10 rounded-xl hover:bg-gray-100 transition-colors justify-center group"
        aria-label="User menu"
        aria-expanded={isOpen}
      >
        <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
          {isLoggedIn ? (
            <div className="w-7 h-7 rounded-full bg-gradient-to-br from-[#FF6B9D] to-[#6C5CE7] flex items-center justify-center text-white text-xs font-bold">
              P
            </div>
          ) : (
            <svg
              className="w-6 h-6 text-gray-700 group-hover:text-[#FF6B9D] transition-colors"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8}
                d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
          )}
        </motion.div>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="absolute right-0 top-full mt-2 w-56 bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden z-50"
          >
            {/* Header */}
            {!isLoggedIn ? (
              <div className="p-4 bg-gradient-to-r from-[#FF6B9D]/10 to-[#6C5CE7]/10 border-b border-gray-100">
                <p className="text-sm font-semibold text-gray-800">Welcome to BabyBliss!</p>
                <p className="text-xs text-gray-500 mt-0.5">Login for exclusive deals & offers</p>
              </div>
            ) : (
              <div className="p-4 bg-gradient-to-r from-[#FF6B9D]/10 to-[#6C5CE7]/10 border-b border-gray-100">
                <p className="text-sm font-semibold text-gray-800">Hi, Parent! 👋</p>
                <p className="text-xs text-gray-500 mt-0.5">parent@email.com</p>
              </div>
            )}

            {/* Menu items */}
            <div className="py-2">
              {menuItems.map((item, i) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.04 }}
                >
                  <Link
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className="flex items-center gap-3 px-4 py-2.5 hover:bg-gray-50 transition-colors group"
                  >
                    <span className="text-base w-6 text-center">{item.icon}</span>
                    <span className="text-sm text-gray-700 group-hover:text-[#FF6B9D] transition-colors font-medium">
                      {item.label}
                    </span>
                  </Link>
                </motion.div>
              ))}
            </div>

            {/* Footer action */}
            {isLoggedIn && (
              <div className="border-t border-gray-100 p-2">
                <button className="w-full text-sm text-red-500 hover:text-red-600 font-medium py-2 hover:bg-red-50 rounded-xl transition-colors">
                  Sign Out
                </button>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}