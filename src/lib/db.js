// src/lib/db.js
/* ============================================
   MongoDB Connection with Connection Pooling
   Uses Mongoose with global caching to prevent
   multiple connections in development (HMR)
   ============================================ */

import mongoose from 'mongoose';

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  throw new Error(
    'Please define the MONGODB_URI environment variable in .env.local\n' +
    'Example: MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/babybliss'
  );
}

/**
 * Global cache to prevent multiple connections during
 * Next.js hot module replacement in development
 */
let cached = global.mongoose;

if (!cached) {
  cached = global.mongoose = {
    conn: null,
    promise: null,
    isConnecting: false,
  };
}

/**
 * Connection options optimized for serverless environments
 */
const MONGOOSE_OPTIONS = {
  // Connection pool settings
  maxPoolSize: 10,          // Max concurrent connections
  minPoolSize: 2,           // Min connections to keep alive
  serverSelectionTimeoutMS: 5000,  // Timeout for server selection
  socketTimeoutMS: 45000,          // Socket timeout
  connectTimeoutMS: 10000,         // Initial connection timeout
  
  // Heartbeat settings
  heartbeatFrequencyMS: 10000,
  
  // Buffer settings
  bufferCommands: true,
  
  // Auto-index in development only
  autoIndex: process.env.NODE_ENV === 'development',
  
  // Retry settings
  retryWrites: true,
  retryReads: true,
};

/**
 * Connect to MongoDB with connection pooling
 * @returns {Promise<mongoose.Connection>}
 */
async function connectDB() {
  // Return existing connection if healthy
  if (cached.conn && mongoose.connection.readyState === 1) {
    return cached.conn;
  }

  // Wait for existing connection attempt
  if (cached.promise) {
    cached.conn = await cached.promise;
    return cached.conn;
  }

  // Create new connection
  cached.promise = mongoose
    .connect(MONGODB_URI, MONGOOSE_OPTIONS)
    .then((mongooseInstance) => {
      console.log(`✅ MongoDB connected: ${mongooseInstance.connection.host}`);
      return mongooseInstance;
    })
    .catch((error) => {
      // Reset promise so next call retries
      cached.promise = null;
      console.error('❌ MongoDB connection failed:', error.message);
      throw error;
    });

  try {
    cached.conn = await cached.promise;
  } catch (error) {
    cached.promise = null;
    throw error;
  }

  return cached.conn;
}

// ===== EVENT LISTENERS =====

mongoose.connection.on('connected', () => {
  console.log('📦 Mongoose connected to MongoDB');
});

mongoose.connection.on('error', (err) => {
  console.error('❌ Mongoose connection error:', err);
});

mongoose.connection.on('disconnected', () => {
  console.warn('⚠️ Mongoose disconnected from MongoDB');
  // Reset cache on disconnect
  cached.conn = null;
  cached.promise = null;
});

// Handle process termination gracefully
if (process.env.NODE_ENV !== 'production') {
  process.on('SIGINT', async () => {
    await mongoose.connection.close();
    console.log('MongoDB connection closed through app termination');
    process.exit(0);
  });
}

/**
 * Get connection status info
 * @returns {Object} Connection status
 */
export function getConnectionStatus() {
  const states = {
    0: 'disconnected',
    1: 'connected',
    2: 'connecting',
    3: 'disconnecting',
    99: 'uninitialized',
  };

  return {
    state: states[mongoose.connection.readyState] || 'unknown',
    readyState: mongoose.connection.readyState,
    host: mongoose.connection.host || null,
    name: mongoose.connection.name || null,
  };
}

/**
 * Disconnect from MongoDB (useful for testing)
 */
export async function disconnectDB() {
  if (cached.conn) {
    await mongoose.disconnect();
    cached.conn = null;
    cached.promise = null;
    console.log('🔌 MongoDB disconnected');
  }
}

export default connectDB;