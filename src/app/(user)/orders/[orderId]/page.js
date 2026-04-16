'use client';

/**
 * Order Detail Page - Individual order tracking and details
 * Features: order timeline, animated progress, item list
 */

import { useParams } from 'next/navigation';
import { motion } from 'framer-motion';
import Link from 'next/link';
import Button from '@/components/ui/Button/Button';
import Badge from '@/components/ui/Badge/Badge';

// Mock order detail
const getOrderDetail = (orderId) => ({
  id: orderId,
  date: '2024-01-20',
  status: 'shipped',
  total: 1899,
  subtotal: 1699,
  shipping: 100,
  discount: 0,
  tax: 100,
  paymentMethod: 'Credit Card ending in 4242',
  trackingId: 'TRK987654321',
  estimatedDelivery: '2024-01-28',
  shippingAddress: {
    name: 'John Doe',
    street: '123 Baby Lane',
    city: 'Mumbai',
    state: 'Maharashtra',
    zip: '400001',
    phone: '+91 98765 43210',
  },
  items: [
    {
      name: 'Musical Activity Walker',
      image: '/images/products/walker.jpg',
      qty: 1,
      price: 1899,
      size: 'Standard',
      color: 'Blue',
    },
  ],
  timeline: [
    { status: 'ordered', label: 'Order Placed', date: '2024-01-20 10:30 AM', completed: true },
    { status: 'confirmed', label: 'Order Confirmed', date: '2024-01-20 11:00 AM', completed: true },
    { status: 'shipped', label: 'Shipped', date: '2024-01-22 09:00 AM', completed: true },
    { status: 'out_for_delivery', label: 'Out for Delivery', date: null, completed: false },
    { status: 'delivered', label: 'Delivered', date: null, completed: false },
  ],
});

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } }
};

export default function OrderDetailPage() {
  const params = useParams();
  const order = getOrderDetail(params.orderId);

  const statusConfig = {
    processing: { label: 'Processing', variant: 'warning' },
    shipped: { label: 'Shipped', variant: 'info' },
    delivered: { label: 'Delivered', variant: 'success' },
    cancelled: { label: 'Cancelled', variant: 'error' },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6"
    >
      {/* Back Button & Header */}
      <motion.div variants={itemVariants}>
        <Link
          href="/orders"
          className="inline-flex items-center gap-2 text-sm text-[#636E72] hover:text-[#FF6B9D] transition-colors mb-4"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="19" y1="12" x2="5" y2="12" />
            <polyline points="12 19 5 12 12 5" />
          </svg>
          Back to Orders
        </Link>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2
              className="text-2xl font-bold text-[#2D3436]"
              style={{ fontFamily: "'Fredoka', sans-serif" }}
            >
              Order {order.id}
            </h2>
            <p className="text-sm text-[#636E72]">
              Placed on {new Date(order.date).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
              })}
            </p>
          </div>
          <Badge variant={statusConfig[order.status]?.variant || 'info'} size="lg">
            {statusConfig[order.status]?.label || order.status}
          </Badge>
        </div>
      </motion.div>

      {/* Order Timeline */}
      <motion.div
        variants={itemVariants}
        className="bg-white rounded-2xl shadow-sm border border-[#F0F0F0] p-6"
      >
        <h3
          className="text-lg font-semibold text-[#2D3436] mb-6"
          style={{ fontFamily: "'Fredoka', sans-serif" }}
        >
          Order Tracking
        </h3>

        <div className="relative">
          {order.timeline.map((step, idx) => (
            <div key={step.status} className="flex gap-4 pb-8 last:pb-0">
              {/* Timeline Dot & Line */}
              <div className="relative flex flex-col items-center">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: idx * 0.15, type: 'spring', damping: 15 }}
                  className={`w-10 h-10 rounded-full flex items-center justify-center z-10 ${
                    step.completed
                      ? 'bg-gradient-to-br from-[#00D2A0] to-[#00B388]'
                      : 'bg-[#E8E8E8]'
                  }`}
                >
                  {step.completed ? (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  ) : (
                    <div className="w-3 h-3 rounded-full bg-[#B2BEC3]" />
                  )}
                </motion.div>
                {idx < order.timeline.length - 1 && (
                  <div className={`w-0.5 flex-1 min-h-[40px] ${
                    step.completed ? 'bg-[#00D2A0]' : 'bg-[#E8E8E8]'
                  }`} />
                )}
              </div>

              {/* Timeline Content */}
              <div className="pt-2 pb-2">
                <p className={`font-medium text-sm ${
                  step.completed ? 'text-[#2D3436]' : 'text-[#B2BEC3]'
                }`}>
                  {step.label}
                </p>
                {step.date ? (
                  <p className="text-xs text-[#B2BEC3] mt-0.5">{step.date}</p>
                ) : (
                  <p className="text-xs text-[#D0D0D0] mt-0.5 italic">Pending</p>
                )}
              </div>
            </div>
          ))}
        </div>

        {order.estimatedDelivery && (
          <div className="mt-4 pt-4 border-t border-[#F0F0F0] flex items-center gap-2 text-sm">
            <span className="text-[#B2BEC3]">Estimated Delivery:</span>
            <span className="font-semibold text-[#2D3436]">
              {new Date(order.estimatedDelivery).toLocaleDateString('en-US', {
                weekday: 'long',
                month: 'long',
                day: 'numeric'
              })}
            </span>
          </div>
        )}
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Order Items */}
        <motion.div
          variants={itemVariants}
          className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-[#F0F0F0] p-6"
        >
          <h3
            className="text-lg font-semibold text-[#2D3436] mb-4"
            style={{ fontFamily: "'Fredoka', sans-serif" }}
          >
            Items ({order.items.length})
          </h3>

          <div className="space-y-4">
            {order.items.map((item, idx) => (
              <div key={idx} className="flex items-center gap-4 p-4 rounded-xl bg-[#FAFAFA]">
                <div className="w-20 h-20 rounded-xl bg-[#F0F0F0] overflow-hidden flex-shrink-0 flex items-center justify-center text-3xl">
                  🧸
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-[#2D3436] text-sm">{item.name}</p>
                  <div className="flex gap-3 mt-1 text-xs text-[#B2BEC3]">
                    {item.size && <span>Size: {item.size}</span>}
                    {item.color && <span>Color: {item.color}</span>}
                    <span>Qty: {item.qty}</span>
                  </div>
                </div>
                <p className="font-semibold text-[#2D3436]">₹{item.price.toLocaleString()}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Order Summary & Address */}
        <div className="space-y-6">
          {/* Payment Summary */}
          <motion.div
            variants={itemVariants}
            className="bg-white rounded-2xl shadow-sm border border-[#F0F0F0] p-6"
          >
            <h3
              className="text-lg font-semibold text-[#2D3436] mb-4"
              style={{ fontFamily: "'Fredoka', sans-serif" }}
            >
              Payment Summary
            </h3>

            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-[#636E72]">Subtotal</span>
                <span className="text-[#2D3436]">₹{order.subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#636E72]">Shipping</span>
                <span className="text-[#2D3436]">₹{order.shipping.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#636E72]">Tax</span>
                <span className="text-[#2D3436]">₹{order.tax.toLocaleString()}</span>
              </div>
              {order.discount > 0 && (
                <div className="flex justify-between text-[#00D2A0]">
                  <span>Discount</span>
                  <span>-₹{order.discount.toLocaleString()}</span>
                </div>
              )}
              <div className="flex justify-between pt-3 border-t border-[#F0F0F0] font-semibold">
                <span className="text-[#2D3436]">Total</span>
                <span
                  className="text-[#FF6B9D] text-lg"
                  style={{ fontFamily: "'Fredoka', sans-serif" }}
                >
                  ₹{order.total.toLocaleString()}
                </span>
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-[#F0F0F0]">
              <p className="text-xs text-[#B2BEC3] mb-1">Payment Method</p>
              <p className="text-sm text-[#2D3436] font-medium">{order.paymentMethod}</p>
            </div>
          </motion.div>

          {/* Shipping Address */}
          <motion.div
            variants={itemVariants}
            className="bg-white rounded-2xl shadow-sm border border-[#F0F0F0] p-6"
          >
            <h3
              className="text-lg font-semibold text-[#2D3436] mb-4"
              style={{ fontFamily: "'Fredoka', sans-serif" }}
            >
              Delivery Address
            </h3>

            <div className="text-sm text-[#636E72] space-y-1">
              <p className="font-medium text-[#2D3436]">{order.shippingAddress.name}</p>
              <p>{order.shippingAddress.street}</p>
              <p>{order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.zip}</p>
              <p className="pt-1">📞 {order.shippingAddress.phone}</p>
            </div>
          </motion.div>

          {/* Actions */}
          <motion.div variants={itemVariants} className="flex flex-col gap-2">
            <Button variant="outline" className="w-full justify-center">
              Download Invoice
            </Button>
            <Button variant="ghost" className="w-full justify-center text-[#FF6B6B]">
              Need Help?
            </Button>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}