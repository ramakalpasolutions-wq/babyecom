'use client';

/**
 * FAQPageClient - Interactive FAQ page with animated accordion
 * Client component handling animations and interactions
 */

import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FiChevronDown,
  FiSearch,
  FiPackage,
  FiTruck,
  FiRefreshCw,
  FiCreditCard,
  FiShield,
  FiHelpCircle,
  FiMessageCircle,
  FiPhone,
  FiMail,
} from 'react-icons/fi';
import Link from 'next/link';
import styles from './faq.module.css';

// ── FAQ Data ──────────────────────────────────────────────────────────────
const FAQ_CATEGORIES = [
  {
    id: 'orders',
    label: 'Orders',
    icon: <FiPackage />,
    color: '#FF6B9D',
    questions: [
      {
        id: 'o1',
        q: 'How do I place an order on BabyBliss?',
        a: 'Placing an order is simple! Browse our products, add items to your cart, and proceed to checkout. You can pay via UPI, credit/debit card, net banking, or Cash on Delivery. Once confirmed, you\'ll receive an order confirmation email within minutes.',
      },
      {
        id: 'o2',
        q: 'Can I modify or cancel my order after placing it?',
        a: 'You can cancel or modify your order within 2 hours of placing it. Go to My Orders → select the order → click "Cancel/Modify". After 2 hours, the order enters processing and cannot be changed. Contact our support team immediately if you need urgent help.',
      },
      {
        id: 'o3',
        q: 'How do I track my order?',
        a: 'Once your order ships, you\'ll receive a tracking link via SMS and email. You can also track it in real-time from My Account → My Orders → Track Order. We partner with leading logistics companies for reliable tracking.',
      },
      {
        id: 'o4',
        q: 'What if an item is out of stock?',
        a: 'Click "Notify Me" on the product page and we\'ll email you as soon as it\'s back in stock. For urgent needs, our support team can suggest similar in-stock alternatives.',
      },
      {
        id: 'o5',
        q: 'Can I place a bulk or wholesale order?',
        a: 'Yes! For orders above ₹10,000, contact our B2B team at wholesale@babybliss.com for special pricing and dedicated account management.',
      },
    ],
  },
  {
    id: 'delivery',
    label: 'Delivery',
    icon: <FiTruck />,
    color: '#6C5CE7',
    questions: [
      {
        id: 'd1',
        q: 'What are the delivery charges?',
        a: 'Delivery is FREE on all orders above ₹499. For orders below ₹499, a flat delivery fee of ₹49 applies. Express delivery (1-2 days) is available in select cities for ₹99 extra.',
      },
      {
        id: 'd2',
        q: 'How long does delivery take?',
        a: 'Standard delivery takes 3-5 business days for metro cities and 5-7 days for other locations. Express delivery (available in 25+ cities) delivers in 1-2 business days. Remote areas may take up to 10 business days.',
      },
      {
        id: 'd3',
        q: 'Do you deliver across India?',
        a: 'Yes, we deliver to 27,000+ pin codes across India including all major cities, tier-2, and tier-3 towns. Enter your pin code on the product page to check delivery availability.',
      },
      {
        id: 'd4',
        q: 'What happens if I miss my delivery?',
        a: 'Our delivery partner will attempt delivery 3 times. After 3 failed attempts, the package returns to our warehouse and we\'ll reach out to schedule redelivery. There\'s no additional charge for the first redelivery.',
      },
      {
        id: 'd5',
        q: 'Can I schedule a specific delivery time?',
        a: 'Yes, for Express Delivery orders in supported cities, you can choose a 2-hour delivery slot during checkout. Standard orders cannot be scheduled to a specific time.',
      },
    ],
  },
  {
    id: 'returns',
    label: 'Returns',
    icon: <FiRefreshCw />,
    color: '#00D2A0',
    questions: [
      {
        id: 'r1',
        q: 'What is your return policy?',
        a: 'We offer a hassle-free 30-day return policy for most products. Items must be unused, unwashed, in original packaging with tags attached. Some categories like diapers, breast pumps, and personalised items are non-returnable for hygiene reasons.',
      },
      {
        id: 'r2',
        q: 'How do I initiate a return?',
        a: 'Go to My Orders → select the item → click "Return Item" → choose your reason → confirm. Our team will schedule a pickup within 24-48 hours. Refunds are processed within 5-7 business days after we receive the item.',
      },
      {
        id: 'r3',
        q: 'Can I exchange a product instead of returning it?',
        a: 'Absolutely! During the return process, select "Exchange" instead of "Refund". You can exchange for a different size, color, or an entirely different product of equal or higher value (paying the difference).',
      },
      {
        id: 'r4',
        q: 'What if I received a damaged or wrong product?',
        a: 'We\'re so sorry! Please report within 48 hours via My Orders → "Report an Issue" with photos. We\'ll arrange an immediate replacement or full refund, whichever you prefer, at no extra cost.',
      },
      {
        id: 'r5',
        q: 'How long does the refund take?',
        a: 'Once we receive and inspect your return, refunds are processed in 2-3 business days. The amount reflects in your account within 5-7 business days depending on your bank. UPI refunds typically arrive within 1-2 business days.',
      },
    ],
  },
  {
    id: 'payments',
    label: 'Payments',
    icon: <FiCreditCard />,
    color: '#FF9F43',
    questions: [
      {
        id: 'p1',
        q: 'What payment methods do you accept?',
        a: 'We accept all major payment methods: UPI (GPay, PhonePe, Paytm), Credit/Debit Cards (Visa, Mastercard, RuPay), Net Banking, EMI (no-cost EMI on orders above ₹3,000), and Cash on Delivery (up to ₹10,000).',
      },
      {
        id: 'p2',
        q: 'Is it safe to pay on BabyBliss?',
        a: 'Yes, completely safe. We use 256-bit SSL encryption for all transactions. We\'re PCI-DSS compliant and powered by Razorpay — India\'s most trusted payment gateway. We never store your card details.',
      },
      {
        id: 'p3',
        q: 'Are there any hidden charges?',
        a: 'Never. The price you see is exactly what you pay (excluding delivery charges if applicable). All taxes are included in the displayed price. No hidden fees, no surprise charges at checkout.',
      },
      {
        id: 'p4',
        q: 'Can I use multiple payment methods?',
        a: 'You can use BabyBliss wallet credits or coupons along with any payment method. For example, pay ₹200 with wallet credits and the balance via UPI.',
      },
      {
        id: 'p5',
        q: 'How does Cash on Delivery work?',
        a: 'COD is available on orders up to ₹10,000. Pay the exact amount to the delivery partner when your order arrives. COD orders typically take 1 extra day compared to prepaid orders.',
      },
    ],
  },
  {
    id: 'account',
    label: 'Account & Safety',
    icon: <FiShield />,
    color: '#54A0FF',
    questions: [
      {
        id: 'a1',
        q: 'How do I create a BabyBliss account?',
        a: 'Click "Sign Up" at the top right, enter your mobile number or email, verify with OTP, and you\'re done! You can also sign up with Google or Facebook for faster access.',
      },
      {
        id: 'a2',
        q: 'I forgot my password. How do I reset it?',
        a: 'Click "Forgot Password" on the login page, enter your registered email/mobile, and we\'ll send a reset link or OTP. The link is valid for 30 minutes. Contact support if you still can\'t access your account.',
      },
      {
        id: 'a3',
        q: 'How do I update my delivery address?',
        a: 'Go to My Account → Addresses → Add/Edit Address. You can save up to 5 addresses and mark one as default. Addresses can also be added or changed at checkout.',
      },
      {
        id: 'a4',
        q: 'Is my personal data safe with BabyBliss?',
        a: 'Your privacy is our priority. We\'re fully GDPR and PDPB compliant. We never sell your data to third parties. You can request data deletion anytime from My Account → Privacy Settings.',
      },
    ],
  },
];

// ── AccordionItem ─────────────────────────────────────────────────────────
function AccordionItem({ item, isOpen, onToggle }) {
  const contentRef = useRef(null);

  return (
    <div
      className={`${styles.accordionItem} ${isOpen ? styles.accordionOpen : ''}`}
    >
      <button
        className={styles.accordionTrigger}
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-controls={`faq-${item.id}`}
        id={`faq-btn-${item.id}`}
        type="button"
      >
        <span className={styles.question}>{item.q}</span>
        <motion.span
          className={styles.chevron}
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          aria-hidden="true"
        >
          <FiChevronDown />
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id={`faq-${item.id}`}
            role="region"
            aria-labelledby={`faq-btn-${item.id}`}
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{
              height: 'auto',
              opacity: 1,
              transition: {
                height: { duration: 0.4, ease: [0.16, 1, 0.3, 1] },
                opacity: { duration: 0.3, delay: 0.1 },
              },
            }}
            exit={{
              height: 0,
              opacity: 0,
              transition: {
                height: { duration: 0.3, ease: [0.16, 1, 0.3, 1] },
                opacity: { duration: 0.2 },
              },
            }}
            style={{ overflow: 'hidden' }}
          >
            <div ref={contentRef} className={styles.answer}>
              <p>{item.a}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ── Main Client Component ─────────────────────────────────────────────────
export default function FAQPageClient() {
  const [activeCategory, setActiveCategory] = useState('orders');
  const [openItems, setOpenItems]           = useState(new Set());
  const [searchQuery, setSearchQuery]       = useState('');

  const currentCategory = FAQ_CATEGORIES.find((c) => c.id === activeCategory);

  // ── Search filter ────────────────────────────────────────────────────
  const filteredQuestions = searchQuery.trim()
    ? FAQ_CATEGORIES.flatMap((cat) =>
        cat.questions.filter(
          (q) =>
            q.q.toLowerCase().includes(searchQuery.toLowerCase()) ||
            q.a.toLowerCase().includes(searchQuery.toLowerCase())
        )
      )
    : currentCategory?.questions || [];

  const isSearching = searchQuery.trim().length > 0;

  // ── Toggle accordion ─────────────────────────────────────────────────
  const toggleItem = (id) => {
    setOpenItems((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.clear(); // single-open mode
        next.add(id);
      }
      return next;
    });
  };

  return (
    <div className={styles.page}>

      {/* ── Hero ──────────────────────────────────────────────────────── */}
      <section className={styles.hero}>
        <motion.div
          className={styles.heroInner}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className={styles.heroBadge}>
            <FiHelpCircle aria-hidden="true" />
            Help Center
          </span>

          <h1 className={styles.heroTitle}>
            Frequently Asked{' '}
            <span className="gradient-text">Questions</span>
          </h1>

          <p className={styles.heroSubtitle}>
            Can&apos;t find what you&apos;re looking for? Our support team is
            available 24/7 to help you.
          </p>

          {/* Search bar */}
          <div className={styles.searchWrapper}>
            <FiSearch className={styles.searchIcon} aria-hidden="true" />
            <input
              type="search"
              className={styles.searchInput}
              placeholder="Search questions…"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setOpenItems(new Set());
              }}
              aria-label="Search FAQ questions"
            />
            {searchQuery && (
              <button
                className={styles.searchClear}
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                type="button"
              >
                ✕
              </button>
            )}
          </div>
        </motion.div>
      </section>

      {/* ── Body ──────────────────────────────────────────────────────── */}
      <section className={styles.body}>
        <div className={styles.container}>

          {/* ── Category Tabs ──────────────────────────────────────── */}
          {!isSearching && (
            <nav
              className={styles.categoryNav}
              aria-label="FAQ categories"
              role="tablist"
            >
              {FAQ_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  role="tab"
                  aria-selected={activeCategory === cat.id}
                  className={`${styles.categoryTab} ${
                    activeCategory === cat.id ? styles.categoryTabActive : ''
                  }`}
                  onClick={() => {
                    setActiveCategory(cat.id);
                    setOpenItems(new Set());
                  }}
                  style={
                    activeCategory === cat.id
                      ? {
                          '--tab-color': cat.color,
                          borderColor: cat.color,
                          color: cat.color,
                        }
                      : {}
                  }
                  type="button"
                >
                  <span className={styles.categoryIcon}>{cat.icon}</span>
                  <span>{cat.label}</span>

                  {activeCategory === cat.id && (
                    <motion.span
                      className={styles.categoryActiveBar}
                      layoutId="faq-category-bar"
                      style={{ backgroundColor: cat.color }}
                      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                    />
                  )}
                </button>
              ))}
            </nav>
          )}

          {/* ── Accordion ──────────────────────────────────────────── */}
          <div className={styles.accordionWrapper} role="tabpanel">
            {isSearching && (
              <p className={styles.searchResultCount}>
                {filteredQuestions.length === 0
                  ? 'No results found.'
                  : `${filteredQuestions.length} result${filteredQuestions.length !== 1 ? 's' : ''} for "${searchQuery}"`}
              </p>
            )}

            <AnimatePresence mode="wait">
              <motion.div
                key={isSearching ? 'search' : activeCategory}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              >
                {filteredQuestions.length === 0 && isSearching ? (
                  <div className={styles.noResults}>
                    <span className={styles.noResultsIcon}>🔍</span>
                    <p>No questions match &quot;{searchQuery}&quot;</p>
                    <button
                      className={styles.noResultsReset}
                      onClick={() => setSearchQuery('')}
                      type="button"
                    >
                      Clear search
                    </button>
                  </div>
                ) : (
                  filteredQuestions.map((item) => (
                    <AccordionItem
                      key={item.id}
                      item={item}
                      isOpen={openItems.has(item.id)}
                      onToggle={() => toggleItem(item.id)}
                    />
                  ))
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* ── Still need help? ────────────────────────────────────── */}
          <motion.div
            className={styles.contactCard}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <h2 className={styles.contactTitle}>
              Still have questions?
            </h2>
            <p className={styles.contactSubtitle}>
              Our friendly support team is here to help you 24/7.
            </p>

            <div className={styles.contactOptions}>
              <Link href="/contact" className={styles.contactOption}>
                <span className={styles.contactOptionIcon}>
                  <FiMessageCircle aria-hidden="true" />
                </span>
                <div>
                  <strong>Live Chat</strong>
                  <span>Available 24/7</span>
                </div>
              </Link>

              <a
                href="tel:+918001234567"
                className={styles.contactOption}
              >
                <span className={styles.contactOptionIcon}>
                  <FiPhone aria-hidden="true" />
                </span>
                <div>
                  <strong>Call Us</strong>
                  <span>+91-800-123-4567</span>
                </div>
              </a>

              <a
                href="mailto:support@babybliss.com"
                className={styles.contactOption}
              >
                <span className={styles.contactOptionIcon}>
                  <FiMail aria-hidden="true" />
                </span>
                <div>
                  <strong>Email</strong>
                  <span>support@babybliss.com</span>
                </div>
              </a>
            </div>
          </motion.div>

        </div>
      </section>
    </div>
  );
}