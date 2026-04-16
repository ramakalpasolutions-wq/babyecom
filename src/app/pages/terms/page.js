// src/app/pages/terms/page.js
import styles from '../privacy-policy/policy.module.css';

export const metadata = {
  title: 'Terms of Service | BabyBliss',
  description: 'Read BabyBliss Terms of Service — rules and guidelines for using our platform.',
};

const sections = [
  {
    id: 'acceptance',
    title: '1. Acceptance of Terms',
    content: `By accessing or using BabyBliss (babybliss.in), you agree to be bound by these Terms of Service ("Terms"). If you do not agree to these Terms, please do not use our services.

These Terms apply to all visitors, users, and others who access or use BabyBliss. We reserve the right to update these Terms at any time, with notice provided via email and website notification.`,
  },
  {
    id: 'account',
    title: '2. Account Registration',
    content: `To use certain features, you must create an account. You agree to:

- Provide accurate, current, and complete information during registration
- Maintain the security of your password and account
- Notify us immediately of any unauthorized use of your account
- Take responsibility for all activities under your account
- Be at least 18 years old (or have parental consent)

We reserve the right to suspend or terminate accounts that violate these Terms.`,
  },
  {
    id: 'purchases',
    title: '3. Purchases & Payments',
    content: `When you make a purchase on BabyBliss:

- All prices are in Indian Rupees (INR) and include applicable taxes unless stated
- We reserve the right to change prices without notice (existing confirmed orders are unaffected)
- Payment must be completed at checkout; orders are confirmed only upon payment success
- We use Razorpay for secure payment processing — by paying, you agree to Razorpay's terms
- For Cash on Delivery orders, payment is collected at the time of delivery
- We reserve the right to cancel orders for reasons including pricing errors, stock unavailability, or fraud suspicion, with a full refund`,
  },
  {
    id: 'shipping',
    title: '4. Shipping & Delivery',
    content: `By placing an order, you agree to our Shipping Policy. Key points:

- Delivery timelines are estimates and not guarantees
- Risk of loss passes to you upon delivery to the address provided
- We are not liable for delays due to force majeure (weather, strikes, natural disasters)
- Incorrect addresses provided by customers are the customer's responsibility
- Failed delivery attempts (3 attempts) result in return and refund`,
  },
  {
    id: 'returns',
    title: '5. Returns & Refunds',
    content: `Our return policy allows returns within 30 days of delivery for most products. By purchasing, you agree that:

- Products must be in original, unused condition with all tags
- Certain products are non-returnable (opened hygiene items, customized products)
- Refunds are processed within 7 business days of receiving returned items
- We may offer store credit instead of refund in certain circumstances
- Return shipping is free (scheduled pickup) for eligible items`,
  },
  {
    id: 'prohibited',
    title: '6. Prohibited Activities',
    content: `You agree not to:

- Use BabyBliss for any unlawful purpose or in violation of any regulations
- Post false, inaccurate, misleading, or defamatory content (reviews, comments)
- Collect user information without consent (scraping, harvesting)
- Interfere with or disrupt the platform's integrity or performance
- Attempt to gain unauthorized access to any systems or accounts
- Use automated tools (bots, scrapers) to access the platform without permission
- Submit fraudulent orders or engage in payment fraud
- Violate any intellectual property rights`,
  },
  {
    id: 'ip',
    title: '7. Intellectual Property',
    content: `All content on BabyBliss — including logos, images, text, design, code, and brand names — is the property of BabyBliss Pvt. Ltd. or its licensors and is protected by intellectual property laws.

You may not reproduce, distribute, modify, or create derivative works without explicit written permission. Product images and descriptions may only be used for personal, non-commercial reference purposes.`,
  },
  {
    id: 'liability',
    title: '8. Limitation of Liability',
    content: `To the maximum extent permitted by law, BabyBliss shall not be liable for:

- Indirect, incidental, special, consequential, or punitive damages
- Loss of profits, data, or goodwill
- Damages arising from your use of third-party links or services
- Product defects that are the manufacturer's responsibility

Our total liability for any claim shall not exceed the amount you paid for the relevant order. Some jurisdictions do not allow limitation of liability for certain claims — in such cases, our liability is limited to the maximum extent permitted.`,
  },
  {
    id: 'governing',
    title: '9. Governing Law & Disputes',
    content: `These Terms are governed by the laws of India. Any disputes arising from these Terms or your use of BabyBliss shall be:

- First attempted to be resolved through good-faith negotiation
- Referred to mediation if negotiation fails (within 30 days)
- Subject to the exclusive jurisdiction of courts in Mumbai, Maharashtra

You waive any right to participate in class action lawsuits against BabyBliss.`,
  },
  {
    id: 'contact-terms',
    title: '10. Contact Us',
    content: `For questions about these Terms:

Email: legal@babybliss.in
Address: BabyBliss Pvt. Ltd., 4th Floor, Infinity Tower, BKC, Mumbai – 400051
Phone: +91 22-6789-0123`,
  },
];

export default function TermsPage() {
  return (
    <main id="main-content" className={styles.page}>
      <div className={styles.header}>
        <div className={styles.headerInner}>
          <div className={styles.badge}>📋 Terms of Service</div>
          <h1 className={styles.title}>Terms of Service</h1>
          <p className={styles.subtitle}>
            Please read these terms carefully before using BabyBliss. By
            using our platform, you agree to be bound by these terms.
          </p>
          <p className={styles.updated}>Last updated: January 15, 2025</p>
        </div>
      </div>
      <div className={styles.content}>
        <aside className={styles.toc} aria-label="Table of contents">
          <h2 className={styles.tocTitle}>Contents</h2>
          <nav>
            <ol className={styles.tocList}>
              {sections.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className={styles.tocLink}>
                    {s.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </aside>
        <article className={styles.article} aria-label="Terms of service content">
          <div className={styles.intro}>
            <p>
              These Terms of Service govern your use of BabyBliss and form a
              legally binding agreement between you and BabyBliss Pvt. Ltd.
            </p>
          </div>
          {sections.map((section) => (
            <section
              key={section.id}
              id={section.id}
              className={styles.section}
              aria-labelledby={`heading-${section.id}`}
            >
              <h2 id={`heading-${section.id}`} className={styles.sectionTitle}>
                {section.title}
              </h2>
              <div className={styles.sectionContent}>
                {section.content.split('\n\n').map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
            </section>
          ))}
        </article>
      </div>
    </main>
  );
}