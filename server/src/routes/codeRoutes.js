const express = require('express');
const { getRuntimes, runCode } = require('../controllers/codeController');

const router = express.Router();

// Inspect real installed runtimes on the local server
router.get('/runtimes', getRuntimes);

// Execute Python 3 or JavaScript code genuinely and return stdout/stderr
router.post('/run', runCode);

module.exports = router;
