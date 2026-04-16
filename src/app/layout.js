// src/app/layout.js
/* ============================================
   BabyBliss - Root Layout
   Wraps all pages with providers, fonts,
   custom cursor, smooth scroll, toast system,
   and all global context providers.

   Architecture:
   ToastProvider
     └── SmoothScroll (Lenis)
           ├── CustomCursor
           ├── skip-to-content link
           ├── Header (sticky, blur on scroll)
           ├── <main id="main-content"> {children} </main>
           └── Footer
   └── #portal-root  (modals, drawers - outside scroll wrapper)
   ============================================ */

import { Fredoka, Poppins } from 'next/font/google';
import './globals.css';

// ── Layout Components ──────────────────────────────────────────────────────
import Header from '@/components/layout/Header/Header';
import Footer from '@/components/layout/Footer/Footer';

// ── Effect Components ──────────────────────────────────────────────────────
import CustomCursor from '@/components/effects/CustomCursor/CustomCursor';
import SmoothScroll from '@/components/effects/SmoothScroll/SmoothScroll';

// ── UI Providers ───────────────────────────────────────────────────────────
import { ToastProvider } from '@/components/ui/Toast/ToastProvider';

// ─────────────────────────────────────────────────────────────────────────────
// FONT LOADING
// Using next/font/google for automatic font optimization:
//   - Self-hosted from Google Fonts CDN (no external requests at runtime)
//   - Automatic font-display: swap for CLS prevention
//   - Preloaded critical font files
//   - CSS variables injected on <html> element
// ─────────────────────────────────────────────────────────────────────────────

const fredoka = Fredoka({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-fredoka',
  display: 'swap',
  preload: true,
  fallback: ['system-ui', 'arial'],
  adjustFontFallback: true,
});

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-poppins',
  display: 'swap',
  preload: true,
  fallback: ['system-ui', 'arial'],
  adjustFontFallback: true,
});

// ─────────────────────────────────────────────────────────────────────────────
// METADATA
// Base metadata inherited by all pages via template '%s | BabyBliss'.
// Individual pages can override via their own `export const metadata = {}`.
// ─────────────────────────────────────────────────────────────────────────────

export const metadata = {
  // Title template: child pages export `title: 'Page Name'`
  // and it renders as "Page Name | BabyBliss"
  title: {
    default: 'BabyBliss - Premium Baby & Kids Store',
    template: '%s | BabyBliss',
  },

  description:
    'Discover the finest collection of baby & kids products. Premium clothing, toys, gear, feeding essentials, and more. Free delivery on orders above ₹499. Trusted by 2M+ happy parents across India.',

  keywords: [
    'baby products',
    'kids clothing',
    'baby gear',
    'children toys',
    'baby store online India',
    'organic baby products',
    'baby essentials',
    'newborn care',
    'toddler clothing',
    'baby shower gifts',
  ],

  // Used as base URL for all relative metadata URLs
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'
  ),

  // ── Open Graph ──────────────────────────────────────────────────────────
  openGraph: {
    title: 'BabyBliss - Premium Baby & Kids Store',
    description:
      'Discover the finest collection of baby & kids products. From adorable clothing to essential gear, BabyBliss has everything your little one needs.',
    siteName: 'BabyBliss',
    locale: 'en_IN',
    type: 'website',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'BabyBliss - Premium Baby & Kids Store',
        type: 'image/jpeg',
      },
    ],
  },

  // ── Twitter Card ─────────────────────────────────────────────────────────
  twitter: {
    card: 'summary_large_image',
    title: 'BabyBliss - Premium Baby & Kids Store',
    description:
      'Discover the finest collection of baby & kids products. Free delivery on orders above ₹499.',
    images: ['/og-image.jpg'],
    creator: '@babybliss',
    site: '@babybliss',
  },

  // ── Robots ───────────────────────────────────────────────────────────────
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },

  // ── Icons ────────────────────────────────────────────────────────────────
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/icon-192x192.png', sizes: '192x192', type: 'image/png' },
      { url: '/icon-512x512.png', sizes: '512x512', type: 'image/png' },
    ],
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
    other: [
      {
        rel: 'mask-icon',
        url: '/safari-pinned-tab.svg',
        color: '#FF6B9D',
      },
    ],
  },

  // ── Manifest ─────────────────────────────────────────────────────────────
  manifest: '/site.webmanifest',

  // ── Verification ─────────────────────────────────────────────────────────
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || '',
    yandex: process.env.NEXT_PUBLIC_YANDEX_VERIFICATION || '',
  },

  // ── App-specific ─────────────────────────────────────────────────────────
  applicationName: 'BabyBliss',
  category: 'shopping',
  creator: 'BabyBliss Team',
  publisher: 'BabyBliss',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
};

// ─────────────────────────────────────────────────────────────────────────────
// VIEWPORT CONFIG
// Exported separately from metadata per Next.js 14 requirements.
// ─────────────────────────────────────────────────────────────────────────────
export const viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#FF6B9D' },
    { media: '(prefers-color-scheme: dark)', color: '#FF6B9D' },
  ],
  width: 'device-width',
  initialScale: 1,
  minimumScale: 1,
  maximumScale: 5,
  userScalable: true,
  viewportFit: 'cover', // safe area insets for notched phones
};

// ─────────────────────────────────────────────────────────────────────────────
// ROOT LAYOUT
// ─────────────────────────────────────────────────────────────────────────────
export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      // CSS custom property font variables injected here
      className={`${fredoka.variable} ${poppins.variable}`}
      // Suppress React hydration mismatch warnings from
      // browser extensions that modify <html> attributes (e.g., dark mode)
      suppressHydrationWarning
    >
      <head>
        {/*
         * DNS prefetch for third-party domains loaded at runtime.
         * Reduces latency for Cloudinary images, Razorpay scripts, etc.
         * next/font handles Google Fonts itself so no preconnect needed there.
         */}
        <link rel="dns-prefetch" href="//res.cloudinary.com" />
        <link rel="dns-prefetch" href="//checkout.razorpay.com" />
        <link rel="dns-prefetch" href="//www.google-analytics.com" />

        {/* Preconnect to image CDN for faster LCP */}
        <link
          rel="preconnect"
          href="https://res.cloudinary.com"
          crossOrigin="anonymous"
        />

        {/*
         * Microsoft tile color (used when pinning to Windows Start Menu)
         */}
        <meta name="msapplication-TileColor" content="#FF6B9D" />
        <meta name="msapplication-config" content="/browserconfig.xml" />

        {/*
         * iOS-specific meta tags
         */}
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta
          name="apple-mobile-web-app-status-bar-style"
          content="black-translucent"
        />
        <meta name="apple-mobile-web-app-title" content="BabyBliss" />

        {/*
         * Prevent automatic phone number detection on iOS
         * (already set via formatDetection in metadata but belt-and-suspenders)
         */}
        <meta name="format-detection" content="telephone=no" />
      </head>

      <body
        // antialiased: enables font smoothing (Tailwind utility)
        // overflow-x-hidden: prevent horizontal scroll from animations
        className="antialiased overflow-x-hidden"
        style={{
          fontFamily: "var(--font-poppins, 'Poppins', sans-serif)",
          backgroundColor: 'var(--color-bg-primary, #FFFFFF)',
          color: 'var(--color-text-primary, #1a1a2e)',
        }}
        // Suppress hydration warnings from browser extensions
        suppressHydrationWarning
      >
        {/* ════════════════════════════════════════════════════════════════
            TOAST NOTIFICATION SYSTEM
            Wraps EVERYTHING so any component (client or server-rendered)
            can trigger a toast by calling useToast() from any depth.
            Position: top-right on desktop, bottom-center on mobile.
        ════════════════════════════════════════════════════════════════ */}
        <ToastProvider defaultPosition="top-right">

          {/* ════════════════════════════════════════════════════════════════
              SMOOTH SCROLL WRAPPER (Lenis)
              Provides buttery smooth scroll across the entire page.
              - Automatically disables on touch/mobile devices
              - Exposes lenis instance via useLenis() hook
              - Integrates with GSAP ScrollTrigger automatically
          ════════════════════════════════════════════════════════════════ */}
          <SmoothScroll>

            {/* ── Custom Cursor ──────────────────────────────────────────
                Dot (8px) + ring (40px) cursor with hover states.
                Hides itself automatically on touch devices.
                Uses mix-blend-mode: difference in dark sections.
            ──────────────────────────────────────────────────────────── */}
            <CustomCursor />

            {/* ── Skip Navigation (Accessibility) ───────────────────────
                Visually hidden; becomes visible on keyboard focus.
                Allows keyboard/screen-reader users to bypass the header
                and jump directly to page content.
                WCAG 2.1 Success Criterion 2.4.1 (Level A)
            ──────────────────────────────────────────────────────────── */}
            <a
              href="#main-content"
              className={[
                // Hidden from sighted users by default
                'sr-only',
                // Visible when focused (keyboard navigation)
                'focus:not-sr-only',
                'focus:fixed',
                'focus:top-4',
                'focus:left-4',
                'focus:z-[10000]',
                'focus:px-6',
                'focus:py-3',
                'focus:bg-[#FF6B9D]',
                'focus:text-white',
                'focus:font-semibold',
                'focus:rounded-xl',
                'focus:shadow-xl',
                'focus:outline-none',
                'focus:ring-2',
                'focus:ring-white',
                'focus:ring-offset-2',
                'focus:ring-offset-[#FF6B9D]',
                'transition-all',
                'duration-200',
              ].join(' ')}
              style={{
                fontFamily: "var(--font-poppins, 'Poppins', sans-serif)",
                fontSize: '0.875rem',
              }}
            >
              Skip to main content
            </a>

            {/* ── Sticky Site Header ────────────────────────────────────
                Contains:
                  - TopBar: announcement ticker (dismissible)
                  - Logo + primary navigation + mega menu
                  - Search bar (expandable)
                  - Cart icon with item count badge
                  - User menu (login/profile dropdown)
                  - Mobile hamburger menu

                Scroll behavior:
                  - Starts transparent over hero
                  - Becomes white/blur after scrolling 80px
                  - Hides on scroll down, shows on scroll up (headroom)
            ──────────────────────────────────────────────────────────── */}
            <Header />

            {/* ── Main Content Area ──────────────────────────────────────
                id="main-content"  → target for the skip link above
                role="main"        → ARIA landmark for assistive tech
                style paddingTop   → compensates for fixed/sticky header height
                                     CSS variable set by Header component
                                     on mount and on resize
            ──────────────────────────────────────────────────────────── */}
            <main
              id="main-content"
              role="main"
              className="min-h-screen"
              style={{
                paddingTop: 'var(--header-height, 0px)',
              }}
            >
              {/*
               * children = the current page's content (page.js exports).
               * Next.js App Router passes the page component here.
               */}
              {children}
            </main>

            {/* ── Site Footer ───────────────────────────────────────────
                Multi-column layout:
                  - Logo + tagline + social icons
                  - Navigation columns (Company, Help, Policies)
                  - Newsletter subscription
                  - Payment method icons
                  - Copyright bar with back-to-top button
            ──────────────────────────────────────────────────────────── */}
            <Footer />

          </SmoothScroll>
        </ToastProvider>

        {/* ════════════════════════════════════════════════════════════════
            PORTAL ROOT
            An empty div used as a React portal target by:
              - Modal component
              - Drawer / MiniCart slide-in
              - Tooltip (positioned)
              - QuickView overlay

            MUST be OUTSIDE SmoothScroll to avoid being affected by
            Lenis's transform on the scroll container. Overlays need
            to be fixed/absolute relative to the viewport, not the
            Lenis scroll wrapper.
        ════════════════════════════════════════════════════════════════ */}
        <div
          id="portal-root"
          aria-hidden="true"
          style={{ position: 'relative', zIndex: 9999 }}
        />

        {/* ════════════════════════════════════════════════════════════════
            SCREEN READER LIVE REGION
            Used by announce() utility (src/lib/a11y.js) to push
            dynamic messages to screen readers without moving focus.
            Examples: "Added to cart", "Filter applied", "3 results found"
        ════════════════════════════════════════════════════════════════ */}
        <div
          id="bb-announcer"
          role="status"
          aria-live="polite"
          aria-atomic="true"
          style={{
            position: 'absolute',
            width: '1px',
            height: '1px',
            margin: '-1px',
            padding: 0,
            overflow: 'hidden',
            clip: 'rect(0, 0, 0, 0)',
            whiteSpace: 'nowrap',
            border: 0,
          }}
        />

        {/* ════════════════════════════════════════════════════════════════
            DEVELOPMENT MODE BADGE
            Shows current breakpoint + "DEV" in bottom-left corner.
            Tree-shaken completely in production builds (NODE_ENV check
            is evaluated at build time by Next.js/webpack).
        ════════════════════════════════════════════════════════════════ */}
        {process.env.NODE_ENV === 'development' && (
          <div
            aria-hidden="true"
            style={{
              position: 'fixed',
              bottom: '1rem',
              left: '1rem',
              zIndex: 99998,
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              pointerEvents: 'none',
              userSelect: 'none',
            }}
          >
            {/* DEV badge */}
            <span
              style={{
                background: 'rgba(108, 92, 231, 0.92)',
                color: 'white',
                fontSize: '10px',
                fontWeight: '700',
                letterSpacing: '0.12em',
                padding: '3px 8px',
                borderRadius: '6px',
                fontFamily: 'monospace',
                backdropFilter: 'blur(8px)',
                border: '1px solid rgba(255,255,255,0.15)',
              }}
            >
              DEV
            </span>

            {/* Responsive breakpoint indicator */}
            <span
              style={{
                background: 'rgba(255, 107, 157, 0.92)',
                color: 'white',
                fontSize: '10px',
                fontWeight: '700',
                letterSpacing: '0.08em',
                padding: '3px 8px',
                borderRadius: '6px',
                fontFamily: 'monospace',
                backdropFilter: 'blur(8px)',
                border: '1px solid rgba(255,255,255,0.15)',
              }}
              className={[
                // Show only at specific breakpoints via Tailwind
                // Each span replaces the previous one
                'block',
                'sm:hidden',
              ].join(' ')}
            >
              XS
            </span>
            <span
              style={{
                background: 'rgba(255, 107, 157, 0.92)',
                color: 'white',
                fontSize: '10px',
                fontWeight: '700',
                letterSpacing: '0.08em',
                padding: '3px 8px',
                borderRadius: '6px',
                fontFamily: 'monospace',
                backdropFilter: 'blur(8px)',
                border: '1px solid rgba(255,255,255,0.15)',
              }}
              className="hidden sm:block md:hidden"
            >
              SM
            </span>
            <span
              style={{
                background: 'rgba(255, 107, 157, 0.92)',
                color: 'white',
                fontSize: '10px',
                fontWeight: '700',
                letterSpacing: '0.08em',
                padding: '3px 8px',
                borderRadius: '6px',
                fontFamily: 'monospace',
                backdropFilter: 'blur(8px)',
                border: '1px solid rgba(255,255,255,0.15)',
              }}
              className="hidden md:block lg:hidden"
            >
              MD
            </span>
            <span
              style={{
                background: 'rgba(255, 107, 157, 0.92)',
                color: 'white',
                fontSize: '10px',
                fontWeight: '700',
                letterSpacing: '0.08em',
                padding: '3px 8px',
                borderRadius: '6px',
                fontFamily: 'monospace',
                backdropFilter: 'blur(8px)',
                border: '1px solid rgba(255,255,255,0.15)',
              }}
              className="hidden lg:block xl:hidden"
            >
              LG
            </span>
            <span
              style={{
                background: 'rgba(255, 107, 157, 0.92)',
                color: 'white',
                fontSize: '10px',
                fontWeight: '700',
                letterSpacing: '0.08em',
                padding: '3px 8px',
                borderRadius: '6px',
                fontFamily: 'monospace',
                backdropFilter: 'blur(8px)',
                border: '1px solid rgba(255,255,255,0.15)',
              }}
              className="hidden xl:block 2xl:hidden"
            >
              XL
            </span>
            <span
              style={{
                background: 'rgba(255, 107, 157, 0.92)',
                color: 'white',
                fontSize: '10px',
                fontWeight: '700',
                letterSpacing: '0.08em',
                padding: '3px 8px',
                borderRadius: '6px',
                fontFamily: 'monospace',
                backdropFilter: 'blur(8px)',
                border: '1px solid rgba(255,255,255,0.15)',
              }}
              className="hidden 2xl:block"
            >
              2XL
            </span>
          </div>
        )}
      </body>
    </html>
  );
}