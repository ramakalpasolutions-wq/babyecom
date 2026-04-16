// src/app/pages/privacy-policy/page.js
// Privacy Policy page

import styles from './policy.module.css';

export const metadata = {
  title: 'Privacy Policy | BabyBliss',
  description: 'Learn how BabyBliss collects, uses, and protects your personal information.',
};

const lastUpdated = 'January 15, 2025';

const sections = [
  {
    id: 'information-collected',
    title: '1. Information We Collect',
    content: `We collect information to provide better services to our users. We collect information in the following ways:

**Information you give us:**
- Account registration details (name, email, password, phone number)
- Delivery addresses and billing information
- Payment information (processed securely; we don't store card details)
- Order history and preferences
- Reviews, ratings, and communications with our support team
- Information you provide when contacting us

**Information we get from your use of our services:**
- Device information (browser type, operating system, device ID)
- Log data (IP address, pages viewed, time spent, referring URLs)
- Cookies and similar tracking technologies
- Location data (with your permission, for delivery estimates)
- Product browsing and search history for recommendations`,
  },
  {
    id: 'how-we-use',
    title: '2. How We Use Your Information',
    content: `We use the information we collect to:

- **Process orders:** Fulfil purchases, send confirmation emails, and coordinate deliveries
- **Provide customer support:** Respond to queries, resolve issues, and process returns
- **Personalize experience:** Show relevant products, recommendations, and offers
- **Communicate with you:** Send order updates, promotional offers (if opted in), and important account notifications
- **Improve our services:** Analyze usage patterns to enhance the platform
- **Safety & security:** Detect fraud, verify accounts, and protect our community
- **Legal compliance:** Meet regulatory obligations and enforce our terms

We never sell your personal data to third parties for their marketing purposes.`,
  },
  {
    id: 'data-sharing',
    title: '3. Information We Share',
    content: `We do not share your personal information with companies, organizations, or individuals outside BabyBliss except in the following cases:

**With your consent:** We share information when you give us explicit permission.

**Service providers:** We work with trusted partners who help us operate (payment processors like Razorpay, logistics partners like Delhivery/Blue Dart, cloud services like AWS/Cloudinary). These partners are bound by confidentiality agreements.

**Legal requirements:** We may share information if required by law, subpoena, or court order, or if we believe disclosure is necessary to prevent harm.

**Business transfers:** If BabyBliss is involved in a merger, acquisition, or asset sale, your information may be transferred. We'll notify you before your information becomes subject to a different privacy policy.`,
  },
  {
    id: 'cookies',
    title: '4. Cookies & Tracking',
    content: `We use cookies and similar technologies to improve your experience:

**Essential cookies:** Required for the site to function (cart persistence, login sessions). Cannot be disabled.

**Analytics cookies:** Help us understand how users interact with BabyBliss (Google Analytics, Mixpanel). You can opt out.

**Marketing cookies:** Used to show relevant ads on other platforms (Meta Pixel, Google Ads). You can opt out in your account preferences.

**Preference cookies:** Remember your settings (language, currency, wishlist).

You can manage cookie preferences in your browser settings or our Cookie Preferences panel. Note that disabling some cookies may affect site functionality.`,
  },
  {
    id: 'data-security',
    title: '5. Data Security',
    content: `We take security seriously:

- All data is transmitted using 256-bit SSL/TLS encryption
- Payment processing is PCI-DSS Level 1 compliant (via Razorpay)
- We never store complete card numbers or CVVs
- Passwords are hashed using bcrypt (we cannot see your password)
- Regular security audits and penetration testing
- Employee access to personal data is strictly limited and logged
- We have an incident response plan and will notify you within 72 hours of any data breach affecting your information`,
  },
  {
    id: 'your-rights',
    title: '6. Your Rights',
    content: `Under applicable Indian data protection laws and global best practices, you have the right to:

- **Access:** Request a copy of your personal data we hold
- **Correction:** Update inaccurate or incomplete information (via account settings or support)
- **Deletion:** Request deletion of your account and associated data (subject to legal retention requirements)
- **Portability:** Receive your data in a structured, machine-readable format
- **Opt-out:** Unsubscribe from marketing emails at any time (link in every email)
- **Withdraw consent:** Where processing is based on consent, you can withdraw it

To exercise any of these rights, email privacy@babybliss.in or use the privacy controls in your account dashboard. We'll respond within 30 days.`,
  },
  {
    id: 'children',
    title: '7. Children\'s Privacy',
    content: `BabyBliss is a platform for adults to shop for children. We do not knowingly collect personal information directly from children under 13 years of age.

If you're a parent or guardian and believe your child has provided us with personal information, please contact us at privacy@babybliss.in and we will delete such information promptly.

Our platform is designed for parents and caregivers aged 18 and above. By using BabyBliss, you confirm that you are at least 18 years old.`,
  },
  {
    id: 'data-retention',
    title: '8. Data Retention',
    content: `We retain your information for as long as necessary to provide our services and comply with legal obligations:

- **Account data:** Retained while your account is active + 7 years after closure (for tax/legal compliance)
- **Order data:** 10 years (required by Indian tax law)
- **Payment records:** 7 years
- **Support communications:** 3 years
- **Analytics data:** 26 months
- **Marketing consent records:** Until withdrawn + 3 years

You can request early deletion of non-legally-required data by contacting privacy@babybliss.in.`,
  },
  {
    id: 'updates',
    title: '9. Policy Updates',
    content: `We may update this Privacy Policy from time to time to reflect changes in our practices, technology, or legal requirements.

For significant changes, we will:
- Send an email notification to all registered users
- Display a prominent notice on the website
- Require acknowledgment for material changes

Continued use of BabyBliss after the effective date of changes constitutes acceptance of the updated policy. We recommend reviewing this page periodically.`,
  },
  {
    id: 'contact',
    title: '10. Contact & Grievance Officer',
    content: `For privacy-related queries, concerns, or complaints:

**Privacy Team:** privacy@babybliss.in

**Grievance Officer (as required by IT Act, 2000):**
Name: Arjun Mehta
Email: grievance@babybliss.in
Phone: +91 22-6789-0123
Address: BabyBliss Pvt. Ltd., 4th Floor, Infinity Tower, Bandra Kurla Complex, Mumbai – 400051

We aim to respond to all privacy queries within 30 days. For urgent security concerns, mark your email as "URGENT."`,
  },
];

export default function PrivacyPolicyPage() {
  return (
    <main id="main-content" className={styles.page}>
      {/* Header */}
      <div className={styles.header}>
        <div className={styles.headerInner}>
          <div className={styles.badge}>🔒 Privacy Policy</div>
          <h1 className={styles.title}>Your Privacy Matters</h1>
          <p className={styles.subtitle}>
            We are committed to protecting your personal information and being
            transparent about what we collect and why.
          </p>
          <p className={styles.updated}>Last updated: {lastUpdated}</p>
        </div>
      </div>

      {/* Content */}
      <div className={styles.content}>
        {/* Table of Contents */}
        <aside className={styles.toc} aria-label="Table of contents">
          <h2 className={styles.tocTitle}>Contents</h2>
          <nav>
            <ol className={styles.tocList}>
              {sections.map((section) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    className={styles.tocLink}
                    aria-label={`Jump to ${section.title}`}
                  >
                    {section.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </aside>

        {/* Sections */}
        <article className={styles.article} aria-label="Privacy policy content">
          <div className={styles.intro}>
            <p>
              This Privacy Policy explains how BabyBliss Pvt. Ltd. ("BabyBliss",
              "we", "us", or "our") collects, uses, shares, and protects your
              personal information when you use our website, mobile app, or
              services. By using BabyBliss, you agree to the practices described
              in this policy.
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
                {section.content.split('\n\n').map((para, i) => {
                  if (para.startsWith('**') && para.includes(':**')) {
                    const lines = para.split('\n');
                    return (
                      <div key={i} className={styles.contentBlock}>
                        {lines.map((line, j) => {
                          if (line.startsWith('**') && line.includes(':**')) {
                            const [boldPart, ...rest] = line.split(':**');
                            return (
                              <p key={j}>
                                <strong>{boldPart.replace(/\*\*/g, '')}</strong>
                                {rest.join(':**')}
                              </p>
                            );
                          }
                          if (line.startsWith('- ')) {
                            return (
                              <p key={j} className={styles.bulletItem}>
                                <span aria-hidden="true">•</span> {line.slice(2)}
                              </p>
                            );
                          }
                          return line ? <p key={j}>{line}</p> : null;
                        })}
                      </div>
                    );
                  }
                  return <p key={i}>{para}</p>;
                })}
              </div>
            </section>
          ))}
        </article>
      </div>
    </main>
  );
}