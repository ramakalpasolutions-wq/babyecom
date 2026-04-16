/**
 * User Dashboard Layout
 * Protected layout with sidebar navigation for user account pages
 */

import AccountSidebar from '@/components/layout/Sidebar/AccountSidebar';

export const metadata = {
  title: 'My Account | BabyBliss',
  description: 'Manage your BabyBliss account, orders, wishlist, and more.',
};

export default function UserLayout({ children }) {
  return (
    <main className="min-h-screen bg-[#FFF8FA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1
            className="text-3xl font-bold text-[#2D3436]"
            style={{ fontFamily: "'Fredoka', sans-serif" }}
          >
            My Account
          </h1>
          <p className="text-[#636E72] mt-1">
            Manage your profile, orders, and preferences
          </p>
        </div>

        {/* Layout Grid */}
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <aside className="lg:w-72 flex-shrink-0">
            <AccountSidebar />
          </aside>

          {/* Main Content */}
          <div className="flex-1 min-w-0">
            {children}
          </div>
        </div>
      </div>
    </main>
  );
}