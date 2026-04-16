/**
 * Banners Mock Data
 * Hero banners, promo banners, and CTA sections for BabyBliss
 */

// ============================================
// HERO SLIDER BANNERS
// ============================================
export const heroBanners = [
  {
    id: 'hero-001',
    title: 'Summer Collection 2024',
    subtitle: 'Fresh styles for sunny days',
    description: 'Explore our new range of breathable, colorful outfits perfect for summer adventures. Up to 50% off on select items!',
    cta: {
      text: 'Shop Now',
      href: '/category/clothing?season=summer',
    },
    secondaryCta: {
      text: 'View Lookbook',
      href: '/lookbook/summer-2024',
    },
    image: '/images/banners/hero-summer.jpg',
    mobileImage: '/images/banners/hero-summer-mobile.jpg',
    backgroundColor: '#FFF0F5',
    textColor: '#2D3436',
    accentColor: '#FF6B9D',
    badge: 'NEW COLLECTION',
    discount: 'Up to 50% Off',
    overlayGradient: 'linear-gradient(135deg, rgba(255,107,157,0.1) 0%, rgba(108,92,231,0.1) 100%)',
    animationStyle: 'fadeUp',
    order: 1,
    active: true,
  },
  {
    id: 'hero-002',
    title: 'Toy Wonderland',
    subtitle: 'Spark imagination & creativity',
    description: 'Educational toys, building blocks, and playsets that make learning fun. Safe, non-toxic, and endlessly entertaining.',
    cta: {
      text: 'Explore Toys',
      href: '/category/toys-games',
    },
    secondaryCta: {
      text: 'Gift Guide',
      href: '/gift-guide',
    },
    image: '/images/banners/hero-toys.jpg',
    mobileImage: '/images/banners/hero-toys-mobile.jpg',
    backgroundColor: '#F0F0FF',
    textColor: '#2D3436',
    accentColor: '#6C5CE7',
    badge: 'BESTSELLERS',
    discount: 'Buy 2 Get 1 Free',
    overlayGradient: 'linear-gradient(135deg, rgba(108,92,231,0.1) 0%, rgba(84,160,255,0.1) 100%)',
    animationStyle: 'fadeLeft',
    order: 2,
    active: true,
  },
  {
    id: 'hero-003',
    title: 'Newborn Essentials',
    subtitle: 'Everything for your little miracle',
    description: 'From organic onesies to gentle skincare, find everything you need for your newborn. Curated with love by parents, for parents.',
    cta: {
      text: 'Shop Essentials',
      href: '/collections/newborn-essentials',
    },
    secondaryCta: {
      text: 'Checklist',
      href: '/newborn-checklist',
    },
    image: '/images/banners/hero-newborn.jpg',
    mobileImage: '/images/banners/hero-newborn-mobile.jpg',
    backgroundColor: '#F0FFF4',
    textColor: '#2D3436',
    accentColor: '#00D2A0',
    badge: 'FOR NEW PARENTS',
    discount: 'Extra 15% Off First Order',
    overlayGradient: 'linear-gradient(135deg, rgba(0,210,160,0.1) 0%, rgba(254,202,87,0.1) 100%)',
    animationStyle: 'scaleUp',
    order: 3,
    active: true,
  },
  {
    id: 'hero-004',
    title: 'Mega Baby Sale',
    subtitle: 'Biggest savings of the year!',
    description: 'Flat 70% off on 10,000+ products across all categories. Limited time offer - grab your favorites before they\'re gone!',
    cta: {
      text: 'Shop the Sale',
      href: '/sale',
    },
    secondaryCta: null,
    image: '/images/banners/hero-sale.jpg',
    mobileImage: '/images/banners/hero-sale-mobile.jpg',
    backgroundColor: '#FFF5F5',
    textColor: '#2D3436',
    accentColor: '#FF6B6B',
    badge: 'LIMITED TIME',
    discount: 'Up to 70% Off',
    overlayGradient: 'linear-gradient(135deg, rgba(255,107,107,0.1) 0%, rgba(255,159,67,0.1) 100%)',
    animationStyle: 'bounceIn',
    order: 4,
    active: true,
  },
  {
    id: 'hero-005',
    title: 'Gear Up for Adventures',
    subtitle: 'Travel-ready baby gear',
    description: 'Lightweight strollers, ergonomic carriers, and travel accessories. Make every outing with your little one stress-free and fun.',
    cta: {
      text: 'Shop Gear',
      href: '/category/gear-safety',
    },
    secondaryCta: {
      text: 'Compare Strollers',
      href: '/compare/strollers',
    },
    image: '/images/banners/hero-gear.jpg',
    mobileImage: '/images/banners/hero-gear-mobile.jpg',
    backgroundColor: '#F5F5FF',
    textColor: '#2D3436',
    accentColor: '#54A0FF',
    badge: 'TOP RATED',
    discount: 'Starting ₹2,999',
    overlayGradient: 'linear-gradient(135deg, rgba(84,160,255,0.1) 0%, rgba(108,92,231,0.1) 100%)',
    animationStyle: 'fadeRight',
    order: 5,
    active: true,
  },
];

// ============================================
// PROMOTIONAL BANNERS (inline / mid-page)
// ============================================
export const promoBanners = [
  {
    id: 'promo-001',
    title: 'First Order Special',
    subtitle: 'Welcome to the BabyBliss family!',
    description: 'Get flat 20% off on your very first order. No minimum purchase required.',
    cta: {
      text: 'Claim Offer',
      href: '/signup?offer=first20',
    },
    image: '/images/banners/promo-first-order.jpg',
    backgroundColor: '#FF6B9D',
    textColor: '#FFFFFF',
    code: 'BABYFIRST',
    type: 'full-width',
    active: true,
  },
  {
    id: 'promo-002',
    title: 'Diaper Subscription',
    subtitle: 'Never run out again!',
    description: 'Subscribe & save 25% on monthly diaper deliveries. Free delivery included.',
    cta: {
      text: 'Subscribe Now',
      href: '/subscribe/diapers',
    },
    image: '/images/banners/promo-diaper-sub.jpg',
    backgroundColor: '#6C5CE7',
    textColor: '#FFFFFF',
    code: null,
    type: 'half-width',
    active: true,
  },
  {
    id: 'promo-003',
    title: 'Gift Registry',
    subtitle: 'Baby shower made easy',
    description: 'Create your perfect baby registry and share it with family & friends.',
    cta: {
      text: 'Create Registry',
      href: '/registry',
    },
    image: '/images/banners/promo-registry.jpg',
    backgroundColor: '#FECA57',
    textColor: '#2D3436',
    code: null,
    type: 'half-width',
    active: true,
  },
  {
    id: 'promo-004',
    title: 'App Exclusive Deals',
    subtitle: 'Extra 10% off on app orders',
    description: 'Download the BabyBliss app for exclusive deals, faster checkout, and order tracking.',
    cta: {
      text: 'Download App',
      href: '/app',
    },
    image: '/images/banners/promo-app.jpg',
    backgroundColor: '#00D2A0',
    textColor: '#FFFFFF',
    code: 'APP10',
    type: 'full-width',
    active: true,
  },
];

// ============================================
// PARALLAX BANNER (mid-page CTA)
// ============================================
export const parallaxBanner = {
  id: 'parallax-001',
  title: 'Making Parenting Joyful',
  subtitle: 'Join 2 million+ happy parents who trust BabyBliss',
  description: 'Premium quality products, hassle-free returns, and a community that cares.',
  cta: {
    text: 'Start Shopping',
    href: '/shop',
  },
  backgroundImage: '/images/banners/parallax-bg.jpg',
  overlayColor: 'rgba(108, 92, 231, 0.7)',
  stats: [
    { value: '2M+', label: 'Happy Parents' },
    { value: '50K+', label: 'Products' },
    { value: '4.8', label: 'App Rating' },
    { value: '500+', label: 'Brands' },
  ],
};

// ============================================
// CATEGORY PROMOTION BANNERS
// ============================================
export const categoryBanners = [
  {
    id: 'cat-banner-001',
    category: 'clothing',
    title: 'Fashion Forward Kids',
    image: '/images/banners/cat-clothing.jpg',
    discount: 'Up to 60% Off',
    href: '/category/clothing',
    color: '#FF6B9D',
  },
  {
    id: 'cat-banner-002',
    category: 'toys',
    title: 'Playtime Paradise',
    image: '/images/banners/cat-toys.jpg',
    discount: 'Buy 2 Get 1 Free',
    href: '/category/toys-games',
    color: '#6C5CE7',
  },
  {
    id: 'cat-banner-003',
    category: 'feeding',
    title: 'Feeding Essentials',
    image: '/images/banners/cat-feeding.jpg',
    discount: 'Starts at ₹199',
    href: '/category/feeding-nursing',
    color: '#00D2A0',
  },
  {
    id: 'cat-banner-004',
    category: 'nursery',
    title: 'Dream Nursery',
    image: '/images/banners/cat-nursery.jpg',
    discount: 'Flat 40% Off',
    href: '/category/nursery',
    color: '#FF9F43',
  },
];

/**
 * Get active hero banners
 * @returns {Array} Active hero banners sorted by order
 */
export function getActiveHeroBanners() {
  return heroBanners
    .filter((b) => b.active)
    .sort((a, b) => a.order - b.order);
}

/**
 * Get active promo banners
 * @param {string} type - 'full-width' or 'half-width' (optional)
 * @returns {Array} Active promo banners
 */
export function getActivePromoBanners(type) {
  const active = promoBanners.filter((b) => b.active);
  if (type) return active.filter((b) => b.type === type);
  return active;
}

export default {
  heroBanners,
  promoBanners,
  parallaxBanner,
  categoryBanners,
};