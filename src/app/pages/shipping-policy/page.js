// src/app/pages/shipping-policy/page.js
import styles from '../privacy-policy/policy.module.css';

export const metadata = {
  title: 'Shipping Policy | BabyBliss',
  description: 'Everything about BabyBliss shipping — delivery timelines, charges, tracking, and more.',
};

const sections = [
  {
    id: 'overview',
    title: 'Shipping Overview',
    content: `BabyBliss delivers to all 28 states and 8 Union Territories of India. We partner with India's most reliable logistics companies to ensure your little one's products arrive safely and on time.

Our logistics partners include Delhivery, Blue Dart, Ekart, and DTDC — selected based on your pin code and order type.`,
  },
  {
    id: 'charges',
    title: 'Shipping Charges',
    content: `Free delivery on all orders above ₹499.

For orders below ₹499: ₹49 flat shipping fee.

Express delivery (1–2 days): ₹99 additional, available in select metro cities.

Same-day delivery: Available in Mumbai, Delhi, Bangalore for orders placed before 12 PM. ₹149 additional charge.

Heavy items (above 10kg): May incur additional shipping charges shown at checkout.`,
  },
  {
    id: 'timelines',
    title: 'Delivery Timelines',
    content: `Standard Delivery:
- Metro cities (Mumbai, Delhi, Bangalore, Hyderabad, Chennai, Pune, Kolkata): 2–4 business days
- Tier 2 cities: 3–5 business days
- Tier 3 cities and towns: 5–7 business days
- Remote/difficult areas: 7–10 business days

Express Delivery (where available):
- Same city: 1 business day
- Nearby metro: 2 business days

Business days exclude Sundays and national holidays. Orders placed on Saturday/Sunday are processed on Monday.`,
  },
  {
    id: 'tracking',
    title: 'Order Tracking',
    content: `Once your order is shipped, you'll receive:

- An SMS with your tracking number and carrier
- An email with a clickable tracking link
- Real-time status updates in My Orders

You can also track your order directly on the carrier's website using the tracking number provided. For issues with tracking, contact our support team with your order ID.`,
  },
  {
    id: 'international',
    title: 'International Shipping',
    content: `BabyBliss currently ships within India only. We're working on expanding to UAE, Singapore, USA, UK, and Canada in 2025.

Indian customers living abroad can use package forwarding services as an interim solution. BabyBliss is not responsible for international customs, duties, or taxes for forwarded packages.`,
  },
  {
    id: 'damaged',
    title: 'Damaged or Lost Shipments',
    content: `In the rare event your order arrives damaged or doesn't arrive:

Damaged on arrival: Take photos immediately, do not use the product. Contact us within 48 hours with photos. We'll arrange a replacement or refund at no additional cost.

Lost in transit: If tracking shows "delivered" but you haven't received the package, contact us within 72 hours. We'll investigate with the carrier and resolve within 5–7 business days.

We recommend checking with neighbors and your apartment security before reporting as lost.`,
  },
  {
    id: 'bulk',
    title: 'Bulk & Institutional Orders',
    content: `For bulk orders (hospitals, schools, corporates, NGOs):

- Special shipping rates and timelines
- Dedicated account manager
- Customized delivery scheduling
- GST invoice provided

Contact bulk@babybliss.in or call +91 22-6789-0124 for bulk order assistance.`,
  },
];

export default function ShippingPolicyPage() {
  return (
    <main id="main-content" className={styles.page}>
      <div className={styles.header}>
        <div className={styles.headerInner}>
          <div className={styles.badge}>🚚 Shipping Policy</div>
          <h1 className={styles.title}>Shipping Policy</h1>
          <p className={styles.subtitle}>
            Everything you need to know about how we deliver your orders safely
            and on time across India.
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
        <article className={styles.article} aria-label="Shipping policy content">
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