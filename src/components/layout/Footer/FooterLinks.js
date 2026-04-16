/**
 * FooterLinks Component
 * Multi-column link groups for footer navigation
 */

import Link from 'next/link';
import { FOOTER_NAVIGATION } from '@/lib/constants';

function LinkColumn({ title, links }) {
  return (
    <div>
      <h3 className="text-sm font-bold text-white mb-4 uppercase tracking-wider">
        {title}
      </h3>
      <ul className="space-y-2.5">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="text-gray-400 hover:text-[#FF6B9D] text-sm transition-colors duration-200 hover:translate-x-1 inline-block"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function FooterLinks() {
  const columns = Object.values(FOOTER_NAVIGATION);

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
      {columns.map((col) => (
        <LinkColumn key={col.title} title={col.title} links={col.links} />
      ))}
    </div>
  );
}