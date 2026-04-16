/**
 * Application Constants
 * Central configuration and static data for BabyBliss
 */

// ============================================
// SITE CONFIGURATION
// ============================================
export const SITE_CONFIG = {
  name: 'BabyBliss',
  tagline: 'Where Every Little Moment Matters',
  description:
    'Premium baby & kids e-commerce platform offering the best products for your little ones. From clothing to toys, feeding to nursery - everything you need for happy parenting.',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://babybliss.com',
  logo: '/images/logo.svg',
  logoAlt: '/images/logo-alt.svg',
  favicon: '/favicon.ico',
  email: 'hello@babybliss.com',
  phone: '+91 1800-123-4567',
  phoneDisplay: '1800-123-4567',
  address: '123 Baby Lane, Mumbai, Maharashtra 400001, India',
  currency: 'INR',
  currencySymbol: '₹',
  locale: 'en-IN',
  timezone: 'Asia/Kolkata',
};

// ============================================
// SEO / METADATA
// ============================================
export const SEO_CONFIG = {
  titleTemplate: '%s | BabyBliss',
  defaultTitle: 'BabyBliss - Premium Baby & Kids Store',
  defaultDescription:
    'Shop the best baby & kids products online. Premium quality clothing, toys, feeding essentials, nursery decor & more. Free delivery on orders above ₹499.',
  keywords: [
    'baby products',
    'kids clothing',
    'baby toys',
    'newborn essentials',
    'baby care',
    'kids fashion',
    'baby store online',
    'children clothing',
    'baby feeding',
    'nursery decor',
  ],
  ogImage: '/images/og-image.jpg',
  twitterHandle: '@babybliss',
};

// ============================================
// NAVIGATION
// ============================================
export const MAIN_NAVIGATION = [
  {
    id: 'clothing',
    label: 'Clothing',
    href: '/category/clothing',
    icon: '👕',
    featured: true,
    megaMenu: true,
    columns: [
      {
        title: 'Boys',
        links: [
          { label: 'T-Shirts', href: '/category/clothing/boys/t-shirts' },
          { label: 'Shirts', href: '/category/clothing/boys/shirts' },
          { label: 'Jeans & Trousers', href: '/category/clothing/boys/jeans' },
          { label: 'Shorts', href: '/category/clothing/boys/shorts' },
          { label: 'Ethnic Wear', href: '/category/clothing/boys/ethnic' },
          { label: 'Winter Wear', href: '/category/clothing/boys/winter' },
        ],
      },
      {
        title: 'Girls',
        links: [
          { label: 'Dresses & Frocks', href: '/category/clothing/girls/dresses' },
          { label: 'Tops', href: '/category/clothing/girls/tops' },
          { label: 'Leggings', href: '/category/clothing/girls/leggings' },
          { label: 'Skirts', href: '/category/clothing/girls/skirts' },
          { label: 'Ethnic Wear', href: '/category/clothing/girls/ethnic' },
          { label: 'Party Wear', href: '/category/clothing/girls/party' },
        ],
      },
      {
        title: 'Baby (0-2Y)',
        links: [
          { label: 'Rompers & Bodysuits', href: '/category/clothing/baby/rompers' },
          { label: 'Onesies', href: '/category/clothing/baby/onesies' },
          { label: 'Sets & Combos', href: '/category/clothing/baby/sets' },
          { label: 'Sleepwear', href: '/category/clothing/baby/sleepwear' },
          { label: 'Booties & Socks', href: '/category/clothing/baby/booties' },
        ],
      },
    ],
    banner: {
      image: '/images/banners/clothing-mega.jpg',
      title: 'New Season Collection',
      subtitle: 'Up to 50% off',
      href: '/sale/clothing',
    },
  },
  {
    id: 'feeding',
    label: 'Feeding & Nursing',
    href: '/category/feeding',
    icon: '🍼',
    featured: false,
    megaMenu: true,
    columns: [
      {
        title: 'Feeding',
        links: [
          { label: 'Baby Bottles', href: '/category/feeding/bottles' },
          { label: 'Breast Pumps', href: '/category/feeding/breast-pumps' },
          { label: 'Sterilizers', href: '/category/feeding/sterilizers' },
          { label: 'Bibs & Burp Cloths', href: '/category/feeding/bibs' },
          { label: 'Sippers & Cups', href: '/category/feeding/sippers' },
          { label: 'Plates & Bowls', href: '/category/feeding/plates' },
        ],
      },
      {
        title: 'Baby Food',
        links: [
          { label: 'Cereals', href: '/category/feeding/cereals' },
          { label: 'Purees', href: '/category/feeding/purees' },
          { label: 'Snacks', href: '/category/feeding/snacks' },
          { label: 'Formula', href: '/category/feeding/formula' },
        ],
      },
    ],
  },
  {
    id: 'toys',
    label: 'Toys & Games',
    href: '/category/toys',
    icon: '🧸',
    featured: true,
    megaMenu: true,
    columns: [
      {
        title: 'By Type',
        links: [
          { label: 'Soft Toys', href: '/category/toys/soft-toys' },
          { label: 'Building Blocks', href: '/category/toys/building-blocks' },
          { label: 'Educational Toys', href: '/category/toys/educational' },
          { label: 'Musical Toys', href: '/category/toys/musical' },
          { label: 'Outdoor Play', href: '/category/toys/outdoor' },
          { label: 'Ride-Ons', href: '/category/toys/ride-ons' },
        ],
      },
      {
        title: 'By Age',
        links: [
          { label: '0-6 Months', href: '/category/toys/0-6-months' },
          { label: '6-12 Months', href: '/category/toys/6-12-months' },
          { label: '1-2 Years', href: '/category/toys/1-2-years' },
          { label: '2-4 Years', href: '/category/toys/2-4-years' },
          { label: '4-8 Years', href: '/category/toys/4-8-years' },
          { label: '8+ Years', href: '/category/toys/8-plus-years' },
        ],
      },
    ],
  },
  {
    id: 'diapers',
    label: 'Diapering',
    href: '/category/diapers',
    icon: '🧷',
    featured: false,
    megaMenu: false,
    columns: [
      {
        title: 'Diapering',
        links: [
          { label: 'Diapers', href: '/category/diapers/diapers' },
          { label: 'Diaper Pants', href: '/category/diapers/diaper-pants' },
          { label: 'Wipes', href: '/category/diapers/wipes' },
          { label: 'Diaper Bags', href: '/category/diapers/bags' },
          { label: 'Rash Creams', href: '/category/diapers/rash-creams' },
          { label: 'Changing Mats', href: '/category/diapers/changing-mats' },
        ],
      },
    ],
  },
  {
    id: 'bath-skin',
    label: 'Bath & Skin Care',
    href: '/category/bath-skin',
    icon: '🛁',
    featured: false,
    megaMenu: false,
    columns: [
      {
        title: 'Bath & Skin',
        links: [
          { label: 'Baby Shampoo', href: '/category/bath-skin/shampoo' },
          { label: 'Body Wash', href: '/category/bath-skin/body-wash' },
          { label: 'Lotions & Oils', href: '/category/bath-skin/lotions' },
          { label: 'Towels & Washcloths', href: '/category/bath-skin/towels' },
          { label: 'Bath Tubs', href: '/category/bath-skin/bath-tubs' },
          { label: 'Sunscreen', href: '/category/bath-skin/sunscreen' },
        ],
      },
    ],
  },
  {
    id: 'gear',
    label: 'Gear & Safety',
    href: '/category/gear',
    icon: '🚗',
    featured: false,
    megaMenu: true,
    columns: [
      {
        title: 'On the Go',
        links: [
          { label: 'Strollers', href: '/category/gear/strollers' },
          { label: 'Car Seats', href: '/category/gear/car-seats' },
          { label: 'Baby Carriers', href: '/category/gear/carriers' },
          { label: 'Baby Walkers', href: '/category/gear/walkers' },
        ],
      },
      {
        title: 'Safety',
        links: [
          { label: 'Baby Monitors', href: '/category/gear/monitors' },
          { label: 'Safety Gates', href: '/category/gear/safety-gates' },
          { label: 'Corner Guards', href: '/category/gear/corner-guards' },
          { label: 'Socket Covers', href: '/category/gear/socket-covers' },
        ],
      },
    ],
  },
  {
    id: 'nursery',
    label: 'Nursery',
    href: '/category/nursery',
    icon: '🛏️',
    featured: false,
    megaMenu: false,
    columns: [
      {
        title: 'Nursery',
        links: [
          { label: 'Cribs & Cradles', href: '/category/nursery/cribs' },
          { label: 'Bedding Sets', href: '/category/nursery/bedding' },
          { label: 'Blankets & Swaddles', href: '/category/nursery/blankets' },
          { label: 'Pillows & Bolsters', href: '/category/nursery/pillows' },
          { label: 'Mosquito Nets', href: '/category/nursery/mosquito-nets' },
          { label: 'Room Decor', href: '/category/nursery/decor' },
        ],
      },
    ],
  },
  {
    id: 'footwear',
    label: 'Footwear',
    href: '/category/footwear',
    icon: '👟',
    featured: false,
    megaMenu: false,
    columns: [
      {
        title: 'Footwear',
        links: [
          { label: 'Casual Shoes', href: '/category/footwear/casual' },
          { label: 'Sandals', href: '/category/footwear/sandals' },
          { label: 'Sports Shoes', href: '/category/footwear/sports' },
          { label: 'Flip Flops', href: '/category/footwear/flip-flops' },
          { label: 'Booties', href: '/category/footwear/booties' },
          { label: 'School Shoes', href: '/category/footwear/school' },
        ],
      },
    ],
  },
];

// Secondary / utility navigation
export const UTILITY_NAVIGATION = [
  { label: 'Track Order', href: '/track-order', icon: '📦' },
  { label: 'Help Center', href: '/help', icon: '❓' },
  { label: 'Store Locator', href: '/stores', icon: '📍' },
];

// ============================================
// FOOTER NAVIGATION
// ============================================
export const FOOTER_NAVIGATION = {
  company: {
    title: 'Company',
    links: [
      { label: 'About Us', href: '/about' },
      { label: 'Careers', href: '/careers' },
      { label: 'Press & Media', href: '/press' },
      { label: 'Blog', href: '/blog' },
      { label: 'Affiliate Program', href: '/affiliate' },
    ],
  },
  help: {
    title: 'Help & Support',
    links: [
      { label: 'Help Center', href: '/help' },
      { label: 'Shipping Info', href: '/shipping' },
      { label: 'Returns & Exchanges', href: '/returns' },
      { label: 'Size Guide', href: '/size-guide' },
      { label: 'Contact Us', href: '/contact' },
    ],
  },
  policies: {
    title: 'Policies',
    links: [
      { label: 'Privacy Policy', href: '/privacy' },
      { label: 'Terms of Service', href: '/terms' },
      { label: 'Refund Policy', href: '/refund-policy' },
      { label: 'Cookie Policy', href: '/cookies' },
    ],
  },
  shop: {
    title: 'Shop',
    links: [
      { label: 'New Arrivals', href: '/new-arrivals' },
      { label: 'Best Sellers', href: '/best-sellers' },
      { label: 'Sale & Offers', href: '/sale' },
      { label: 'Gift Cards', href: '/gift-cards' },
      { label: 'Bundle Deals', href: '/bundles' },
    ],
  },
};

// ============================================
// SOCIAL MEDIA LINKS
// ============================================
export const SOCIAL_LINKS = [
  {
    name: 'Facebook',
    href: 'https://facebook.com/babybliss',
    icon: 'facebook',
    color: '#1877F2',
  },
  {
    name: 'Instagram',
    href: 'https://instagram.com/babybliss',
    icon: 'instagram',
    color: '#E4405F',
  },
  {
    name: 'Twitter',
    href: 'https://twitter.com/babybliss',
    icon: 'twitter',
    color: '#1DA1F2',
  },
  {
    name: 'YouTube',
    href: 'https://youtube.com/babybliss',
    icon: 'youtube',
    color: '#FF0000',
  },
  {
    name: 'Pinterest',
    href: 'https://pinterest.com/babybliss',
    icon: 'pinterest',
    color: '#BD081C',
  },
];

// ============================================
// PAYMENT METHODS
// ============================================
export const PAYMENT_METHODS = [
  { name: 'Visa', icon: '/images/payments/visa.svg' },
  { name: 'Mastercard', icon: '/images/payments/mastercard.svg' },
  { name: 'RuPay', icon: '/images/payments/rupay.svg' },
  { name: 'UPI', icon: '/images/payments/upi.svg' },
  { name: 'Paytm', icon: '/images/payments/paytm.svg' },
  { name: 'PhonePe', icon: '/images/payments/phonepe.svg' },
  { name: 'Google Pay', icon: '/images/payments/gpay.svg' },
  { name: 'Net Banking', icon: '/images/payments/netbanking.svg' },
  { name: 'COD', icon: '/images/payments/cod.svg' },
];

// ============================================
// BENEFITS / USP BAR
// ============================================
export const BENEFITS = [
  {
    id: 'free-delivery',
    icon: '🚚',
    title: 'Free Delivery',
    description: 'On orders above ₹499',
    color: '#FF6B9D',
  },
  {
    id: 'easy-returns',
    icon: '↩️',
    title: 'Easy Returns',
    description: '15-day hassle-free returns',
    color: '#6C5CE7',
  },
  {
    id: 'secure-payment',
    icon: '🔒',
    title: 'Secure Payment',
    description: '100% safe transactions',
    color: '#00D2A0',
  },
  {
    id: 'support',
    icon: '💬',
    title: '24/7 Support',
    description: 'Always here to help',
    color: '#FF9F43',
  },
];

// ============================================
// ANNOUNCEMENT BAR MESSAGES
// ============================================
export const ANNOUNCEMENT_MESSAGES = [
  '🎉 Grand Baby Sale! Up to 70% OFF on 10,000+ products!',
  '🚚 FREE delivery on your first order! Use code: BABYFIRST',
  '⭐ New Arrivals! Check out our Summer Collection 2024',
  '🎁 Buy 2 Get 1 Free on all Baby Clothing!',
  '💝 Extra 10% OFF on prepaid orders!',
];

// ============================================
// AGE GROUPS
// ============================================
export const AGE_GROUPS = [
  {
    id: 'newborn',
    label: 'Newborn',
    ageRange: '0-3 Months',
    minMonths: 0,
    maxMonths: 3,
    image: '/images/age-groups/newborn.jpg',
    color: '#FF6B9D',
    description: 'Essentials for your newest family member',
  },
  {
    id: 'infant',
    label: 'Infant',
    ageRange: '3-6 Months',
    minMonths: 3,
    maxMonths: 6,
    image: '/images/age-groups/infant.jpg',
    color: '#6C5CE7',
    description: 'Growing curiosity, growing needs',
  },
  {
    id: 'crawler',
    label: 'Crawler',
    ageRange: '6-12 Months',
    minMonths: 6,
    maxMonths: 12,
    image: '/images/age-groups/crawler.jpg',
    color: '#FECA57',
    description: 'On the move and exploring',
  },
  {
    id: 'toddler',
    label: 'Toddler',
    ageRange: '1-2 Years',
    minMonths: 12,
    maxMonths: 24,
    image: '/images/age-groups/toddler.jpg',
    color: '#00D2A0',
    description: 'First steps and first words',
  },
  {
    id: 'preschool',
    label: 'Pre-School',
    ageRange: '2-4 Years',
    minMonths: 24,
    maxMonths: 48,
    image: '/images/age-groups/preschool.jpg',
    color: '#FF9F43',
    description: 'Learning through play',
  },
  {
    id: 'kid',
    label: 'Kid',
    ageRange: '4-8 Years',
    minMonths: 48,
    maxMonths: 96,
    image: '/images/age-groups/kid.jpg',
    color: '#54A0FF',
    description: 'School ready and confident',
  },
  {
    id: 'tween',
    label: 'Tween',
    ageRange: '8-12 Years',
    minMonths: 96,
    maxMonths: 144,
    image: '/images/age-groups/tween.jpg',
    color: '#FF6B6B',
    description: 'Growing up with style',
  },
];

// ============================================
// SORT OPTIONS
// ============================================
export const SORT_OPTIONS = [
  { value: 'relevance', label: 'Relevance' },
  { value: 'newest', label: 'Newest First' },
  { value: 'price-low-high', label: 'Price: Low to High' },
  { value: 'price-high-low', label: 'Price: High to Low' },
  { value: 'rating', label: 'Customer Rating' },
  { value: 'discount', label: 'Discount' },
  { value: 'popularity', label: 'Popularity' },
];

// ============================================
// SIZE OPTIONS (Clothing)
// ============================================
export const SIZE_OPTIONS = {
  baby: ['Newborn', '0-3M', '3-6M', '6-9M', '9-12M', '12-18M', '18-24M'],
  kids: ['2-3Y', '3-4Y', '4-5Y', '5-6Y', '6-7Y', '7-8Y', '8-9Y', '9-10Y', '10-12Y'],
  footwear: ['C4', 'C5', 'C6', 'C7', 'C8', 'C9', 'C10', 'C11', 'C12', 'C13', '1', '2', '3'],
};

// ============================================
// COLOR SWATCHES
// ============================================
export const COLOR_OPTIONS = [
  { name: 'Red', value: '#FF6B6B' },
  { name: 'Pink', value: '#FF6B9D' },
  { name: 'Purple', value: '#6C5CE7' },
  { name: 'Blue', value: '#54A0FF' },
  { name: 'Navy', value: '#2C3E50' },
  { name: 'Green', value: '#00D2A0' },
  { name: 'Yellow', value: '#FECA57' },
  { name: 'Orange', value: '#FF9F43' },
  { name: 'White', value: '#FFFFFF' },
  { name: 'Black', value: '#2D3436' },
  { name: 'Grey', value: '#B2BEC3' },
  { name: 'Brown', value: '#A0522D' },
  { name: 'Beige', value: '#F5E6CC' },
  { name: 'Multi', value: 'linear-gradient(135deg, #FF6B9D, #6C5CE7, #54A0FF, #00D2A0)' },
];

// ============================================
// LOADER MESSAGES
// ============================================
export const LOADER_MESSAGES = [
  'Preparing something special for you... 🎀',
  'Loading adorable goodies... 🧸',
  'Getting everything baby-ready... 👶',
  'Wrapping up cuteness... 🎁',
  'Almost there, little one... ⭐',
  'Filling your world with joy... 🌈',
];

// ============================================
// BREAKPOINTS (matches Tailwind defaults)
// ============================================
export const BREAKPOINTS = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  '2xl': 1536,
};

// ============================================
// ANIMATION DURATIONS
// ============================================
export const DURATIONS = {
  fast: 200,
  normal: 400,
  slow: 600,
  slower: 800,
  slowest: 1000,
};

// ============================================
// FREE SHIPPING THRESHOLD
// ============================================
export const FREE_SHIPPING_THRESHOLD = 499;
export const SHIPPING_COST = 49;

// ============================================
// PRODUCT LIMITS
// ============================================
export const PRODUCTS_PER_PAGE = 20;
export const MAX_CART_QUANTITY = 10;
export const MAX_WISHLIST_ITEMS = 50;
export const MAX_COMPARE_ITEMS = 4;

// ============================================
// TOAST DURATIONS
// ============================================
export const TOAST_DURATION = 4000;

// ============================================
// API ENDPOINTS (for future use)
// ============================================
export const API_ENDPOINTS = {
  products: '/api/products',
  categories: '/api/categories',
  cart: '/api/cart',
  auth: '/api/auth',
  orders: '/api/orders',
  reviews: '/api/reviews',
  wishlist: '/api/wishlist',
  search: '/api/search',
  newsletter: '/api/newsletter',
};