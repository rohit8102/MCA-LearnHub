const express = require('express');
const { getHealth, getPlatformMeta } = require('../controllers/healthController');

const router = express.Router();

// Health check endpoint used by the frontend in Phase 1
router.get('/health', getHealth);

// Platform & Semester II summary metadata
router.get('/meta', getPlatformMeta);

module.exports = router;
