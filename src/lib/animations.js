/* ============================================
   BabyBliss - Animation Variants & Configs
   Centralized animation definitions for
   Framer Motion throughout the app
   ============================================ */

// ===== EASING CURVES =====
export const easing = {
  // Smooth deceleration - great for entrances
  smooth: [0.16, 1, 0.3, 1],
  // Bouncy - for playful elements
  bounce: [0.68, -0.55, 0.265, 1.55],
  // Elastic - for attention-grabbing
  elastic: [0.175, 0.885, 0.32, 1.275],
  // Standard ease
  ease: [0.25, 0.1, 0.25, 1],
  // Ease in-out
  easeInOut: [0.645, 0.045, 0.355, 1],
  // Apple-like smooth
  apple: [0.25, 0.46, 0.45, 0.94],
};

// ===== DEFAULT TRANSITION =====
export const defaultTransition = {
  duration: 0.8,
  ease: easing.smooth,
};

export const springTransition = {
  type: 'spring',
  stiffness: 100,
  damping: 15,
  mass: 1,
};

export const bounceTransition = {
  type: 'spring',
  stiffness: 300,
  damping: 20,
};

// ===== CONTAINER VARIANTS (for stagger children) =====
export const containerVariants = {
  hidden: {
    opacity: 0,
  },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
      duration: 0.5,
      ease: easing.smooth,
    },
  },
  exit: {
    opacity: 0,
    transition: {
      staggerChildren: 0.05,
      staggerDirection: -1,
    },
  },
};

export const staggerContainer = (staggerDelay = 0.1, delayChildren = 0.1) => ({
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: staggerDelay,
      delayChildren: delayChildren,
    },
  },
});

// ===== ITEM VARIANTS =====
export const itemVariants = {
  hidden: {
    opacity: 0,
    y: 30,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: defaultTransition,
  },
};

// ===== FADE VARIANTS =====
export const fadeIn = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.6, ease: easing.smooth },
  },
  exit: { opacity: 0, transition: { duration: 0.3 } },
};

export const fadeUp = (distance = 60) => ({
  hidden: { opacity: 0, y: distance },
  visible: {
    opacity: 1,
    y: 0,
    transition: defaultTransition,
  },
  exit: {
    opacity: 0,
    y: -20,
    transition: { duration: 0.3 },
  },
});

export const fadeDown = (distance = 60) => ({
  hidden: { opacity: 0, y: -distance },
  visible: {
    opacity: 1,
    y: 0,
    transition: defaultTransition,
  },
});

export const fadeLeft = (distance = 60) => ({
  hidden: { opacity: 0, x: -distance },
  visible: {
    opacity: 1,
    x: 0,
    transition: defaultTransition,
  },
});

export const fadeRight = (distance = 60) => ({
  hidden: { opacity: 0, x: distance },
  visible: {
    opacity: 1,
    x: 0,
    transition: defaultTransition,
  },
});

// ===== SCALE VARIANTS =====
export const scaleUp = {
  hidden: { opacity: 0, scale: 0.6 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.7,
      ease: easing.bounce,
    },
  },
};

export const scaleIn = {
  hidden: { opacity: 0, scale: 0.85 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: defaultTransition,
  },
};

export const popIn = {
  hidden: { opacity: 0, scale: 0.5 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      type: 'spring',
      stiffness: 260,
      damping: 20,
    },
  },
};

// ===== BLUR VARIANTS =====
export const blurIn = {
  hidden: {
    opacity: 0,
    filter: 'blur(10px)',
    scale: 0.95,
  },
  visible: {
    opacity: 1,
    filter: 'blur(0px)',
    scale: 1,
    transition: {
      duration: 0.8,
      ease: easing.smooth,
    },
  },
};

// ===== CLIP REVEAL VARIANTS =====
export const clipReveal = (direction = 'left') => {
  const clipPaths = {
    left: { hidden: 'inset(0 100% 0 0)', visible: 'inset(0 0 0 0)' },
    right: { hidden: 'inset(0 0 0 100%)', visible: 'inset(0 0 0 0)' },
    top: { hidden: 'inset(0 0 100% 0)', visible: 'inset(0 0 0 0)' },
    bottom: { hidden: 'inset(100% 0 0 0)', visible: 'inset(0 0 0 0)' },
    circle: { hidden: 'circle(0% at 50% 50%)', visible: 'circle(150% at 50% 50%)' },
  };

  return {
    hidden: {
      clipPath: clipPaths[direction].hidden,
      opacity: 0,
    },
    visible: {
      clipPath: clipPaths[direction].visible,
      opacity: 1,
      transition: {
        duration: 1,
        ease: easing.smooth,
      },
    },
  };
};

// ===== BOUNCE VARIANTS =====
export const bounceIn = {
  hidden: { opacity: 0, scale: 0.3 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      type: 'spring',
      stiffness: 300,
      damping: 15,
    },
  },
};

// ===== FLIP VARIANTS =====
export const flipIn = (axis = 'Y') => ({
  hidden: {
    opacity: 0,
    rotateX: axis === 'X' ? 90 : 0,
    rotateY: axis === 'Y' ? 90 : 0,
    perspective: 400,
  },
  visible: {
    opacity: 1,
    rotateX: 0,
    rotateY: 0,
    transition: {
      duration: 0.8,
      ease: easing.smooth,
    },
  },
});

// ===== SLIDE VARIANTS =====
export const slideUp = {
  hidden: { y: '100%', opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: defaultTransition,
  },
  exit: {
    y: '-100%',
    opacity: 0,
    transition: { duration: 0.4, ease: easing.smooth },
  },
};

export const slideDown = {
  hidden: { y: '-100%', opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: defaultTransition,
  },
  exit: {
    y: '100%',
    transition: { duration: 0.4, ease: easing.smooth },
  },
};

export const slideLeft = {
  hidden: { x: '100%' },
  visible: {
    x: 0,
    transition: defaultTransition,
  },
  exit: {
    x: '-100%',
    transition: { duration: 0.4, ease: easing.smooth },
  },
};

export const slideRight = {
  hidden: { x: '-100%' },
  visible: {
    x: 0,
    transition: defaultTransition,
  },
  exit: {
    x: '100%',
    transition: { duration: 0.4, ease: easing.smooth },
  },
};

// ===== PAGE TRANSITION VARIANTS =====
export const pageTransition = {
  initial: {
    opacity: 0,
    y: 20,
  },
  animate: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: easing.smooth,
    },
  },
  exit: {
    opacity: 0,
    y: -20,
    transition: {
      duration: 0.3,
      ease: easing.ease,
    },
  },
};

// ===== HOVER VARIANTS =====
export const hoverScale = {
  rest: { scale: 1 },
  hover: {
    scale: 1.03,
    transition: { duration: 0.3, ease: easing.smooth },
  },
  tap: { scale: 0.98 },
};

export const hoverLift = {
  rest: {
    y: 0,
    boxShadow: '0 4px 20px rgba(0,0,0,0.06)',
  },
  hover: {
    y: -8,
    boxShadow: '0 20px 60px rgba(0,0,0,0.12)',
    transition: { duration: 0.3, ease: easing.smooth },
  },
};

// ===== MENU / DROPDOWN VARIANTS =====
export const menuVariants = {
  closed: {
    opacity: 0,
    y: -10,
    scale: 0.95,
    transition: { duration: 0.2, ease: easing.ease },
  },
  open: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.3,
      ease: easing.smooth,
      staggerChildren: 0.05,
    },
  },
};

export const menuItemVariants = {
  closed: { opacity: 0, x: -10 },
  open: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.3, ease: easing.smooth },
  },
};

// ===== MODAL VARIANTS =====
export const modalOverlay = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.3 },
  },
  exit: {
    opacity: 0,
    transition: { duration: 0.2, delay: 0.1 },
  },
};

export const modalContent = {
  hidden: {
    opacity: 0,
    scale: 0.9,
    y: 20,
  },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      duration: 0.4,
      ease: easing.smooth,
    },
  },
  exit: {
    opacity: 0,
    scale: 0.95,
    y: 10,
    transition: { duration: 0.2 },
  },
};

// ===== TOAST VARIANTS =====
export const toastVariants = {
  hidden: { opacity: 0, y: -20, x: 20, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    x: 0,
    scale: 1,
    transition: springTransition,
  },
  exit: {
    opacity: 0,
    x: 100,
    transition: { duration: 0.3, ease: easing.ease },
  },
};

// ===== LOADER VARIANTS =====
export const loaderVariants = {
  initial: { y: 0 },
  exit: {
    y: '-100%',
    transition: {
      duration: 0.8,
      ease: easing.smooth,
      delay: 0.2,
    },
  },
};

// ===== FLOATING ANIMATION =====
export const floatingAnimation = (duration = 6, delay = 0) => ({
  y: [0, -20, 0],
  transition: {
    duration,
    ease: 'easeInOut',
    repeat: Infinity,
    delay,
  },
});

// ===== ROTATE ANIMATION =====
export const rotateAnimation = (duration = 20) => ({
  rotate: 360,
  transition: {
    duration,
    ease: 'linear',
    repeat: Infinity,
  },
});

// ===== TEXT REVEAL CHARACTER VARIANT =====
export const textRevealContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.03,
      delayChildren: 0.1,
    },
  },
};

export const textRevealCharacter = {
  hidden: {
    opacity: 0,
    y: 50,
    rotateX: -90,
  },
  visible: {
    opacity: 1,
    y: 0,
    rotateX: 0,
    transition: {
      duration: 0.5,
      ease: easing.smooth,
    },
  },
};

// ===== WORD REVEAL =====
export const wordRevealContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

export const wordRevealWord = {
  hidden: {
    opacity: 0,
    y: 20,
    filter: 'blur(4px)',
  },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: {
      duration: 0.6,
      ease: easing.smooth,
    },
  },
};

// ===== UTILITY: Get reveal variant by name =====
export const getRevealVariant = (type = 'fadeUp', custom = {}) => {
  const variants = {
    fadeUp: fadeUp(custom.distance || 60),
    fadeDown: fadeDown(custom.distance || 60),
    fadeLeft: fadeLeft(custom.distance || 60),
    fadeRight: fadeRight(custom.distance || 60),
    scaleUp,
    scaleIn,
    blurIn,
    bounceIn,
    popIn,
    clipReveal: clipReveal(custom.direction || 'left'),
    flipIn: flipIn(custom.axis || 'Y'),
    fadeIn,
  };

  return variants[type] || variants.fadeUp;
};

// ===== PARALLAX CONFIGS =====
export const parallaxConfig = {
  hero: { speed: 0.3 },
  decorative: { speed: 0.2 },
  banner: { speed: 0.5 },
  background: { speed: 0.2 },
  fast: { speed: 0.6 },
  medium: { speed: 0.4 },
  slow: { speed: 0.2 },
};

// ===== CURSOR CONFIGS =====
export const cursorConfig = {
  dotSize: 8,
  ringSize: 40,
  ringExpandedSize: 60,
  lerp: 0.15,
  blendMode: 'difference',
};

// ===== SCROLL TRIGGER CONFIGS =====
export const scrollTriggerDefaults = {
  threshold: 0.2,
  triggerOnce: true,
  rootMargin: '0px 0px -50px 0px',
};