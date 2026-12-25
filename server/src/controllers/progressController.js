const { getProgressByUserId, getStorageMode, upsertProgressByUserId } = require('../config/store');

/**
 * GET /api/progress (Protected)
 */
async function getProgress(req, res, next) {
  try {
    const progress = await getProgressByUserId(req.user.id);
    return res.status(200).json({
      success: true,
      storageMode: getStorageMode(),
      progress,
    });
  } catch (err) {
    return next(err);
  }
}

/**
 * PUT /api/progress (Protected)
 */
async function saveProgress(req, res, next) {
  try {
    const progress = await upsertProgressByUserId(req.user.id, req.body || {});
    return res.status(200).json({
      success: true,
      storageMode: getStorageMode(),
      progress,
    });
  } catch (err) {
    return next(err);
  }
}

module.exports = { getProgress, saveProgress };
