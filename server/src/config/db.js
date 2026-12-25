const mongoose = require('mongoose');
const logger = require('../utils/logger');

/**
 * Connects to MongoDB if MONGODB_URI is provided.
 * In Phase 1, running without a database is allowed so students can
 * start the project and verify the frontend-backend setup immediately.
 */
async function connectDatabase() {
  const uri = process.env.MONGODB_URI;

  if (!uri) {
    logger.warn(
      'MONGODB_URI is not set. Running in Phase 1 mode without database (MongoDB will be enabled in Phase 8).'
    );
    return { connected: false, mode: 'skipped' };
  }

  try {
    await mongoose.connect(uri);
    logger.info('Connected to MongoDB successfully.');
    return { connected: true, mode: 'mongodb' };
  } catch (error) {
    logger.error(`MongoDB connection failed: ${error.message}`);
    logger.warn('Continuing without database connection for Phase 1.');
    return { connected: false, mode: 'error', error: error.message };
  }
}

/**
 * Returns a human-readable database status string for the health endpoint.
 */
function getDatabaseStatus() {
  const states = {
    0: 'disconnected',
    1: 'connected',
    2: 'connecting',
    3: 'disconnecting',
  };

  if (!process.env.MONGODB_URI) {
    return 'not_configured_phase1';
  }

  return states[mongoose.connection.readyState] || 'unknown';
}

module.exports = {
  connectDatabase,
  getDatabaseStatus,
};
