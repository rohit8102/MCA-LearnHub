const jwt = require('jsonwebtoken');
const logger = require('../utils/logger');

let cachedDevSecret = null;

function getJwtSecret() {
  if (process.env.JWT_SECRET && !process.env.JWT_SECRET.startsWith('replace_with_')) {
    return process.env.JWT_SECRET;
  }
  if (!cachedDevSecret) {
    logger.warn(
      'JWT_SECRET is not configured. Using a temporary local dev secret (set JWT_SECRET in .env for production).'
    );
    cachedDevSecret = 'mca_learnhub_local_dev_only_secret_phase8';
  }
  return cachedDevSecret;
}

function signToken(user) {
  return jwt.sign(
    { sub: String(user.id || user._id), email: user.email, role: user.role || 'student' },
    getJwtSecret(),
    { expiresIn: '7d' }
  );
}

/**
 * Protects private routes by validating the Authorization: Bearer <token> header.
 */
function requireAuth(req, res, next) {
  const header = req.headers.authorization || '';
  if (!header.startsWith('Bearer ')) {
    return res.status(401).json({
      success: false,
      message: 'Authentication required. Please sign in.',
    });
  }

  const token = header.slice(7).trim();
  try {
    const decoded = jwt.verify(token, getJwtSecret());
    req.user = { id: decoded.sub, email: decoded.email, role: decoded.role };
    return next();
  } catch {
    return res.status(401).json({
      success: false,
      message: 'Invalid or expired session token. Please sign in again.',
    });
  }
}

module.exports = {
  signToken,
  requireAuth,
};
