'use client';

/**
 * Orders Page - User order history
 * Features: order list, status badges, animated entrance, filter tabs
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import Badge from '@/components/ui/Badge/Badge';
import Button from '@/components/ui/Button/Button';

// Mock orders data
const mockOrders = [
  {
    id: 'ORD-2024-001',
    date: '2024-01-15',
    status: 'delivered',
    total: 2499,
    items: [
      { name: 'Organic Cotton Onesie Set', image: '/images/products/onesie.jpg', qty: 2, price: 799 },
      { name: 'Baby Soft Blanket', image: '/images/products/blanket.jpg', qty: 1, price: 599 },
    ],
    trackingId: 'TRK123456789',
  },
  {
    id: 'ORD-2024-002',
    date: '2024-01-20',
    status: 'shipped',
    total: 1899,
    items: [
      { name: 'Musical Activity Walker', image: '/images/products/walker.jpg', qty: 1, price: 1899 },
    ],
    trackingId: 'TRK987654321',
  },
  {
    id: 'ORD-2024-003',
    date: '2024-01-25',
    status: 'processing',
    total: 3299,
    items: [
      { name: 'Wooden Block Set', image: '/images/products/blocks.jpg', qty: 1, price: 999 },
      { name: 'Stroller - Pink Edition', image: '/images/products/stroller.jpg', qty: 1, price: 2300 },
    ],
    trackingId: null,
  },
  {
    id: 'ORD-2024-004',
    date: '2024-02-01',
    status: 'cancelled',
    total: 499,
    items: [
      { name: 'Baby Socks Pack of 6', image: '/images/products/socks.jpg', qty: 1, price: 499 },
    ],
    trackingId: null,
  },
];

const tabs = [
  { label: 'All Orders', value: 'all' },
  { label: 'Processing', value: 'processing' },
  { label: 'Shipped', value: 'shipped' },
  { label: 'Delivered', value: 'delivered' },
  { label: 'Cancelled', value: 'cancelled' },
];

const statusConfig = {
  processing: { label: 'Processing', variant: 'warning' },
  shipped: { label: 'Shipped', variant: 'info' },
  delivered: { label: 'Delivered', variant: 'success' },
  cancelled: { label: 'Cancelled', variant: 'error' },
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } }
};

export default function OrdersPage() {
  const [activeTab, setActiveTab] = useState('all');

  const filteredOrders = activeTab === 'all'
    ? mockOrders
    : mockOrders.filter(o => o.status === activeTab);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <h2
          className="text-2xl font-bold text-[#2D3436]"
          style={{ fontFamily: "'Fredoka', sans-serif" }}
        >
          My Orders
        </h2>
        <p className="text-sm text-[#636E72]">
          {mockOrders.length} order{mockOrders.length !== 1 ? 's' : ''} total
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
        {tabs.map((tab) => (
          <button
            key={tab.value}
            onClick={() => setActiveTab(tab.value)}
            className={`relative px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-200 ${
              activeTab === tab.value
                ? 'text-white'
                : 'text-[#636E72] bg-white border border-[#E8E8E8] hover:border-[#FF6B9D] hover:text-[#FF6B9D]'
            }`}
          >
            {activeTab === tab.value && (
              <motion.div
                layoutId="activeOrderTab"
                className="absolute inset-0 rounded-full"
                style={{ background: 'linear-gradient(135deg, #FF6B9D 0%, #6C5CE7 100%)' }}
                transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              />
            )}
            <span className="relative z-10">{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Orders List */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          exit="hidden"
          className="space-y-4"
        >
          {filteredOrders.length === 0 ? (
            <motion.div
              variants={itemVariants}
              className="bg-white rounded-2xl shadow-sm border border-[#F0F0F0] p-12 text-center"
            >
              <div className="text-5xl mb-4">📦</div>
              <h3
                className="text-lg font-semibold text-[#2D3436] mb-2"
                style={{ fontFamily: "'Fredoka', sans-serif" }}
              >
                No orders found
              </h3>
              <p className="text-sm text-[#636E72] mb-6">
                {activeTab === 'all'
                  ? "You haven't placed any orders yet."
                  : `No ${activeTab} orders found.`
                }
              </p>
              <Link href="/products">
                <Button variant="primary" size="sm">Start Shopping</Button>
              </Link>
            </motion.div>
          ) : (
            filteredOrders.map((order) => (
              <motion.div
                key={order.id}
                variants={itemVariants}
                className="bg-white rounded-2xl shadow-sm border border-[#F0F0F0] overflow-hidden hover:shadow-md transition-shadow duration-300"
              >
                {/* Order Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-5 border-b border-[#F0F0F0] bg-[#FAFAFA]">
                  <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
                    <div>
                      <span className="text-[#B2BEC3]">Order ID: </span>
                      <span className="font-semibold text-[#2D3436]">{order.id}</span>
                    </div>
                    <div>
                      <span className="text-[#B2BEC3]">Date: </span>
                      <span className="text-[#636E72]">
                        {new Date(order.date).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'short',
                          day: 'numeric'
                        })}
                      </span>
                    </div>
                    {order.trackingId && (
                      <div>
                        <span className="text-[#B2BEC3]">Tracking: </span>
                        <span className="text-[#54A0FF] font-medium">{order.trackingId}</span>
                      </div>
                    )}
                  </div>
                  <Badge variant={statusConfig[order.status].variant}>
                    {statusConfig[order.status].label}
                  </Badge>
                </div>

                {/* Order Items */}
                <div className="p-5">
                  <div className="space-y-4">
                    {order.items.map((item, idx) => (
                      <div key={idx} className="flex items-center gap-4">
                        <div className="w-16 h-16 rounded-xl bg-[#F8F9FA] overflow-hidden flex-shrink-0 relative">
                          <div className="absolute inset-0 flex items-center justify-center text-2xl">
                            🧸
                          </div>
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-[#2D3436] truncate">
                            {item.name}
                          </p>
                          <p className="text-xs text-[#B2BEC3]">
                            Qty: {item.qty}
                          </p>
                        </div>
                        <p className="text-sm font-semibold text-[#2D3436]">
                          ₹{item.price.toLocaleString()}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Order Footer */}
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 p-5 border-t border-[#F0F0F0] bg-[#FAFAFA]">
                  <p className="text-sm">
                    <span className="text-[#B2BEC3]">Total: </span>
                    <span
                      className="text-lg font-bold text-[#2D3436]"
                      style={{ fontFamily: "'Fredoka', sans-serif" }}
                    >
                      ₹{order.total.toLocaleString()}
                    </span>
                  </p>
                  <div className="flex gap-2">
                    <Link href={`/orders/${order.id}`}>
                      <Button variant="outline" size="xs">
                        View Details
                      </Button>
                    </Link>
                    {order.status === 'delivered' && (
                      <Button variant="ghost" size="xs">
                        Reorder
                      </Button>
                    )}
                  </div>
                </div>
              </motion.div>
            ))
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}