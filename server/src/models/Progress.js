const mongoose = require('mongoose');

const progressSchema = new mongoose.Schema(
  {
    userId: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },
    selectedElectives: {
      type: Object,
      default: { pe2: 'MC204B', pe3: 'MC205B', pe2Lab: 'MC209B' },
    },
    completedUnits: { type: Object, default: {} },
    completedTopics: { type: Object, default: {} },
    completedAssignments: { type: Object, default: {} },
    dailyGoals: { type: Array, default: [] },
    quizHistory: { type: Array, default: [] },
    lastVisited: {
      type: Object,
      default: { courseCode: 'MC201', unitNumber: 1, topicNumber: 1 },
    },
    activeDates: { type: Array, default: [] },
    recentActions: { type: Array, default: [] },
    bookmarks: { type: Array, default: [] },
    notes: { type: Array, default: [] },
  },
  { timestamps: true }
);

module.exports = mongoose.models.Progress || mongoose.model('Progress', progressSchema);
