// src/app/pages/faq/page.js
// FAQ page with animated accordion and search

'use client';

import { useState, useMemo } from 'react';
import dynamic from 'next/dynamic';
import styles from './faq.module.css';

const RevealOnScroll = dynamic(
  () => import('@/components/effects/RevealOnScroll/RevealOnScroll'),
  { ssr: false }
);

export const metadata = {
  title: 'FAQ | BabyBliss Help Center',
  description: 'Find answers to frequently asked questions about orders, delivery, returns, payments, and more at BabyBliss.',
};

// ─── FAQ Data ──────────────────────────────────────────────────────────────
const faqCategories = [
  {
    id: 'orders',
    label: 'Orders',
    icon: '📦',
    color: '#FF6B9D',
    questions: [
      {
        q: 'How do I place an order on BabyBliss?',
        a: 'Simply browse our catalog, add items to your cart, and proceed to checkout. You can pay via UPI, cards, net banking, wallets, or Cash on Delivery. You\'ll receive an order confirmation email within minutes.',
      },
      {
        q: 'Can I modify or cancel my order?',
        a: 'You can modify or cancel your order within 24 hours of placing it, as long as it hasn\'t been shipped. Go to My Orders → Order Details → Cancel/Modify. For urgent changes, contact our support team.',
      },
      {
        q: 'How do I track my order?',
        a: 'Track your order in real-time from My Orders in your account dashboard. You\'ll also receive SMS and email updates at every step — confirmed, shipped, out for delivery, and delivered.',
      },
      {
        q: 'What if an item is out of stock after I order?',
        a: 'In the rare case an item becomes unavailable after your order, we\'ll notify you immediately and offer a full refund or a suitable alternative. We never keep you waiting without communication.',
      },
    ],
  },
  {
    id: 'delivery',
    label: 'Delivery',
    icon: '🚚',
    color: '#6C5CE7',
    questions: [
      {
        q: 'How long does delivery take?',
        a: 'Standard delivery: 3–5 business days. Express delivery: 1–2 business days (available in Mumbai, Delhi, Bangalore, Hyderabad, Chennai, Pune, Kolkata). Remote areas may take 5–7 business days.',
      },
      {
        q: 'Is delivery free?',
        a: 'Yes! Free delivery on all orders above ₹499. For orders below ₹499, a flat ₹49 shipping fee applies. Express delivery is charged at ₹99 regardless of order value.',
      },
      {
        q: 'Do you deliver outside India?',
        a: 'Currently, BabyBliss delivers only within India (all 28 states + UTs). International shipping is on our roadmap for 2025!',
      },
      {
        q: 'What happens if I\'m not home during delivery?',
        a: 'Our delivery partner will attempt delivery 3 times on different days. If all attempts fail, the package is returned to us and we\'ll issue a full refund including shipping charges.',
      },
    ],
  },
  {
    id: 'returns',
    label: 'Returns & Refunds',
    icon: '↩️',
    color: '#00D2A0',
    questions: [
      {
        q: 'What is the return policy?',
        a: 'We offer a 30-day no-questions return policy. Products must be unused, in original packaging, with all tags intact. Some exceptions apply for hygiene products (diapers, feeding items once opened).',
      },
      {
        q: 'How do I initiate a return?',
        a: 'Go to My Orders → Select the item → Request Return. Choose a pickup date, and our logistics partner will collect the item from your doorstep. No need to visit a store or post office.',
      },
      {
        q: 'When will I receive my refund?',
        a: 'Refunds are processed within 5–7 business days after we receive and inspect the returned item. UPI/card refunds typically appear within 3–5 days. Bank transfers may take up to 7 days.',
      },
      {
        q: 'Can I exchange a product instead of returning?',
        a: 'Yes! We support exchanges for a different size, color, or variant. If the exchanged item costs more, you\'ll pay the difference. If less, we refund the balance.',
      },
    ],
  },
  {
    id: 'payment',
    label: 'Payments',
    icon: '💳',
    color: '#FECA57',
    questions: [
      {
        q: 'What payment methods do you accept?',
        a: 'We accept: UPI (Google Pay, PhonePe, Paytm), Debit & Credit Cards (Visa, Mastercard, Rupay, Amex), Net Banking (50+ banks), Digital Wallets (Paytm, Amazon Pay, MobiKwik), and Cash on Delivery.',
      },
      {
        q: 'Is my payment information secure?',
        a: 'Absolutely. We use 256-bit SSL encryption and are PCI-DSS compliant. We never store your card details. Payments are processed through Razorpay, India\'s most trusted payment gateway.',
      },
      {
        q: 'Can I use multiple payment methods for one order?',
        a: 'You can combine a coupon/promo code with any payment method, but currently one primary payment method per order. We\'re working on split payment support!',
      },
      {
        q: 'Why was my payment declined?',
        a: 'Common reasons: incorrect card details, insufficient funds, bank blocking online transactions, or expired card. Try another payment method or contact your bank. Our team can help at +91 1800-BLISS-1.',
      },
    ],
  },
  {
    id: 'products',
    label: 'Products & Safety',
    icon: '🧸',
    color: '#FF9F43',
    questions: [
      {
        q: 'Are all products safe for babies?',
        a: 'Yes. Every product on BabyBliss undergoes a strict 3-step safety audit: (1) Brand certification check (BIS/ISO/CE), (2) Material safety review by our pediatric team, (3) Customer feedback monitoring. We only list products we\'d give our own children.',
      },
      {
        q: 'How do you ensure product authenticity?',
        a: 'We source directly from brand-authorized distributors and many brands directly. Every product comes with brand warranty and original packaging. We have zero tolerance for counterfeits.',
      },
      {
        q: 'Can I request a product that\'s not on the site?',
        a: 'Absolutely! Use the "Request a Product" feature in your account or email us at products@babybliss.in. We add frequently requested products to our catalog.',
      },
      {
        q: 'Do products have warranty?',
        a: 'Yes. Most products come with brand warranty (6 months to 2 years). Warranty details are listed on each product page. Claims are handled directly with the brand, with our full support.',
      },
    ],
  },
  {
    id: 'account',
    label: 'Account & Membership',
    icon: '👤',
    color: '#54A0FF',
    questions: [
      {
        q: 'Is it free to create an account?',
        a: 'Completely free! Creating an account lets you track orders, save wishlists, earn reward points, get personalized recommendations, and access exclusive member deals.',
      },
      {
        q: 'I forgot my password. What do I do?',
        a: 'Click "Forgot Password" on the login page and enter your registered email. You\'ll receive a reset link within 2 minutes. If you don\'t see it, check your spam folder.',
      },
      {
        q: 'Can I have multiple delivery addresses?',
        a: 'Yes! Save up to 10 delivery addresses in your account (home, office, parents\' place, etc.). Mark one as default and easily switch during checkout.',
      },
      {
        q: 'How do BabyBliss Reward Points work?',
        a: 'Earn 1 point for every ₹10 spent. 100 points = ₹10 discount. Points expire after 12 months. Bonus points on birthdays, reviews, and referrals. Check your points in the account dashboard.',
      },
    ],
  },
];

// ─── Main Page ──────────────────────────────────────────────────────────────
export default function FAQPage() {
  const [activeCategory, setActiveCategory] = useState('orders');
  const [searchQuery, setSearchQuery] = useState('');
  const [openItems, setOpenItems] = useState({});

  // Search across all categories
  const searchResults = useMemo(() => {
    if (!searchQuery.trim()) return null;
    const query = searchQuery.toLowerCase();
    const results = [];
    faqCategories.forEach((cat) => {
      cat.questions.forEach((item) => {
        if (
          item.q.toLowerCase().includes(query) ||
          item.a.toLowerCase().includes(query)
        ) {
          results.push({ ...item, category: cat.label, icon: cat.icon });
        }
      });
    });
    return results;
  }, [searchQuery]);

  function toggleItem(key) {
    setOpenItems((prev) => ({ ...prev, [key]: !prev[key] }));
  }

  const activeData = faqCategories.find((c) => c.id === activeCategory);

  return (
    <main id="main-content">
      {/* Hero */}
      <section className={styles.hero} aria-label="FAQ page header">
        <div className={styles.heroBg} aria-hidden="true">
          <div className={styles.heroBlob} />
        </div>
        <div className={styles.heroContent}>
          <div className={styles.badge}>❓ Help Center</div>
          <h1 className={styles.heroTitle}>
            Frequently Asked{' '}
            <span className={styles.gradientText}>Questions</span>
          </h1>
          <p className={styles.heroSubtitle}>
            Everything you need to know about BabyBliss. Can&apos;t find your
            answer?{' '}
            <a href="/contact" className={styles.heroLink}>
              Contact us
            </a>
            .
          </p>

          {/* Search */}
          <div className={styles.searchWrapper}>
            <label htmlFor="faq-search" className="sr-only">
              Search FAQs
            </label>
            <span className={styles.searchIcon} aria-hidden="true">🔍</span>
            <input
              id="faq-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search questions... e.g. 'refund', 'delivery time'"
              className={styles.searchInput}
              aria-label="Search frequently asked questions"
            />
            {searchQuery && (
              <button
                className={styles.clearSearch}
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                type="button"
              >
                ✕
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Search Results */}
      {searchResults !== null && (
        <section className={styles.searchResults} aria-live="polite" aria-label="Search results">
          <div className={styles.searchResultsInner}>
            <h2 className={styles.resultsTitle}>
              {searchResults.length > 0
                ? `${searchResults.length} result${searchResults.length !== 1 ? 's' : ''} for "${searchQuery}"`
                : `No results for "${searchQuery}"`}
            </h2>
            {searchResults.length === 0 && (
              <p className={styles.noResults}>
                Try different keywords or{' '}
                <a href="/contact">contact our support team</a>.
              </p>
            )}
            {searchResults.map((result, i) => (
              <div key={i} className={styles.resultItem}>
                <div className={styles.resultMeta}>
                  <span aria-hidden="true">{result.icon}</span>
                  <span>{result.category}</span>
                </div>
                <h3 className={styles.resultQ}>{result.q}</h3>
                <p className={styles.resultA}>{result.a}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Main FAQ Content */}
      {!searchQuery && (
        <section className={styles.faqSection} aria-label="FAQ categories">
          {/* Category tabs */}
          <div className={styles.categories} role="tablist" aria-label="FAQ categories">
            {faqCategories.map((cat) => (
              <button
                key={cat.id}
                role="tab"
                aria-selected={activeCategory === cat.id}
                aria-controls={`panel-${cat.id}`}
                id={`tab-${cat.id}`}
                className={`${styles.categoryBtn} ${
                  activeCategory === cat.id ? styles.categoryBtnActive : ''
                }`}
                onClick={() => setActiveCategory(cat.id)}
                style={
                  activeCategory === cat.id
                    ? { borderColor: cat.color, color: cat.color }
                    : {}
                }
              >
                <span aria-hidden="true">{cat.icon}</span>
                {cat.label}
              </button>
            ))}
          </div>

          {/* Questions accordion */}
          <div
            className={styles.accordion}
            role="tabpanel"
            id={`panel-${activeCategory}`}
            aria-labelledby={`tab-${activeCategory}`}
          >
            {activeData?.questions.map((item, index) => {
              const key = `${activeCategory}-${index}`;
              const isOpen = openItems[key];
              return (
                <RevealOnScroll key={key} variant="fadeUp" delay={index * 60}>
                  <div
                    className={`${styles.accordionItem} ${isOpen ? styles.accordionOpen : ''}`}
                  >
                    <button
                      className={styles.accordionQ}
                      onClick={() => toggleItem(key)}
                      aria-expanded={isOpen}
                      aria-controls={`answer-${key}`}
                      id={`question-${key}`}
                    >
                      <span className={styles.accordionQText}>{item.q}</span>
                      <span
                        className={`${styles.accordionIcon} ${isOpen ? styles.accordionIconOpen : ''}`}
                        aria-hidden="true"
                        style={isOpen ? { color: activeData.color } : {}}
                      >
                        +
                      </span>
                    </button>
                    <div
                      id={`answer-${key}`}
                      role="region"
                      aria-labelledby={`question-${key}`}
                      className={`${styles.accordionA} ${isOpen ? styles.accordionAOpen : ''}`}
                    >
                      <p>{item.a}</p>
                    </div>
                  </div>
                </RevealOnScroll>
              );
            })}
          </div>
        </section>
      )}

      {/* Still need help CTA */}
      <section className={styles.helpCta} aria-label="Need more help">
        <RevealOnScroll variant="scaleUp">
          <div className={styles.helpCtaInner}>
            <div className={styles.helpEmoji} aria-hidden="true">🤝</div>
            <h2 className={styles.helpTitle}>Still need help?</h2>
            <p className={styles.helpText}>
              Our friendly support team is just a message away.
            </p>
            <div className={styles.helpActions}>
              <a href="/contact" className={styles.helpBtnPrimary} aria-label="Contact our support team">
                Contact Support
              </a>
              <a href="tel:+911800254771" className={styles.helpBtnSecondary} aria-label="Call us at our toll-free number">
                📞 Call Us
              </a>
            </div>
          </div>
        </RevealOnScroll>
      </section>
    </main>
  );
}