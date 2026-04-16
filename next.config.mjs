// next.config.mjs
/** @type {import('next').NextConfig} */
const nextConfig = {
  // ── Images ──────────────────────────────────────────────────────────────
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'res.cloudinary.com' },
      { protocol: 'https', hostname: 'images.unsplash.com' },
      { protocol: 'https', hostname: 'via.placeholder.com' },
      { protocol: 'https', hostname: 'picsum.photos' },
      { protocol: 'https', hostname: 'cdn.babybliss.com' },
    ],
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },

  // ── Compiler ────────────────────────────────────────────────────────────
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production'
      ? { exclude: ['error', 'warn'] }
      : false,
  },

  // ── Experimental ────────────────────────────────────────────────────────
  experimental: {
    // reactCompiler is NOT supported in Next.js 14 — removed
    optimizePackageImports: [
      'framer-motion',
      'react-icons',
      'gsap',
      'swiper',
      'lottie-react',
    ],
  },

  // ── Headers ─────────────────────────────────────────────────────────────
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Frame-Options',           value: 'DENY'              },
          { key: 'X-Content-Type-Options',     value: 'nosniff'           },
          { key: 'Referrer-Policy',            value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy',         value: 'camera=(), microphone=(), geolocation=()' },
          { key: 'X-DNS-Prefetch-Control',     value: 'on'               },
        ],
      },
    ];
  },

  // ── Redirects ───────────────────────────────────────────────────────────
  async redirects() {
    return [
      {
        source:      '/home',
        destination: '/',
        permanent:   true,
      },
      {
        source:      '/shop',
        destination: '/products',
        permanent:   true,
      },
    ];
  },

  // ── Webpack ─────────────────────────────────────────────────────────────
  webpack(config, { isServer }) {
    // Exclude server-only packages from client bundle
    if (!isServer) {
      config.resolve.fallback = {
        ...config.resolve.fallback,
        fs:    false,
        net:   false,
        tls:   false,
        dns:   false,
        child_process: false,
      };
    }
    return config;
  },

  // ── Misc ────────────────────────────────────────────────────────────────
  poweredByHeader:    false,   // Remove X-Powered-By header
  compress:           true,    // Enable gzip compression
  reactStrictMode:    true,
  swcMinify:          true,
  trailingSlash:      false,
};

export default nextConfig;