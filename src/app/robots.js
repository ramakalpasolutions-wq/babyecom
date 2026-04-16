/**
 * Robots.txt - Search engine crawling rules
 */

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || 'https://babybliss.com';

export default function robots() {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: [
          '/api/',
          '/admin/',
          '/checkout/',
          '/profile/',
          '/orders/',
          '/wishlist/',
          '/addresses/',
          '/cart/',
          '/_next/',
          '/login',
          '/register',
          '/forgot-password',
        ],
      },
      {
        userAgent: 'Googlebot',
        allow: '/',
        disallow: ['/api/', '/admin/', '/checkout/'],
      },
    ],
    sitemap: `${BASE_URL}/sitemap.xml`,
    host: BASE_URL,
  };
}