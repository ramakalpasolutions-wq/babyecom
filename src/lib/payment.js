// src/lib/payment.js
/* ============================================
   Razorpay Payment Integration
   Order creation, signature verification,
   refund handling
   ============================================ */

import crypto from 'crypto';

const RAZORPAY_KEY_ID = process.env.RAZORPAY_KEY_ID;
const RAZORPAY_KEY_SECRET = process.env.RAZORPAY_KEY_SECRET;

if (!RAZORPAY_KEY_ID || !RAZORPAY_KEY_SECRET) {
  console.warn(
    '⚠️  Razorpay credentials not configured. ' +
    'Set RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET in .env.local'
  );
}

// ===== RAZORPAY API BASE =====
const RAZORPAY_BASE_URL = 'https://api.razorpay.com/v1';

/**
 * Make an authenticated request to Razorpay API
 * @param {string} endpoint
 * @param {Object} options - Fetch options
 */
async function razorpayRequest(endpoint, options = {}) {
  const credentials = Buffer.from(
    `${RAZORPAY_KEY_ID}:${RAZORPAY_KEY_SECRET}`
  ).toString('base64');

  const response = await fetch(`${RAZORPAY_BASE_URL}${endpoint}`, {
    ...options,
    headers: {
      'Authorization': `Basic ${credentials}`,
      'Content-Type': 'application/json',
      ...options.headers,
    },
  });

  const data = await response.json();

  if (!response.ok) {
    const error = new Error(data.error?.description || 'Razorpay API error');
    error.code = data.error?.code;
    error.statusCode = response.status;
    throw error;
  }

  return data;
}

// ===== ORDER MANAGEMENT =====

/**
 * Create a new Razorpay order
 * @param {Object} params
 * @param {number} params.amount - Amount in paise (INR × 100)
 * @param {string} [params.currency='INR']
 * @param {string} [params.receipt] - Internal order reference
 * @param {Object} [params.notes] - Key-value metadata
 * @returns {Promise<Object>} Razorpay order object
 */
export async function createRazorpayOrder({
  amount,
  currency = 'INR',
  receipt,
  notes = {},
}) {
  if (!amount || amount <= 0) {
    throw new Error('Invalid payment amount');
  }

  // Razorpay requires amount in smallest currency unit (paise)
  const amountInPaise = Math.round(amount * 100);

  const orderData = {
    amount: amountInPaise,
    currency,
    receipt: receipt || `receipt_${Date.now()}`,
    notes: {
      source: 'babybliss',
      ...notes,
    },
    payment_capture: 1, // Auto-capture payment
  };

  return razorpayRequest('/orders', {
    method: 'POST',
    body: JSON.stringify(orderData),
  });
}

/**
 * Fetch a Razorpay order by ID
 * @param {string} orderId - Razorpay order ID
 */
export async function getRazorpayOrder(orderId) {
  return razorpayRequest(`/orders/${orderId}`);
}

/**
 * Fetch payments for a Razorpay order
 * @param {string} orderId
 */
export async function getOrderPayments(orderId) {
  return razorpayRequest(`/orders/${orderId}/payments`);
}

// ===== PAYMENT VERIFICATION =====

/**
 * Verify Razorpay payment signature
 * This is CRITICAL for payment security - always verify before marking order as paid
 *
 * @param {Object} params
 * @param {string} params.razorpay_order_id
 * @param {string} params.razorpay_payment_id
 * @param {string} params.razorpay_signature
 * @returns {boolean} True if signature is valid
 */
export function verifyPaymentSignature({
  razorpay_order_id,
  razorpay_payment_id,
  razorpay_signature,
}) {
  if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
    return false;
  }

  const body = `${razorpay_order_id}|${razorpay_payment_id}`;

  const expectedSignature = crypto
    .createHmac('sha256', RAZORPAY_KEY_SECRET)
    .update(body)
    .digest('hex');

  // Use timing-safe comparison to prevent timing attacks
  const sigBuffer = Buffer.from(razorpay_signature, 'hex');
  const expectedBuffer = Buffer.from(expectedSignature, 'hex');

  if (sigBuffer.length !== expectedBuffer.length) return false;

  return crypto.timingSafeEqual(sigBuffer, expectedBuffer);
}

/**
 * Verify Razorpay webhook signature
 * @param {string} body - Raw request body string
 * @param {string} signature - X-Razorpay-Signature header value
 * @param {string} webhookSecret - From RAZORPAY_WEBHOOK_SECRET env var
 */
export function verifyWebhookSignature(body, signature, webhookSecret) {
  if (!body || !signature || !webhookSecret) return false;

  const expectedSignature = crypto
    .createHmac('sha256', webhookSecret)
    .update(body)
    .digest('hex');

  return crypto.timingSafeEqual(
    Buffer.from(signature),
    Buffer.from(expectedSignature)
  );
}

// ===== REFUNDS =====

/**
 * Issue a full or partial refund
 * @param {string} paymentId - Razorpay payment ID
 * @param {number} [amount] - Refund amount in paise (omit for full refund)
 * @param {Object} [notes] - Refund notes
 */
export async function createRefund(paymentId, amount, notes = {}) {
  const body = {
    speed: 'normal',
    notes: { source: 'babybliss', ...notes },
  };

  if (amount) {
    body.amount = Math.round(amount * 100); // Convert to paise
  }

  return razorpayRequest(`/payments/${paymentId}/refund`, {
    method: 'POST',
    body: JSON.stringify(body),
  });
}

/**
 * Fetch a specific refund
 * @param {string} paymentId
 * @param {string} refundId
 */
export async function getRefund(paymentId, refundId) {
  return razorpayRequest(`/payments/${paymentId}/refunds/${refundId}`);
}

// ===== HELPERS =====

/**
 * Convert amount to Razorpay paise format
 * @param {number} amount - Amount in INR
 * @returns {number} Amount in paise
 */
export function toPaise(amount) {
  return Math.round(Number(amount) * 100);
}

/**
 * Convert paise to INR
 * @param {number} paise
 * @returns {number}
 */
export function fromPaise(paise) {
  return Number(paise) / 100;
}

/**
 * Generate a receipt ID for Razorpay orders
 * @param {string} orderId - Internal order ID
 * @returns {string} Receipt string (max 40 chars for Razorpay)
 */
export function generateReceiptId(orderId) {
  const suffix = orderId.toString().slice(-8);
  const timestamp = Date.now().toString().slice(-8);
  return `rcpt_${suffix}_${timestamp}`.slice(0, 40);
}

/**
 * Get Razorpay public key for client-side initialization
 */
export function getRazorpayPublicKey() {
  return RAZORPAY_KEY_ID;
}

/**
 * Calculate order total with tax and shipping
 * @param {Array} items - Cart items
 * @param {number} shippingCost
 * @param {number} [discountAmount=0]
 * @returns {Object} Price breakdown
 */
export function calculateOrderTotal(items, shippingCost = 0, discountAmount = 0) {
  const subtotal = items.reduce((sum, item) => {
    return sum + (item.price * item.quantity);
  }, 0);

  const taxRate = 0.18; // 18% GST
  const taxableAmount = subtotal - discountAmount;
  const tax = Math.round(taxableAmount * taxRate * 100) / 100;
  const total = taxableAmount + tax + shippingCost;

  return {
    subtotal: Math.round(subtotal * 100) / 100,
    discount: Math.round(discountAmount * 100) / 100,
    taxableAmount: Math.round(taxableAmount * 100) / 100,
    tax: Math.round(tax * 100) / 100,
    shipping: shippingCost,
    total: Math.round(total * 100) / 100,
    totalInPaise: toPaise(total),
  };
}