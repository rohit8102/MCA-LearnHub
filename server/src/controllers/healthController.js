const { getDatabaseStatus } = require('../config/db');
const { getStorageMode } = require('../config/store');

/**
 * Official AKU Patna MCA Semester II (2026–27) summary metadata.
 * Full unit/topic content will be loaded in Phase 3.
 */
const SEMESTER_SUMMARY = {
  university: 'Aryabhatta Knowledge University, Patna',
  program: 'Master of Computer Applications (MCA)',
  session: '2026-27',
  semester: 'Semester II',
  totalCredits: 24,
  totalMarks: 900,
  theoryCount: 6,
  practicalCount: 3,
  electiveTracks: {
    pe2: ['MC204A', 'MC204B', 'MC204C', 'MC204D'],
    pe3: ['MC205A', 'MC205B', 'MC205C', 'MC205D'],
    pe2Lab: ['MC209A', 'MC209B', 'MC209C', 'MC209D'],
  },
};

/**
 * GET /api/health
 * Confirms that the Express backend is running and reachable from the React app.
 */
function getHealth(req, res) {
  res.status(200).json({
    success: true,
    service: 'MCA LearnHub API',
    phase: 10,
    status: 'ok',
    database: getStorageMode() === 'mongodb' ? getDatabaseStatus() : 'local_json_fallback',
    storageMode: getStorageMode(),
    nodeVersion: process.version,
    uptimeSeconds: Math.floor(process.uptime()),
    timestamp: new Date().toISOString(),
  });
}

/**
 * GET /api/meta
 * Returns basic academic metadata extracted from the official PDF syllabus.
 */
function getPlatformMeta(req, res) {
  res.status(200).json({
    success: true,
    appName: 'MCA LearnHub – Your Personal MCA Learning Platform',
    currentPhase: 'Phase 1: Project Setup & Folder Structure',
    data: SEMESTER_SUMMARY,
  });
}

module.exports = {
  getHealth,
  getPlatformMeta,
};
