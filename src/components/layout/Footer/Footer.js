/**
 * Footer Component
 * Multi-column footer with newsletter, social links, payment icons
 */

import Link from 'next/link';
import Logo from '@/components/shared/Logo/Logo';
import FooterLinks from './FooterLinks';
import FooterNewsletter from './FooterNewsletter';
import FooterSocial from './FooterSocial';
import BackToTop from '@/components/shared/BackToTop/BackToTop';
import { SITE_CONFIG, PAYMENT_METHODS } from '@/lib/constants';
import styles from './Footer.module.css';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#1a1a2e] relative overflow-hidden" role="contentinfo">
      {/* Decorative gradient orbs */}
      <div className="absolute top-0 left-0 w-96 h-96 rounded-full bg-[#FF6B9D]/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-[#6C5CE7]/5 blur-3xl pointer-events-none" />

      {/* Main footer content */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 pt-16 pb-8">

        {/* Top section: Logo + Newsletter + Social */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 pb-10 border-b border-white/10">
          {/* Brand info */}
          <div>
            <Logo variant="light" />
            <p className="text-gray-400 text-sm mt-4 leading-relaxed max-w-xs">
              {SITE_CONFIG.description.slice(0, 120)}...
            </p>
            <div className="mt-4 space-y-1.5">
              <a href={`tel:${SITE_CONFIG.phone}`}
                className="flex items-center gap-2 text-gray-400 hover:text-[#FF6B9D] text-sm transition-colors">
                <span>📞</span> {SITE_CONFIG.phoneDisplay}
              </a>
              <a href={`mailto:${SITE_CONFIG.email}`}
                className="flex items-center gap-2 text-gray-400 hover:text-[#FF6B9D] text-sm transition-colors">
                <span>✉️</span> {SITE_CONFIG.email}
              </a>
            </div>
          </div>

          {/* Newsletter */}
          <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-8">
            <FooterNewsletter />
            <FooterSocial />
          </div>
        </div>

        {/* Navigation Links */}
        <div className="py-10 border-b border-white/10">
          <FooterLinks />
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Copyright */}
          <p className="text-gray-500 text-xs text-center md:text-left">
            © {year} {SITE_CONFIG.name}. All rights reserved. Made with ❤️ for happy parents.
          </p>

          {/* Payment methods */}
          <div className="flex items-center gap-2 flex-wrap justify-center">
            <span className="text-gray-500 text-xs mr-1">We Accept:</span>
            {['Visa', 'MC', 'UPI', 'Paytm', 'GPay', 'COD'].map((method) => (
              <span
                key={method}
                className="px-2 py-1 bg-white/10 rounded text-gray-400 text-[10px] font-medium border border-white/10"
              >
                {method}
              </span>
            ))}
          </div>

          {/* Legal links */}
          <div className="flex items-center gap-4">
            {[
              { label: 'Privacy', href: '/privacy' },
              { label: 'Terms', href: '/terms' },
              { label: 'Cookies', href: '/cookies' },
            ].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-gray-500 hover:text-gray-300 text-xs transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Back to top */}
      <BackToTop />
    </footer>
  );
}