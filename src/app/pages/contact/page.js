// src/app/pages/contact/page.js
// Animated contact page with form, map, and office details

'use client';

import { useState, useRef } from 'react';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import styles from './contact.module.css';

const RevealOnScroll = dynamic(
  () => import('@/components/effects/RevealOnScroll/RevealOnScroll'),
  { ssr: false }
);
const MagneticButton = dynamic(
  () => import('@/components/effects/MagneticButton/MagneticButton'),
  { ssr: false }
);

// ─── Contact Data ───────────────────────────────────────────────────────────
const contactMethods = [
  {
    icon: '📞',
    title: 'Phone Support',
    detail: '+91 1800-BLISS-1 (Toll Free)',
    sub: 'Mon–Sat, 9 AM – 8 PM',
    color: '#FF6B9D',
    href: 'tel:+911800254771',
  },
  {
    icon: '💬',
    title: 'Live Chat',
    detail: 'Chat with us instantly',
    sub: 'Average response: 2 min',
    color: '#6C5CE7',
    href: '#chat',
  },
  {
    icon: '📧',
    title: 'Email Support',
    detail: 'hello@babybliss.in',
    sub: 'Reply within 24 hours',
    color: '#00D2A0',
    href: 'mailto:hello@babybliss.in',
  },
  {
    icon: '📍',
    title: 'Head Office',
    detail: 'BabyBliss HQ, Bandra',
    sub: 'Mumbai, Maharashtra 400050',
    color: '#FECA57',
    href: 'https://maps.google.com',
  },
];

const faqs = [
  {
    q: 'How long does delivery take?',
    a: 'Standard delivery: 3–5 business days. Express delivery: 1–2 business days (available in select cities).',
  },
  {
    q: 'What is your return policy?',
    a: 'We offer a 30-day easy return policy. Products must be unused and in original packaging.',
  },
  {
    q: 'Are your products safe for newborns?',
    a: 'Yes! All products are safety-tested and carry the required certifications (BIS, ISO, CE).',
  },
  {
    q: 'Do you have physical stores?',
    a: 'We currently operate exclusively online, allowing us to offer better prices and a wider selection.',
  },
];

// ─── Sub-Components ─────────────────────────────────────────────────────────
function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    orderNumber: '',
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | submitting | success | error
  const formRef = useRef(null);

  const subjects = [
    'Order Issue',
    'Product Question',
    'Return / Exchange',
    'Shipping Issue',
    'Billing / Payment',
    'Bulk Order',
    'Partnership',
    'Other',
  ];

  function validate() {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/))
      newErrors.email = 'Valid email is required';
    if (!formData.subject) newErrors.subject = 'Please select a subject';
    if (formData.message.trim().length < 20)
      newErrors.message = 'Message must be at least 20 characters';
    return newErrors;
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      // Focus first error field
      const firstError = Object.keys(validationErrors)[0];
      formRef.current?.elements[firstError]?.focus();
      return;
    }

    setStatus('submitting');
    try {
      // Simulate API call
      await new Promise((res) => setTimeout(res, 1500));
      setStatus('success');
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
        orderNumber: '',
      });
    } catch {
      setStatus('error');
    }
  }

  if (status === 'success') {
    return (
      <div className={styles.successState} role="alert" aria-live="polite">
        <div className={styles.successEmoji} aria-hidden="true">🎉</div>
        <h3 className={styles.successTitle}>Message Sent!</h3>
        <p className={styles.successText}>
          Thank you for reaching out! Our support team will get back to you
          within 24 hours. Check your email for a confirmation.
        </p>
        <button
          className={styles.successBtn}
          onClick={() => setStatus('idle')}
          type="button"
        >
          Send Another Message
        </button>
      </div>
    );
  }

  return (
    <form
      ref={formRef}
      className={styles.form}
      onSubmit={handleSubmit}
      noValidate
      aria-label="Contact form"
    >
      <div className={styles.formRow}>
        {/* Name */}
        <div className={styles.formGroup}>
          <label htmlFor="contact-name" className={styles.label}>
            Full Name <span aria-hidden="true">*</span>
          </label>
          <input
            id="contact-name"
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Priya Sharma"
            className={`${styles.input} ${errors.name ? styles.inputError : ''}`}
            aria-required="true"
            aria-describedby={errors.name ? 'name-error' : undefined}
            aria-invalid={!!errors.name}
            autoComplete="name"
          />
          {errors.name && (
            <span id="name-error" className={styles.errorMsg} role="alert">
              {errors.name}
            </span>
          )}
        </div>

        {/* Email */}
        <div className={styles.formGroup}>
          <label htmlFor="contact-email" className={styles.label}>
            Email Address <span aria-hidden="true">*</span>
          </label>
          <input
            id="contact-email"
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="priya@example.com"
            className={`${styles.input} ${errors.email ? styles.inputError : ''}`}
            aria-required="true"
            aria-describedby={errors.email ? 'email-error' : undefined}
            aria-invalid={!!errors.email}
            autoComplete="email"
          />
          {errors.email && (
            <span id="email-error" className={styles.errorMsg} role="alert">
              {errors.email}
            </span>
          )}
        </div>
      </div>

      <div className={styles.formRow}>
        {/* Phone */}
        <div className={styles.formGroup}>
          <label htmlFor="contact-phone" className={styles.label}>
            Phone Number
          </label>
          <input
            id="contact-phone"
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="+91 98765 43210"
            className={styles.input}
            autoComplete="tel"
          />
        </div>

        {/* Subject */}
        <div className={styles.formGroup}>
          <label htmlFor="contact-subject" className={styles.label}>
            Subject <span aria-hidden="true">*</span>
          </label>
          <select
            id="contact-subject"
            name="subject"
            value={formData.subject}
            onChange={handleChange}
            className={`${styles.input} ${styles.select} ${
              errors.subject ? styles.inputError : ''
            }`}
            aria-required="true"
            aria-describedby={errors.subject ? 'subject-error' : undefined}
            aria-invalid={!!errors.subject}
          >
            <option value="">Select a subject...</option>
            {subjects.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
          {errors.subject && (
            <span id="subject-error" className={styles.errorMsg} role="alert">
              {errors.subject}
            </span>
          )}
        </div>
      </div>

      {/* Order Number (optional) */}
      <div className={styles.formGroup}>
        <label htmlFor="contact-order" className={styles.label}>
          Order Number <span className={styles.optional}>(optional)</span>
        </label>
        <input
          id="contact-order"
          type="text"
          name="orderNumber"
          value={formData.orderNumber}
          onChange={handleChange}
          placeholder="BB-ABC123 (if your query is order-related)"
          className={styles.input}
        />
      </div>

      {/* Message */}
      <div className={styles.formGroup}>
        <label htmlFor="contact-message" className={styles.label}>
          Your Message <span aria-hidden="true">*</span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          value={formData.message}
          onChange={handleChange}
          placeholder="Tell us how we can help you..."
          rows={5}
          className={`${styles.input} ${styles.textarea} ${
            errors.message ? styles.inputError : ''
          }`}
          aria-required="true"
          aria-describedby={errors.message ? 'message-error' : undefined}
          aria-invalid={!!errors.message}
        />
        <div className={styles.charCount} aria-live="polite">
          {formData.message.length} / 1000 characters
        </div>
        {errors.message && (
          <span id="message-error" className={styles.errorMsg} role="alert">
            {errors.message}
          </span>
        )}
      </div>

      {status === 'error' && (
        <div className={styles.formError} role="alert">
          Something went wrong. Please try again or email us directly.
        </div>
      )}

      <MagneticButton>
        <button
          type="submit"
          className={styles.submitBtn}
          disabled={status === 'submitting'}
          aria-label={status === 'submitting' ? 'Sending message...' : 'Send message'}
        >
          {status === 'submitting' ? (
            <>
              <span className={styles.spinner} aria-hidden="true" />
              Sending...
            </>
          ) : (
            <>
              Send Message
              <span aria-hidden="true">→</span>
            </>
          )}
        </button>
      </MagneticButton>
    </form>
  );
}

// ─── Main Page ──────────────────────────────────────────────────────────────
export default function ContactPage() {
  return (
    <main id="main-content">
      {/* ── Hero ─────────────────────────────────── */}
      <section className={styles.hero} aria-label="Contact page header">
        <div className={styles.heroBg} aria-hidden="true">
          <div className={styles.heroBlob1} />
          <div className={styles.heroBlob2} />
        </div>
        <div className={styles.heroContent}>
          <div className={styles.heroBadge}>
            <span>💬</span> We&apos;d love to hear from you
          </div>
          <h1 className={styles.heroTitle}>
            Get in <span className={styles.gradientText}>Touch</span>
          </h1>
          <p className={styles.heroSubtitle}>
            Have a question, concern, or just want to say hi? Our support team
            is here for you — always.
          </p>
        </div>
      </section>

      {/* ── Contact Methods ───────────────────────── */}
      <section className={styles.methods} aria-label="Contact methods">
        <div className={styles.methodsGrid} role="list">
          {contactMethods.map((method, index) => (
            <RevealOnScroll key={method.title} variant="fadeUp" delay={index * 80}>
              <a
                href={method.href}
                className={styles.methodCard}
                role="listitem"
                aria-label={`${method.title}: ${method.detail}`}
                target={method.href.startsWith('http') ? '_blank' : undefined}
                rel={method.href.startsWith('http') ? 'noopener noreferrer' : undefined}
              >
                <div
                  className={styles.methodIcon}
                  style={{ background: `${method.color}15`, color: method.color }}
                  aria-hidden="true"
                >
                  {method.icon}
                </div>
                <h3 className={styles.methodTitle}>{method.title}</h3>
                <p className={styles.methodDetail}>{method.detail}</p>
                <p className={styles.methodSub}>{method.sub}</p>
                <div
                  className={styles.methodAccent}
                  style={{ background: method.color }}
                  aria-hidden="true"
                />
              </a>
            </RevealOnScroll>
          ))}
        </div>
      </section>

      {/* ── Form + FAQ ───────────────────────────── */}
      <section className={styles.formSection} aria-label="Contact form and FAQ">
        <div className={styles.formContainer}>
          {/* Left: Form */}
          <RevealOnScroll variant="fadeLeft" className={styles.formLeft}>
            <div className={styles.formCard}>
              <h2 className={styles.formTitle}>
                Send Us a <span className={styles.gradientText}>Message</span>
              </h2>
              <p className={styles.formSubtitle}>
                Fill out the form and we&apos;ll get back to you within 24 hours.
              </p>
              <ContactForm />
            </div>
          </RevealOnScroll>

          {/* Right: FAQ */}
          <RevealOnScroll variant="fadeRight" className={styles.formRight}>
            <h2 className={styles.faqTitle}>
              Quick <span className={styles.gradientText}>Answers</span>
            </h2>
            <div className={styles.faqList} role="list">
              {faqs.map((faq, index) => (
                <details
                  key={index}
                  className={styles.faqItem}
                  role="listitem"
                >
                  <summary className={styles.faqQ} aria-expanded="false">
                    {faq.q}
                    <span className={styles.faqArrow} aria-hidden="true">›</span>
                  </summary>
                  <p className={styles.faqA}>{faq.a}</p>
                </details>
              ))}
            </div>

            {/* Office hours card */}
            <div className={styles.hoursCard} aria-label="Support hours">
              <h3 className={styles.hoursTitle}>Support Hours</h3>
              <div className={styles.hoursList} role="list">
                {[
                  { days: 'Monday – Friday', hours: '9:00 AM – 8:00 PM' },
                  { days: 'Saturday', hours: '10:00 AM – 6:00 PM' },
                  { days: 'Sunday', hours: 'Email only (24h response)' },
                ].map((row) => (
                  <div key={row.days} className={styles.hoursRow} role="listitem">
                    <span className={styles.hoursDays}>{row.days}</span>
                    <span className={styles.hoursTime}>{row.hours}</span>
                  </div>
                ))}
              </div>
              <p className={styles.hoursNote}>
                🏖️ Closed on national holidays
              </p>
            </div>
          </RevealOnScroll>
        </div>
      </section>
    </main>
  );
}