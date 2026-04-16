// src/app/pages/about/page.js
// About page with parallax sections, team reveals, and company story

import { Suspense } from 'react';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import { Metadata } from 'next';
import styles from './about.module.css';

// Dynamic imports for performance
const RevealOnScroll = dynamic(
  () => import('@/components/effects/RevealOnScroll/RevealOnScroll'),
  { ssr: false }
);
const ParallaxWrapper = dynamic(
  () => import('@/components/effects/ParallaxWrapper/ParallaxWrapper'),
  { ssr: false }
);
const TextReveal = dynamic(
  () => import('@/components/effects/TextReveal/TextReveal'),
  { ssr: false }
);
const MagneticButton = dynamic(
  () => import('@/components/effects/MagneticButton/MagneticButton'),
  { ssr: false }
);
const TiltCard = dynamic(
  () => import('@/components/effects/TiltCard/TiltCard'),
  { ssr: false }
);
const CountdownTimer = dynamic(
  () => import('@/components/shared/CountdownTimer/CountdownTimer'),
  { ssr: false }
);

// ─── Metadata ──────────────────────────────────────────────────────────────
export const metadata = {
  title: 'About BabyBliss | Our Story, Mission & Team',
  description:
    'Learn about BabyBliss — India\'s most loved premium baby & kids platform. Discover our story, values, team, and commitment to every child\'s blissful journey.',
  keywords: [
    'about BabyBliss',
    'baby store India',
    'kids products',
    'our story',
    'baby care mission',
  ],
  openGraph: {
    title: 'About BabyBliss | Our Story',
    description: 'Discover the heart behind BabyBliss — built by parents, for parents.',
    images: [{ url: '/images/og/about.jpg', width: 1200, height: 630 }],
  },
};

// ─── Static Data ───────────────────────────────────────────────────────────
const stats = [
  { value: '2M+', label: 'Happy Families', icon: '👨‍👩‍👧‍👦' },
  { value: '50K+', label: 'Products', icon: '🧸' },
  { value: '500+', label: 'Trusted Brands', icon: '🏆' },
  { value: '99%', label: 'Satisfaction Rate', icon: '⭐' },
];

const values = [
  {
    icon: '💝',
    title: 'Love First',
    description:
      'Every product we carry is chosen with the same care a parent gives to their child. Quality and safety come before everything.',
    color: '#FF6B9D',
  },
  {
    icon: '🛡️',
    title: 'Safety Always',
    description:
      'All products meet or exceed international safety standards. We partner only with certified brands that share our commitment.',
    color: '#6C5CE7',
  },
  {
    icon: '🌱',
    title: 'Grow Together',
    description:
      'From newborn to teen, we grow with your family — offering the right products at every beautiful milestone.',
    color: '#00D2A0',
  },
  {
    icon: '🌍',
    title: 'Planet Positive',
    description:
      'We\'re committed to sustainability — eco-friendly packaging, carbon-neutral shipping, and supporting green brands.',
    color: '#54A0FF',
  },
  {
    icon: '🤝',
    title: 'Community First',
    description:
      'Our parenting community, expert advice columns, and 24/7 support make us more than just a store.',
    color: '#FECA57',
  },
  {
    icon: '✨',
    title: 'Delight Always',
    description:
      'We believe shopping for your little one should be as joyful as childhood itself — magical, effortless, and full of wonder.',
    color: '#FF9F43',
  },
];

const team = [
  {
    name: 'Priya Sharma',
    role: 'Founder & CEO',
    bio: 'Former NICU nurse turned entrepreneur. Priya founded BabyBliss after struggling to find safe, affordable products for her twins.',
    image: '/images/team/priya.jpg',
    emoji: '👩‍💼',
    linkedin: '#',
    twitter: '#',
  },
  {
    name: 'Arjun Mehta',
    role: 'Co-Founder & CTO',
    bio: 'Ex-Flipkart tech lead and father of three. Arjun built BabyBliss\'s platform to make parenting shopping delightfully simple.',
    image: '/images/team/arjun.jpg',
    emoji: '👨‍💻',
    linkedin: '#',
    twitter: '#',
  },
  {
    name: 'Dr. Kavya Nair',
    role: 'Head of Product Safety',
    bio: 'Pediatrician with 15 years of experience. Dr. Kavya ensures every product on BabyBliss meets the highest safety standards.',
    image: '/images/team/kavya.jpg',
    emoji: '👩‍⚕️',
    linkedin: '#',
    twitter: '#',
  },
  {
    name: 'Rohit Verma',
    role: 'Chief Experience Officer',
    bio: 'Design-obsessed dad who believes every parent deserves a magical shopping experience, not just a transaction.',
    image: '/images/team/rohit.jpg',
    emoji: '🎨',
    linkedin: '#',
    twitter: '#',
  },
  {
    name: 'Ananya Krishnan',
    role: 'Head of Community',
    bio: 'Parenting blogger with 2M+ followers turned community builder. Ananya connects BabyBliss families across India.',
    image: '/images/team/ananya.jpg',
    emoji: '🌟',
    linkedin: '#',
    twitter: '#',
  },
  {
    name: 'Vikram Singh',
    role: 'VP of Partnerships',
    bio: 'Built relationships with 500+ brands worldwide. Vikram\'s curation ensures only the best reaches BabyBliss shelves.',
    image: '/images/team/vikram.jpg',
    emoji: '🤝',
    linkedin: '#',
    twitter: '#',
  },
];

const milestones = [
  { year: '2018', event: 'BabyBliss founded in Mumbai with 100 products', icon: '🚀' },
  { year: '2019', event: 'Reached 10,000 happy families across India', icon: '👨‍👩‍👧' },
  { year: '2020', event: 'Launched BabyBliss app with 500K+ downloads', icon: '📱' },
  { year: '2021', event: 'Expanded to 50,000 products from 200+ brands', icon: '🏪' },
  { year: '2022', event: 'Series B funding — ₹200 Crore raised', icon: '💰' },
  { year: '2023', event: 'Hit 1 Million happy families milestone', icon: '🎉' },
  { year: '2024', event: '2M+ families, 500+ brands, pan-India delivery', icon: '🌟' },
];

// ─── Sub-Components ─────────────────────────────────────────────────────────

function HeroSection() {
  return (
    <section className={styles.hero} aria-label="About BabyBliss hero">
      {/* Parallax background blobs */}
      <div className={styles.heroBg} aria-hidden="true">
        <div className={`${styles.blob} ${styles.blob1}`} />
        <div className={`${styles.blob} ${styles.blob2}`} />
        <div className={`${styles.blob} ${styles.blob3}`} />
      </div>

      <div className={styles.heroContent}>
        {/* Badge */}
        <div className={styles.heroBadge} role="text">
          <span>🧸</span>
          <span>Est. 2018 · Mumbai, India</span>
        </div>

        {/* Headline */}
        <h1 className={styles.heroTitle}>
          <span className={styles.heroTitleLine}>Made by Parents,</span>
          <span className={`${styles.heroTitleLine} ${styles.heroTitleGradient}`}>
            For Parents
          </span>
        </h1>

        <p className={styles.heroSubtitle}>
          We started BabyBliss because we were frustrated parents ourselves.
          Finding safe, quality, affordable products for our children shouldn't
          be this hard — so we built the store we always wished existed.
        </p>

        <div className={styles.heroActions}>
          <MagneticButton>
            <a href="#story" className={styles.heroCta} aria-label="Read our story">
              Our Story
              <span aria-hidden="true">↓</span>
            </a>
          </MagneticButton>
          <a href="/products" className={styles.heroSecondary} aria-label="Shop now">
            Shop Now →
          </a>
        </div>
      </div>

      {/* Hero image */}
      <div className={styles.heroImage} aria-hidden="true">
        <div className={styles.heroImageWrapper}>
          <Image
            src="/images/about/hero-family.jpg"
            alt="Happy family with BabyBliss products"
            width={600}
            height={500}
            priority
            className={styles.heroImg}
            style={{ objectFit: 'cover' }}
          />
          {/* Floating badges */}
          <div className={`${styles.floatingBadge} ${styles.badge1}`} aria-hidden="true">
            <span>😍</span>
            <div>
              <strong>2M+</strong>
              <small>Happy Families</small>
            </div>
          </div>
          <div className={`${styles.floatingBadge} ${styles.badge2}`} aria-hidden="true">
            <span>⭐</span>
            <div>
              <strong>4.9/5</strong>
              <small>App Rating</small>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function StatsSection() {
  return (
    <section className={styles.stats} aria-label="Company statistics">
      <div className={styles.statsGrid}>
        {stats.map((stat, index) => (
          <RevealOnScroll key={stat.label} variant="fadeUp" delay={index * 100}>
            <div className={styles.statCard} role="figure" aria-label={`${stat.value} ${stat.label}`}>
              <div className={styles.statIcon} aria-hidden="true">{stat.icon}</div>
              <div className={styles.statValue}>{stat.value}</div>
              <div className={styles.statLabel}>{stat.label}</div>
            </div>
          </RevealOnScroll>
        ))}
      </div>
    </section>
  );
}

function StorySection() {
  return (
    <section id="story" className={styles.story} aria-label="Our story">
      <div className={styles.storyContainer}>
        {/* Left: Image */}
        <RevealOnScroll variant="fadeLeft" className={styles.storyImageSide}>
          <div className={styles.storyImageWrapper}>
            <Image
              src="/images/about/founders.jpg"
              alt="BabyBliss founders Priya and Arjun"
              width={520}
              height={580}
              className={styles.storyImage}
              style={{ objectFit: 'cover' }}
            />
            <div className={styles.storyImageAccent} aria-hidden="true">
              <span>💕</span>
              <p>"We built the store we always wanted"</p>
              <small>— Priya & Arjun, Founders</small>
            </div>
          </div>
        </RevealOnScroll>

        {/* Right: Story text */}
        <RevealOnScroll variant="fadeRight" className={styles.storyContent}>
          <div className={styles.sectionTag}>Our Story</div>
          <h2 className={styles.sectionTitle}>
            Born from a parent's{' '}
            <span className={styles.gradientText}>frustration</span>
          </h2>

          <div className={styles.storyText}>
            <p>
              It was 2018. Priya, a NICU nurse and new mother of twins, was
              overwhelmed. Not by the babies (well, maybe a little), but by the
              impossible task of finding safe, affordable, quality products for
              them. Every store was either too expensive, too unsafe, or offered
              zero guidance.
            </p>
            <p>
              She called her college friend Arjun, a tech lead at Flipkart, and
              said: <em>"We should build this."</em> Six months later, with
              ₹15 lakhs in savings and a WhatsApp group of 200 parent friends as
              their first customers, BabyBliss was born.
            </p>
            <p>
              Today, we serve over 2 million families across India. But our
              promise remains exactly the same: <strong>every product on
              BabyBliss is something we'd give to our own children.</strong>
            </p>
          </div>

          <div className={styles.storyHighlights} role="list">
            {[
              'All products pediatrician-approved',
              'Every brand safety-audited',
              '30-day no-questions returns',
              'Free delivery above ₹499',
            ].map((point) => (
              <div key={point} className={styles.storyHighlight} role="listitem">
                <span className={styles.checkIcon} aria-hidden="true">✓</span>
                {point}
              </div>
            ))}
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}

function ValuesSection() {
  return (
    <section className={styles.values} aria-label="Our values">
      <div className={styles.sectionHeader}>
        <RevealOnScroll variant="fadeUp">
          <div className={styles.sectionTag}>What We Stand For</div>
          <h2 className={styles.sectionTitle}>
            Our{' '}
            <span className={styles.gradientText}>Core Values</span>
          </h2>
          <p className={styles.sectionSubtitle}>
            Six beliefs that guide every decision we make at BabyBliss
          </p>
        </RevealOnScroll>
      </div>

      <div className={styles.valuesGrid} role="list">
        {values.map((value, index) => (
          <RevealOnScroll
            key={value.title}
            variant="fadeUp"
            delay={index * 80}
          >
            <TiltCard maxTilt={8} className={styles.valueCard} role="listitem">
              <div
                className={styles.valueIcon}
                style={{ background: `${value.color}20`, color: value.color }}
                aria-hidden="true"
              >
                {value.icon}
              </div>
              <h3 className={styles.valueTitle}>{value.title}</h3>
              <p className={styles.valueDesc}>{value.description}</p>
              <div
                className={styles.valueAccent}
                style={{ background: value.color }}
                aria-hidden="true"
              />
            </TiltCard>
          </RevealOnScroll>
        ))}
      </div>
    </section>
  );
}

function MilestonesSection() {
  return (
    <section className={styles.milestones} aria-label="Company milestones timeline">
      <ParallaxWrapper speed={0.2} className={styles.milestonesBg} aria-hidden="true">
        <div className={styles.milestonesBgPattern} />
      </ParallaxWrapper>

      <div className={styles.sectionHeader}>
        <RevealOnScroll variant="fadeUp">
          <div className={styles.sectionTag}>Our Journey</div>
          <h2 className={`${styles.sectionTitle} ${styles.lightTitle}`}>
            6 Years of{' '}
            <span className={styles.gradientTextLight}>Milestones</span>
          </h2>
        </RevealOnScroll>
      </div>

      <div className={styles.timeline} role="list" aria-label="BabyBliss timeline">
        {milestones.map((milestone, index) => (
          <RevealOnScroll
            key={milestone.year}
            variant={index % 2 === 0 ? 'fadeLeft' : 'fadeRight'}
            delay={index * 100}
          >
            <div
              className={`${styles.timelineItem} ${
                index % 2 === 0 ? styles.timelineLeft : styles.timelineRight
              }`}
              role="listitem"
            >
              <div className={styles.timelineContent}>
                <div className={styles.timelineIcon} aria-hidden="true">
                  {milestone.icon}
                </div>
                <div className={styles.timelineYear}>{milestone.year}</div>
                <p className={styles.timelineEvent}>{milestone.event}</p>
              </div>
              <div className={styles.timelineDot} aria-hidden="true" />
            </div>
          </RevealOnScroll>
        ))}
        {/* Timeline center line */}
        <div className={styles.timelineLine} aria-hidden="true" />
      </div>
    </section>
  );
}

function TeamSection() {
  return (
    <section className={styles.team} aria-label="Our team">
      <div className={styles.sectionHeader}>
        <RevealOnScroll variant="fadeUp">
          <div className={styles.sectionTag}>The People</div>
          <h2 className={styles.sectionTitle}>
            Meet the{' '}
            <span className={styles.gradientText}>Dream Team</span>
          </h2>
          <p className={styles.sectionSubtitle}>
            Parents, pediatricians, designers, and dreamers — united by one mission
          </p>
        </RevealOnScroll>
      </div>

      <div className={styles.teamGrid} role="list">
        {team.map((member, index) => (
          <RevealOnScroll
            key={member.name}
            variant="fadeUp"
            delay={index * 100}
          >
            <article
              className={styles.teamCard}
              role="listitem"
              aria-label={`${member.name}, ${member.role}`}
            >
              {/* Avatar */}
              <div className={styles.teamAvatar}>
                <div className={styles.teamAvatarFallback} aria-hidden="true">
                  {member.emoji}
                </div>
                {/* In production, use actual photos */}
                {/* <Image src={member.image} alt={member.name} width={80} height={80} /> */}
              </div>

              {/* Info */}
              <h3 className={styles.teamName}>{member.name}</h3>
              <div className={styles.teamRole}>{member.role}</div>
              <p className={styles.teamBio}>{member.bio}</p>

              {/* Social links */}
              <div className={styles.teamSocial} role="list" aria-label={`${member.name} social links`}>
                <a
                  href={member.linkedin}
                  className={styles.socialLink}
                  aria-label={`${member.name} on LinkedIn`}
                  target="_blank"
                  rel="noopener noreferrer"
                  role="listitem"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                </a>
                <a
                  href={member.twitter}
                  className={styles.socialLink}
                  aria-label={`${member.name} on Twitter`}
                  target="_blank"
                  rel="noopener noreferrer"
                  role="listitem"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.747l7.73-8.835L1.254 2.25H8.08l4.259 5.63 5.905-5.63zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                </a>
              </div>
            </article>
          </RevealOnScroll>
        ))}
      </div>
    </section>
  );
}

function CtaSection() {
  return (
    <section className={styles.cta} aria-label="Call to action">
      <ParallaxWrapper speed={0.3} className={styles.ctaBg} aria-hidden="true">
        <div className={styles.ctaBgGradient} />
      </ParallaxWrapper>

      <RevealOnScroll variant="scaleUp" className={styles.ctaContent}>
        <div className={styles.ctaEmoji} aria-hidden="true">🧸</div>
        <h2 className={styles.ctaTitle}>
          Ready to Shop for Your Little One?
        </h2>
        <p className={styles.ctaSubtitle}>
          Join 2 million+ happy families who trust BabyBliss for every milestone
        </p>
        <div className={styles.ctaButtons}>
          <MagneticButton>
            <a href="/products" className={styles.ctaPrimary} aria-label="Shop all products">
              Shop Now
            </a>
          </MagneticButton>
          <a href="/contact" className={styles.ctaSecondary} aria-label="Contact us">
            Talk to Us
          </a>
        </div>
      </RevealOnScroll>
    </section>
  );
}

// ─── Main Page ──────────────────────────────────────────────────────────────
export default function AboutPage() {
  return (
    <main id="main-content" aria-label="About BabyBliss page">
      <HeroSection />
      <StatsSection />
      <StorySection />
      <ValuesSection />
      <MilestonesSection />
      <TeamSection />
      <CtaSection />
    </main>
  );
}