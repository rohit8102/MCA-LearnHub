const express = require('express');
const { getProgress, saveProgress } = require('../controllers/progressController');
const { requireAuth } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/', requireAuth, getProgress);
router.put('/', requireAuth, saveProgress);

module.exports = router;
