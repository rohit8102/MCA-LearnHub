const fs = require('fs');
const path = require('path');
const express = require('express');
const cors = require('cors');
const healthRoutes = require('./routes/healthRoutes');
const codeRoutes = require('./routes/codeRoutes');
const authRoutes = require('./routes/authRoutes');
const progressRoutes = require('./routes/progressRoutes');
const { notFoundHandler, errorHandler } = require('./middleware/errorHandler');

const app = express();

// Allow requests from the React dev server (defaults to Vite's port 5173)
const allowedOrigin = process.env.CLIENT_URL || 'http://localhost:5173';
app.use(
  cors({
    origin: allowedOrigin,
    credentials: true,
  })
);

// Parse incoming JSON request bodies
app.use(express.json({ limit: '100kb' }));

// Mount API routes
app.use('/api', healthRoutes);
app.use('/api/code', codeRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/progress', progressRoutes);

// In production, serve built Vite SPA statically when client/dist is available
const clientDist = path.join(__dirname, '..', '..', 'client', 'dist');
if (process.env.NODE_ENV === 'production' && fs.existsSync(clientDist)) {
  app.use(express.static(clientDist));
  app.get(/^\/(?!api).*/, (req, res) => {
    res.sendFile(path.join(clientDist, 'index.html'));
  });
} else {
  app.get('/', (req, res) => {
    res.json({
      message: 'Welcome to MCA LearnHub API v1.0 (Phase 10)',
      endpoints: {
        health: '/api/health',
        meta: '/api/meta',
        runtimes: '/api/code/runtimes',
        runCode: 'POST /api/code/run',
        auth: '/api/auth/{register,login,me}',
        progress: '/api/progress',
      },
    });
  });
}

// 404 handler for unknown routes & global error handler
app.use(notFoundHandler);
app.use(errorHandler);

module.exports = app;
