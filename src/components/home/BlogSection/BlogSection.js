'use client';

/**
 * BlogSection Component
 * 3 blog cards with hover parallax within card
 */

import { useRef, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import RevealOnScroll from '@/components/effects/RevealOnScroll/RevealOnScroll';
import { formatDate } from '@/lib/utils';

const BLOG_POSTS = [
  {
    id: 'blog-001',
    title: '10 Must-Have Items for Your Newborn\'s First Month',
    slug: 'newborn-first-month-essentials',
    excerpt: 'From the perfect onesies to the right feeding tools, here\'s what you really need for your newborn\'s first month - no fluff, just essentials.',
    image: '/images/blog/newborn-essentials.jpg',
    category: 'Parenting Tips',
    date: '2024-03-15',
    readTime: '5 min read',
    author: 'Dr. Priya Sharma',
    authorAvatar: '👩‍⚕️',
    color: '#FF6B9D',
  },
  {
    id: 'blog-002',
    title: 'How to Choose the Right Car Seat for Your Baby',
    slug: 'how-to-choose-car-seat',
    excerpt: 'Safety is non-negotiable. Our complete guide breaks down everything you need to know about infant car seats, from installation to weight limits.',
    image: '/images/blog/car-seat-guide.jpg',
    category: 'Safety Guide',
    date: '2024-03-10',
    readTime: '8 min read',
    author: 'Rahul Mehta',
    authorAvatar: '👨',
    color: '#6C5CE7',
  },
  {
    id: 'blog-003',
    title: 'Best Educational Toys for Your Toddler\'s Development',
    slug: 'best-educational-toys-toddlers',
    excerpt: 'Playtime is learning time! Discover the top toys that boost cognitive skills, creativity, and motor development for your 1-3 year old.',
    image: '/images/blog/educational-toys.jpg',
    category: 'Child Development',
    date: '2024-03-05',
    readTime: '6 min read',
    author: 'Ananya Gupta',
    authorAvatar: '👩',
    color: '#00D2A0',
  },
];

function BlogCard({ post, index }) {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setMousePos({
      x: (e.clientX - rect.left) / rect.width - 0.5,
      y: (e.clientY - rect.top) / rect.height - 0.5,
    });
  };

  return (
    <RevealOnScroll animation="fadeUp" delay={index * 0.15}>
      <Link href={`/blog/${post.slug}`}>
        <motion.article
          ref={cardRef}
          onMouseMove={handleMouseMove}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => { setIsHovered(false); setMousePos({ x: 0, y: 0 }); }}
          whileHover={{ y: -6 }}
          className="bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-400 cursor-pointer group border border-gray-100"
        >
          {/* Image area */}
          <div className="relative h-52 overflow-hidden" style={{ background: `${post.color}20` }}>
            {/* Parallax image */}
            <motion.div
              className="absolute inset-0 flex items-center justify-center"
              style={{
                x: isHovered ? mousePos.x * 15 : 0,
                y: isHovered ? mousePos.y * 10 : 0,
              }}
              transition={{ type: 'spring', stiffness: 200, damping: 20 }}
            >
              {/* Placeholder - replace with next/image in production */}
              <div
                className="w-full h-full flex items-center justify-center text-8xl"
                style={{ background: `linear-gradient(135deg, ${post.color}30, ${post.color}10)` }}
              >
                {index === 0 ? '👶' : index === 1 ? '🚗' : '🧸'}
              </div>
            </motion.div>

            {/* Category badge */}
            <div className="absolute top-4 left-4">
              <span
                className="text-xs font-bold px-3 py-1.5 rounded-full text-white"
                style={{ background: post.color }}
              >
                {post.category}
              </span>
            </div>

            {/* Read time */}
            <div className="absolute top-4 right-4">
              <span className="text-xs font-medium px-3 py-1.5 rounded-full bg-black/20 text-white backdrop-blur-sm">
                {post.readTime}
              </span>
            </div>
          </div>

          {/* Content */}
          <div className="p-5">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-lg">{post.authorAvatar}</span>
              <span className="text-xs text-gray-500 font-medium">{post.author}</span>
              <span className="text-gray-300">·</span>
              <span className="text-xs text-gray-400">
                {formatDate(post.date, { month: 'short', day: 'numeric', year: 'numeric' })}
              </span>
            </div>

            <h3
              className="font-bold text-gray-900 text-base leading-snug mb-2 group-hover:text-[#FF6B9D] transition-colors"
              style={{ fontFamily: "'Fredoka', sans-serif" }}
            >
              {post.title}
            </h3>

            <p className="text-gray-500 text-sm leading-relaxed line-clamp-2">
              {post.excerpt}
            </p>

            <div className="mt-4 flex items-center gap-1 text-sm font-semibold" style={{ color: post.color }}>
              <span>Read Article</span>
              <motion.span
                animate={isHovered ? { x: 4 } : { x: 0 }}
                transition={{ type: 'spring', stiffness: 400 }}
              >
                →
              </motion.span>
            </div>
          </div>
        </motion.article>
      </Link>
    </RevealOnScroll>
  );
}

export default function BlogSection() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <RevealOnScroll animation="fadeUp">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-bold text-[#FF9F43] uppercase tracking-widest">
                Parenting Corner
              </span>
              <h2
                className="text-3xl md:text-4xl font-bold text-gray-900 mt-1"
                style={{ fontFamily: "'Fredoka', sans-serif" }}
              >
                Tips for Happy Parenting
              </h2>
            </div>
            <Link
              href="/blog"
              className="text-sm font-semibold text-[#6C5CE7] hover:text-[#FF6B9D] transition-colors flex items-center gap-1 self-start md:self-auto"
            >
              View All Articles →
            </Link>
          </div>
        </RevealOnScroll>

        {/* Blog cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {BLOG_POSTS.map((post, i) => (
            <BlogCard key={post.id} post={post} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}