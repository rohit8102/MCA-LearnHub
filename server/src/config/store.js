const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const mongoose = require('mongoose');
const User = require('../models/User');
const Progress = require('../models/Progress');

const LOCAL_DATA_DIR = path.join(__dirname, '..', '..', 'data');
const LOCAL_STORE_PATH = path.join(LOCAL_DATA_DIR, 'local_store.json');

function isMongoReady() {
  return mongoose.connection.readyState === 1;
}

function getStorageMode() {
  return isMongoReady() ? 'mongodb' : 'local_json_fallback';
}

function readLocalStore() {
  try {
    if (!fs.existsSync(LOCAL_STORE_PATH)) {
      return { users: [], progress: {} };
    }
    const raw = fs.readFileSync(LOCAL_STORE_PATH, 'utf8');
    const parsed = JSON.parse(raw);
    return {
      users: Array.isArray(parsed.users) ? parsed.users : [],
      progress: parsed.progress && typeof parsed.progress === 'object' ? parsed.progress : {},
    };
  } catch {
    return { users: [], progress: {} };
  }
}

function writeLocalStore(data) {
  fs.mkdirSync(LOCAL_DATA_DIR, { recursive: true });
  fs.writeFileSync(LOCAL_STORE_PATH, JSON.stringify(data, null, 2), 'utf8');
}

function sanitizeUser(user) {
  if (!user) return null;
  return {
    id: String(user.id || user._id),
    name: user.name,
    email: user.email,
    role: user.role || 'student',
    createdAt: user.createdAt,
  };
}

async function findUserByEmail(email) {
  const normalized = String(email || '').trim().toLowerCase();
  if (isMongoReady()) {
    const doc = await User.findOne({ email: normalized }).lean();
    return doc ? { ...doc, id: String(doc._id) } : null;
  }
  const store = readLocalStore();
  return store.users.find((u) => u.email === normalized) || null;
}

async function findUserById(id) {
  if (isMongoReady()) {
    if (!mongoose.Types.ObjectId.isValid(id)) return null;
    const doc = await User.findById(id).lean();
    return doc ? { ...doc, id: String(doc._id) } : null;
  }
  const store = readLocalStore();
  return store.users.find((u) => u.id === String(id)) || null;
}

async function createUser({ name, email, passwordHash }) {
  const normalized = String(email || '').trim().toLowerCase();
  if (isMongoReady()) {
    const doc = await User.create({ name, email: normalized, passwordHash });
    return { ...doc.toObject(), id: String(doc._id) };
  }
  const store = readLocalStore();
  const user = {
    id: crypto.randomUUID(),
    name,
    email: normalized,
    passwordHash,
    role: 'student',
    createdAt: new Date().toISOString(),
  };
  store.users.push(user);
  writeLocalStore(store);
  return user;
}

function defaultProgress(userId) {
  return {
    userId: String(userId),
    selectedElectives: { pe2: 'MC204B', pe3: 'MC205B', pe2Lab: 'MC209B' },
    completedUnits: {},
    completedTopics: {},
    completedAssignments: {},
    dailyGoals: [],
    quizHistory: [],
    lastVisited: { courseCode: 'MC201', unitNumber: 1, topicNumber: 1 },
    activeDates: [],
    recentActions: [],
    bookmarks: [],
    notes: [],
    updatedAt: new Date().toISOString(),
  };
}

async function getProgressByUserId(userId) {
  const uid = String(userId);
  if (isMongoReady()) {
    const doc = await Progress.findOne({ userId: uid }).lean();
    return doc || defaultProgress(uid);
  }
  const store = readLocalStore();
  return store.progress[uid] || defaultProgress(uid);
}

async function upsertProgressByUserId(userId, payload) {
  const uid = String(userId);
  const safeData = {
    userId: uid,
    selectedElectives: payload.selectedElectives || { pe2: 'MC204B', pe3: 'MC205B', pe2Lab: 'MC209B' },
    completedUnits: payload.completedUnits || {},
    completedTopics: payload.completedTopics || {},
    completedAssignments: payload.completedAssignments || {},
    dailyGoals: Array.isArray(payload.dailyGoals) ? payload.dailyGoals : [],
    quizHistory: Array.isArray(payload.quizHistory) ? payload.quizHistory.slice(0, 50) : [],
    lastVisited: payload.lastVisited || { courseCode: 'MC201', unitNumber: 1, topicNumber: 1 },
    activeDates: Array.isArray(payload.activeDates) ? payload.activeDates : [],
    recentActions: Array.isArray(payload.recentActions) ? payload.recentActions.slice(0, 10) : [],
    bookmarks: Array.isArray(payload.bookmarks) ? payload.bookmarks.slice(0, 100) : [],
    notes: Array.isArray(payload.notes) ? payload.notes.slice(0, 200) : [],
    updatedAt: new Date().toISOString(),
  };

  if (isMongoReady()) {
    const doc = await Progress.findOneAndUpdate(
      { userId: uid },
      { $set: safeData },
      { upsert: true, new: true }
    ).lean();
    return doc;
  }

  const store = readLocalStore();
  store.progress[uid] = safeData;
  writeLocalStore(store);
  return safeData;
}

module.exports = {
  getStorageMode,
  sanitizeUser,
  findUserByEmail,
  findUserById,
  createUser,
  getProgressByUserId,
  upsertProgressByUserId,
};
