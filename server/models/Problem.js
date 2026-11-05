const mongoose = require('mongoose');

const problemSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },

  title: { type: String, required: true },
  platform: { type: String, enum: ['leetcode', 'codeforces', 'hackerrank', 'gfg', 'manual'], required: true },
  platformProblemId: { type: String }, // problem ID on the platform
  url: { type: String },

  difficulty: { type: String, enum: ['Easy', 'Medium', 'Hard', 'Basic', 'School'], required: true },
  topics: [{ type: String }], // e.g. ['Arrays', 'Two Pointers']
  status: { type: String, enum: ['solved', 'attempted', 'todo', 'mastered', 'needs_revision'], default: 'solved' },

  // Performance metadata
  timeTaken: { type: Number }, // minutes
  hintsUsed: { type: Number, default: 0 },
  attemptsCount: { type: Number, default: 1 },
  solvedWithoutHelp: { type: Boolean, default: true },

  // Revision tracking
  needsRevision: { type: Boolean, default: false },
  lastRevised: { type: Date },
  nextRevisionDate: { type: Date },
  revisionCount: { type: Number, default: 0 },
  revisionEase: { type: Number, default: 2.5 }, // SM-2 ease factor

  // Solution vault link
  hasSolution: { type: Boolean, default: false },

  solvedAt: { type: Date, default: Date.now },
  notes: { type: String, default: '' },
}, { timestamps: true });

// Index for efficient queries
problemSchema.index({ user: 1, solvedAt: -1 });
problemSchema.index({ user: 1, topics: 1 });
problemSchema.index({ user: 1, platform: 1 });

module.exports = mongoose.model('Problem', problemSchema);
