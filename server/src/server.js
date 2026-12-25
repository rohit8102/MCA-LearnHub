// Load environment variables from .env file (if present)
require('dotenv').config();

const app = require('./app');
const { connectDatabase } = require('./config/db');
const logger = require('./utils/logger');

const PORT = Number(process.env.PORT) || 5000;

async function startServer() {
  // Connect to MongoDB (skipped safely in Phase 1 when MONGODB_URI is empty)
  await connectDatabase();

  app.listen(PORT, () => {
    logger.info(`MCA LearnHub API running on http://localhost:${PORT}`);
    logger.info(`Health check available at http://localhost:${PORT}/api/health`);
  });
}

startServer();
