const bcrypt = require('bcryptjs');
const {
  createUser,
  findUserByEmail,
  findUserById,
  getStorageMode,
  sanitizeUser,
} = require('../config/store');
const { signToken } = require('../middleware/authMiddleware');

const EMAIL_RE = /^[\w.-]+@[\w-]+(?:\.[\w-]+)*\.[a-zA-Z]{2,}$/;

/**
 * POST /api/auth/register
 * Creates a new student account with bcrypt password hashing.
 */
async function register(req, res, next) {
  try {
    const { name = '', email = '', password = '' } = req.body || {};
    const cleanName = String(name).trim();
    const cleanEmail = String(email).trim().toLowerCase();

    if (cleanName.length < 2) {
      return res.status(400).json({ success: false, message: 'Name must be at least 2 characters.' });
    }
    if (!EMAIL_RE.test(cleanEmail)) {
      return res.status(400).json({ success: false, message: 'Please enter a valid email address.' });
    }
    if (String(password).length < 6) {
      return res.status(400).json({ success: false, message: 'Password must be at least 6 characters.' });
    }

    const existing = await findUserByEmail(cleanEmail);
    if (existing) {
      return res.status(409).json({ success: false, message: 'An account with this email already exists.' });
    }

    const passwordHash = await bcrypt.hash(String(password), 10);
    const user = await createUser({ name: cleanName, email: cleanEmail, passwordHash });
    const token = signToken(user);

    return res.status(201).json({
      success: true,
      storageMode: getStorageMode(),
      token,
      user: sanitizeUser(user),
    });
  } catch (err) {
    return next(err);
  }
}

/**
 * POST /api/auth/login
 * Verifies password hash and issues a 7-day JWT token.
 */
async function login(req, res, next) {
  try {
    const { email = '', password = '' } = req.body || {};
    const cleanEmail = String(email).trim().toLowerCase();

    const user = await findUserByEmail(cleanEmail);
    if (!user) {
      return res.status(401).json({ success: false, message: 'Invalid email or password.' });
    }

    const matched = await bcrypt.compare(String(password), user.passwordHash);
    if (!matched) {
      return res.status(401).json({ success: false, message: 'Invalid email or password.' });
    }

    const token = signToken(user);
    return res.status(200).json({
      success: true,
      storageMode: getStorageMode(),
      token,
      user: sanitizeUser(user),
    });
  } catch (err) {
    return next(err);
  }
}

/**
 * GET /api/auth/me (Protected)
 * Returns the authenticated user's profile (never exposing passwordHash).
 */
async function getMe(req, res, next) {
  try {
    const user = await findUserById(req.user.id);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User account not found.' });
    }
    return res.status(200).json({
      success: true,
      storageMode: getStorageMode(),
      user: sanitizeUser(user),
    });
  } catch (err) {
    return next(err);
  }
}

module.exports = { register, login, getMe };
