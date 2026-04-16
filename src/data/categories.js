/**
 * Categories Mock Data
 * 10 main categories with subcategories for BabyBliss
 */

export const categories = [
  {
    id: 'cat-001',
    name: 'Clothing',
    slug: 'clothing',
    description: 'Adorable outfits for every occasion - from playtime to party time',
    image: '/images/categories/clothing.jpg',
    icon: '👕',
    color: '#FF6B9D',
    gradient: 'linear-gradient(135deg, #FF6B9D, #FF8FB1)',
    productCount: 2450,
    featured: true,
    order: 1,
    subcategories: [
      { id: 'sub-001', name: 'T-Shirts & Tops', slug: 't-shirts-tops', count: 450 },
      { id: 'sub-002', name: 'Dresses & Frocks', slug: 'dresses-frocks', count: 380 },
      { id: 'sub-003', name: 'Rompers & Bodysuits', slug: 'rompers-bodysuits', count: 320 },
      { id: 'sub-004', name: 'Jeans & Trousers', slug: 'jeans-trousers', count: 290 },
      { id: 'sub-005', name: 'Ethnic Wear', slug: 'ethnic-wear', count: 260 },
      { id: 'sub-006', name: 'Winter Wear', slug: 'winter-wear', count: 200 },
      { id: 'sub-007', name: 'Sleepwear', slug: 'sleepwear', count: 180 },
      { id: 'sub-008', name: 'Sets & Combos', slug: 'sets-combos', count: 370 },
    ],
  },
  {
    id: 'cat-002',
    name: 'Toys & Games',
    slug: 'toys-games',
    description: 'Fun-filled toys that inspire creativity and learning',
    image: '/images/categories/toys.jpg',
    icon: '🧸',
    color: '#6C5CE7',
    gradient: 'linear-gradient(135deg, #6C5CE7, #A29BFE)',
    productCount: 1890,
    featured: true,
    order: 2,
    subcategories: [
      { id: 'sub-009', name: 'Soft Toys', slug: 'soft-toys', count: 340 },
      { id: 'sub-010', name: 'Educational Toys', slug: 'educational-toys', count: 290 },
      { id: 'sub-011', name: 'Building Blocks', slug: 'building-blocks', count: 220 },
      { id: 'sub-012', name: 'Musical Toys', slug: 'musical-toys', count: 180 },
      { id: 'sub-013', name: 'Outdoor Play', slug: 'outdoor-play', count: 250 },
      { id: 'sub-014', name: 'Ride-Ons', slug: 'ride-ons', count: 130 },
      { id: 'sub-015', name: 'Board Games', slug: 'board-games', count: 160 },
      { id: 'sub-016', name: 'Arts & Crafts', slug: 'arts-crafts', count: 320 },
    ],
  },
  {
    id: 'cat-003',
    name: 'Feeding & Nursing',
    slug: 'feeding-nursing',
    description: 'Everything for happy feeding times - bottles, bibs & more',
    image: '/images/categories/feeding.jpg',
    icon: '🍼',
    color: '#00D2A0',
    gradient: 'linear-gradient(135deg, #00D2A0, #55EFC4)',
    productCount: 980,
    featured: true,
    order: 3,
    subcategories: [
      { id: 'sub-017', name: 'Baby Bottles', slug: 'baby-bottles', count: 190 },
      { id: 'sub-018', name: 'Breast Pumps', slug: 'breast-pumps', count: 60 },
      { id: 'sub-019', name: 'Bibs & Burp Cloths', slug: 'bibs', count: 150 },
      { id: 'sub-020', name: 'Sippers & Cups', slug: 'sippers-cups', count: 120 },
      { id: 'sub-021', name: 'Plates & Bowls', slug: 'plates-bowls', count: 110 },
      { id: 'sub-022', name: 'Sterilizers', slug: 'sterilizers', count: 45 },
      { id: 'sub-023', name: 'Baby Food', slug: 'baby-food', count: 200 },
      { id: 'sub-024', name: 'High Chairs', slug: 'high-chairs', count: 55 },
    ],
  },
  {
    id: 'cat-004',
    name: 'Diapering',
    slug: 'diapering',
    description: 'Premium diapers, wipes & changing essentials',
    image: '/images/categories/diapering.jpg',
    icon: '🧷',
    color: '#FECA57',
    gradient: 'linear-gradient(135deg, #FECA57, #FEE895)',
    productCount: 650,
    featured: false,
    order: 4,
    subcategories: [
      { id: 'sub-025', name: 'Diapers', slug: 'diapers', count: 180 },
      { id: 'sub-026', name: 'Diaper Pants', slug: 'diaper-pants', count: 150 },
      { id: 'sub-027', name: 'Baby Wipes', slug: 'baby-wipes', count: 120 },
      { id: 'sub-028', name: 'Diaper Bags', slug: 'diaper-bags', count: 80 },
      { id: 'sub-029', name: 'Rash Creams', slug: 'rash-creams', count: 60 },
      { id: 'sub-030', name: 'Changing Mats', slug: 'changing-mats', count: 60 },
    ],
  },
  {
    id: 'cat-005',
    name: 'Bath & Skin Care',
    slug: 'bath-skin-care',
    description: 'Gentle care for your baby\'s delicate skin',
    image: '/images/categories/bath.jpg',
    icon: '🛁',
    color: '#54A0FF',
    gradient: 'linear-gradient(135deg, #54A0FF, #83C5FF)',
    productCount: 720,
    featured: false,
    order: 5,
    subcategories: [
      { id: 'sub-031', name: 'Baby Shampoo', slug: 'baby-shampoo', count: 90 },
      { id: 'sub-032', name: 'Body Wash', slug: 'body-wash', count: 85 },
      { id: 'sub-033', name: 'Lotions & Oils', slug: 'lotions-oils', count: 130 },
      { id: 'sub-034', name: 'Towels & Washcloths', slug: 'towels', count: 110 },
      { id: 'sub-035', name: 'Bath Tubs', slug: 'bath-tubs', count: 45 },
      { id: 'sub-036', name: 'Sunscreen', slug: 'sunscreen', count: 35 },
      { id: 'sub-037', name: 'Grooming Kits', slug: 'grooming-kits', count: 50 },
      { id: 'sub-038', name: 'Oral Care', slug: 'oral-care', count: 75 },
    ],
  },
  {
    id: 'cat-006',
    name: 'Footwear',
    slug: 'footwear',
    description: 'Tiny shoes for tiny feet - comfort meets style',
    image: '/images/categories/footwear.jpg',
    icon: '👟',
    color: '#FF9F43',
    gradient: 'linear-gradient(135deg, #FF9F43, #FFBE76)',
    productCount: 560,
    featured: true,
    order: 6,
    subcategories: [
      { id: 'sub-039', name: 'Casual Shoes', slug: 'casual-shoes', count: 120 },
      { id: 'sub-040', name: 'Sandals', slug: 'sandals', count: 100 },
      { id: 'sub-041', name: 'Sports Shoes', slug: 'sports-shoes', count: 90 },
      { id: 'sub-042', name: 'Flip Flops', slug: 'flip-flops', count: 70 },
      { id: 'sub-043', name: 'Booties', slug: 'booties', count: 80 },
      { id: 'sub-044', name: 'School Shoes', slug: 'school-shoes', count: 100 },
    ],
  },
  {
    id: 'cat-007',
    name: 'Gear & Safety',
    slug: 'gear-safety',
    description: 'Strollers, car seats & safety essentials for on-the-go',
    image: '/images/categories/gear.jpg',
    icon: '🚗',
    color: '#636E72',
    gradient: 'linear-gradient(135deg, #636E72, #B2BEC3)',
    productCount: 340,
    featured: false,
    order: 7,
    subcategories: [
      { id: 'sub-045', name: 'Strollers & Prams', slug: 'strollers', count: 65 },
      { id: 'sub-046', name: 'Car Seats', slug: 'car-seats', count: 45 },
      { id: 'sub-047', name: 'Baby Carriers', slug: 'baby-carriers', count: 55 },
      { id: 'sub-048', name: 'Baby Walkers', slug: 'baby-walkers', count: 40 },
      { id: 'sub-049', name: 'Baby Monitors', slug: 'baby-monitors', count: 35 },
      { id: 'sub-050', name: 'Safety Essentials', slug: 'safety-essentials', count: 100 },
    ],
  },
  {
    id: 'cat-008',
    name: 'Nursery',
    slug: 'nursery',
    description: 'Create the perfect space for your little dreamer',
    image: '/images/categories/nursery.jpg',
    icon: '🛏️',
    color: '#E17055',
    gradient: 'linear-gradient(135deg, #E17055, #FAB1A0)',
    productCount: 480,
    featured: true,
    order: 8,
    subcategories: [
      { id: 'sub-051', name: 'Cribs & Cradles', slug: 'cribs-cradles', count: 60 },
      { id: 'sub-052', name: 'Bedding Sets', slug: 'bedding-sets', count: 90 },
      { id: 'sub-053', name: 'Blankets & Swaddles', slug: 'blankets-swaddles', count: 110 },
      { id: 'sub-054', name: 'Pillows & Bolsters', slug: 'pillows', count: 55 },
      { id: 'sub-055', name: 'Mosquito Nets', slug: 'mosquito-nets', count: 35 },
      { id: 'sub-056', name: 'Room Decor', slug: 'room-decor', count: 130 },
    ],
  },
  {
    id: 'cat-009',
    name: 'Health & Safety',
    slug: 'health-safety',
    description: 'Keep your baby healthy and protected',
    image: '/images/categories/health.jpg',
    icon: '🏥',
    color: '#00CEC9',
    gradient: 'linear-gradient(135deg, #00CEC9, #81ECEC)',
    productCount: 380,
    featured: false,
    order: 9,
    subcategories: [
      { id: 'sub-057', name: 'Thermometers', slug: 'thermometers', count: 40 },
      { id: 'sub-058', name: 'Nasal Aspirators', slug: 'nasal-aspirators', count: 25 },
      { id: 'sub-059', name: 'Baby Medicines', slug: 'baby-medicines', count: 60 },
      { id: 'sub-060', name: 'Sanitizers', slug: 'sanitizers', count: 45 },
      { id: 'sub-061', name: 'First Aid Kits', slug: 'first-aid', count: 30 },
      { id: 'sub-062', name: 'Teethers & Soothers', slug: 'teethers', count: 80 },
      { id: 'sub-063', name: 'Humidifiers', slug: 'humidifiers', count: 20 },
      { id: 'sub-064', name: 'Supplements', slug: 'supplements', count: 80 },
    ],
  },
  {
    id: 'cat-010',
    name: 'Maternity',
    slug: 'maternity',
    description: 'Comfort and care for moms-to-be and new moms',
    image: '/images/categories/maternity.jpg',
    icon: '🤰',
    color: '#FD79A8',
    gradient: 'linear-gradient(135deg, #FD79A8, #FDCB6E)',
    productCount: 420,
    featured: false,
    order: 10,
    subcategories: [
      { id: 'sub-065', name: 'Maternity Clothing', slug: 'maternity-clothing', count: 120 },
      { id: 'sub-066', name: 'Nursing Wear', slug: 'nursing-wear', count: 90 },
      { id: 'sub-067', name: 'Maternity Pillows', slug: 'maternity-pillows', count: 35 },
      { id: 'sub-068', name: 'Stretch Mark Creams', slug: 'stretch-mark', count: 40 },
      { id: 'sub-069', name: 'Nursing Pads', slug: 'nursing-pads', count: 30 },
      { id: 'sub-070', name: 'Post-Pregnancy Care', slug: 'post-pregnancy', count: 55 },
      { id: 'sub-071', name: 'Hospital Bags', slug: 'hospital-bags', count: 50 },
    ],
  },
];

/**
 * Get a category by its slug
 * @param {string} slug - Category slug
 * @returns {object|undefined} Category object
 */
export function getCategoryBySlug(slug) {
  return categories.find((cat) => cat.slug === slug);
}

/**
 * Get a category by its ID
 * @param {string} id - Category ID
 * @returns {object|undefined} Category object
 */
export function getCategoryById(id) {
  return categories.find((cat) => cat.id === id);
}

/**
 * Get featured categories
 * @returns {Array} Featured categories
 */
export function getFeaturedCategories() {
  return categories.filter((cat) => cat.featured).sort((a, b) => a.order - b.order);
}

/**
 * Get all categories sorted by order
 * @returns {Array} Sorted categories
 */
export function getAllCategories() {
  return [...categories].sort((a, b) => a.order - b.order);
}

export default categories;