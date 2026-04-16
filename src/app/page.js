/**
 * Homepage - BabyBliss
 * Assembles all homepage sections with RevealOnScroll wrappers.
 * This is a Server Component — metadata exported here.
 *
 * Section order:
 *  1.  HeroSlider         (above fold — no RevealOnScroll for LCP)
 *  2.  BenefitsBar        (USP bar)
 *  3.  CategoryGrid       (10 category circles, 3D tilt)
 *  4.  DealsSection       (flash deals + countdown)
 *  5.  FeaturedProducts   (tabbed product grid)
 *  6.  ParallaxBanner     (full-width CTA)
 *  7.  AgeGroupSection    (shop by age)
 *  8.  BrandShowcase      (infinite logo scroll)
 *  9.  TrendingProducts   (masonry grid — lazy loaded)
 *  10. TestimonialSection (3D carousel)
 *  11. BlogSection        (parenting tips)
 *  12. NewsletterSection  (email capture + confetti)
 */

import dynamic from 'next/dynamic';

// ── Above-fold: imported normally (SSR + immediate render) ────────────────
import HeroSlider         from '@/components/home/HeroSlider/HeroSlider';
import BenefitsBar        from '@/components/home/BenefitsBar/BenefitsBar';
import CategoryGrid       from '@/components/home/CategoryGrid/CategoryGrid';
import DealsSection       from '@/components/home/DealsSection/DealsSection';
import FeaturedProducts   from '@/components/home/FeaturedProducts/FeaturedProducts';
import ParallaxBanner     from '@/components/home/ParallaxBanner/ParallaxBanner';
import AgeGroupSection    from '@/components/home/AgeGroupSection/AgeGroupSection';
import BrandShowcase      from '@/components/home/BrandShowcase/BrandShowcase';
import TestimonialSection from '@/components/home/TestimonialSection/TestimonialSection';
import BlogSection        from '@/components/home/BlogSection/BlogSection';
import NewsletterSection  from '@/components/home/NewsletterSection/NewsletterSection';
import RevealOnScroll     from '@/components/effects/RevealOnScroll/RevealOnScroll';

// ── Below-fold: lazy-loaded to reduce initial bundle size ─────────────────
// TrendingProducts uses a masonry layout with many cards — defer it.
const TrendingProducts = dynamic(
  () => import('@/components/home/TrendingProducts/TrendingProducts'),
  {
    ssr: false,
    loading: () => (
      <div
        aria-hidden="true"
        style={{
          minHeight: '400px',
          background: 'linear-gradient(180deg, #fff 0%, #fff8fa 100%)',
        }}
      />
    ),
  }
);

// ── Metadata ──────────────────────────────────────────────────────────────
export const metadata = {
  title: 'BabyBliss - Premium Baby & Kids Store | Up to 70% Off',
  description:
    'Shop premium baby and kids products online. Clothing, toys, feeding essentials, diapers, nursery decor & more. Free delivery on orders above ₹499. 2M+ happy parents trust BabyBliss.',
  keywords: [
    'baby products online',
    'kids clothing India',
    'baby toys',
    'diapers online',
    'baby care products',
    'newborn essentials',
    'baby store',
    'kids fashion',
    'baby gear',
    'toddler clothing',
  ],
  alternates: {
    canonical: process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000',
  },
  openGraph: {
    title: 'BabyBliss - Premium Baby & Kids Store',
    description:
      "India's most loved baby & kids store. Shop 50,000+ products from 500+ trusted brands. Free delivery above ₹499.",
    url: process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000',
    siteName: 'BabyBliss',
    locale: 'en_IN',
    type: 'website',
    images: [
      {
        url: '/images/og-home.jpg',
        width: 1200,
        height: 630,
        alt: 'BabyBliss - Premium Baby & Kids Store - Up to 70% Off',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'BabyBliss - Premium Baby & Kids Store | Up to 70% Off',
    description:
      'Shop premium baby & kids products online. Free delivery on orders above ₹499.',
    images: ['/images/og-home.jpg'],
    creator: '@babybliss',
    site: '@babybliss',
  },
};

// ── JSON-LD Structured Data ───────────────────────────────────────────────
const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'BabyBliss',
  url: process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000',
  logo: `${
    process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'
  }/images/logo.png`,
  description:
    "India's most loved baby & kids online store with 50,000+ products.",
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: '+91-800-BABYBLISS',
    contactType: 'customer service',
    availableLanguage: ['English', 'Hindi'],
    areaServed: 'IN',
  },
  sameAs: [
    'https://www.facebook.com/babybliss',
    'https://www.instagram.com/babybliss',
    'https://twitter.com/babybliss',
    'https://www.youtube.com/babybliss',
  ],
};

const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'BabyBliss',
  url: process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000',
  potentialAction: {
    '@type': 'SearchAction',
    target: {
      '@type': 'EntryPoint',
      urlTemplate: `${
        process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'
      }/search?q={search_term_string}`,
    },
    'query-input': 'required name=search_term_string',
  },
};

const storeSchema = {
  '@context': 'https://schema.org',
  '@type': 'Store',
  name: 'BabyBliss',
  description: 'Premium Baby & Kids Products Store',
  url: process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000',
  priceRange: '₹₹',
  currenciesAccepted: 'INR',
  paymentAccepted: 'Cash, Credit Card, Debit Card, UPI, Net Banking',
  areaServed: { '@type': 'Country', name: 'India' },
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Baby & Kids Products',
    itemListElement: [
      { '@type': 'Offer', itemOffered: { '@type': 'Product', name: 'Baby Clothing'  } },
      { '@type': 'Offer', itemOffered: { '@type': 'Product', name: 'Baby Toys'      } },
      { '@type': 'Offer', itemOffered: { '@type': 'Product', name: 'Baby Gear'      } },
      { '@type': 'Offer', itemOffered: { '@type': 'Product', name: 'Baby Care'      } },
      { '@type': 'Offer', itemOffered: { '@type': 'Product', name: 'Nursery Decor'  } },
    ],
  },
};

// ── Page ──────────────────────────────────────────────────────────────────
export default function HomePage() {
  return (
    <>
      {/* ── JSON-LD ─────────────────────────────────────────────────────── */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(storeSchema) }}
      />

      {/* ════════════════════════════════════════════════════════════════════
          SECTION 1 – HERO SLIDER
          ● Above the fold → NO RevealOnScroll (critical for LCP score)
          ● Full-width parallax slider, animated text per slide
      ════════════════════════════════════════════════════════════════════ */}
      <HeroSlider />

      {/* ════════════════════════════════════════════════════════════════════
          SECTION 2 – BENEFITS BAR
          ● Free Delivery / Easy Returns / Secure Payment / 24/7 Support
          ● Fade-up with low threshold (visible very quickly after hero)
      ════════════════════════════════════════════════════════════════════ */}
      <RevealOnScroll animation="fadeUp" threshold={0.1} delay={0}>
        <BenefitsBar />
      </RevealOnScroll>

      {/* ════════════════════════════════════════════════════════════════════
          SECTION 3 – CATEGORY GRID
          ● 10 circular category cards with 3-D tilt on hover
          ● Internal stagger animation handles each card separately
      ════════════════════════════════════════════════════════════════════ */}
      <RevealOnScroll animation="fadeUp" threshold={0.15} delay={0}>
        <CategoryGrid />
      </RevealOnScroll>

      {/* ════════════════════════════════════════════════════════════════════
          SECTION 4 – FLASH DEALS
          ● Live countdown timer + product carousel with fire badge
          ● clipReveal gives the heading a dramatic left→right wipe
      ════════════════════════════════════════════════════════════════════ */}
      <RevealOnScroll animation="clipReveal" threshold={0.1} delay={0}>
        <DealsSection />
      </RevealOnScroll>

      {/* ════════════════════════════════════════════════════════════════════
          SECTION 5 – FEATURED PRODUCTS
          ● Tab filters: New Arrivals / Best Sellers / On Sale
          ● Product grid with stagger entrance per card
      ════════════════════════════════════════════════════════════════════ */}
      <RevealOnScroll animation="fadeUp" threshold={0.1} delay={0}>
        <FeaturedProducts />
      </RevealOnScroll>

      {/* ════════════════════════════════════════════════════════════════════
          SECTION 6 – PARALLAX BANNER
          ● Full-width parallax background + animated stats counter
          ● Component manages its own parallax; no outer wrapper needed
      ════════════════════════════════════════════════════════════════════ */}
      <ParallaxBanner />

      {/* ════════════════════════════════════════════════════════════════════
          SECTION 7 – SHOP BY AGE GROUP
          ● Horizontal scrollable cards: Newborn → 6Y+
          ● Slides in from the left for a horizontal feel
      ════════════════════════════════════════════════════════════════════ */}
      <RevealOnScroll animation="fadeLeft" threshold={0.15} delay={0}>
        <AgeGroupSection />
      </RevealOnScroll>

      {/* ════════════════════════════════════════════════════════════════════
          SECTION 8 – BRAND SHOWCASE
          ● Two rows of logos scrolling in opposite directions
          ● Grayscale → color on hover
      ════════════════════════════════════════════════════════════════════ */}
      <RevealOnScroll animation="fadeUp" threshold={0.1} delay={0}>
        <BrandShowcase />
      </RevealOnScroll>

      {/* ════════════════════════════════════════════════════════════════════
          SECTION 9 – TRENDING PRODUCTS (MASONRY)
          ● Lazy-loaded via next/dynamic (heavy component)
          ● CSS columns masonry grid with stagger entrance
      ════════════════════════════════════════════════════════════════════ */}
      <RevealOnScroll animation="scaleUp" threshold={0.1} delay={0}>
        <TrendingProducts />
      </RevealOnScroll>

      {/* ════════════════════════════════════════════════════════════════════
          SECTION 10 – TESTIMONIALS
          ● 3-D card carousel with star ratings
          ● Parallax gradient background inside component
      ════════════════════════════════════════════════════════════════════ */}
      <RevealOnScroll animation="fadeUp" threshold={0.1} delay={0}>
        <TestimonialSection />
      </RevealOnScroll>

      {/* ════════════════════════════════════════════════════════════════════
          SECTION 11 – BLOG / PARENTING TIPS
          ● 3 cards with image parallax effect within each card
          ● Stagger: left card → centre → right
      ════════════════════════════════════════════════════════════════════ */}
      <RevealOnScroll animation="fadeUp" threshold={0.15} delay={0}>
        <BlogSection />
      </RevealOnScroll>

      {/* ════════════════════════════════════════════════════════════════════
          SECTION 12 – NEWSLETTER
          ● Floating decorative icons around the form
          ● Confetti burst fires on successful email submission
      ════════════════════════════════════════════════════════════════════ */}
      <RevealOnScroll animation="scaleUp" threshold={0.2} delay={0}>
        <NewsletterSection />
      </RevealOnScroll>
    </>
  );
}