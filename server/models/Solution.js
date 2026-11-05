const mongoose = require('mongoose');

const approachSchema = new mongoose.Schema({
  name: { type: String, required: true }, // e.g. "Brute Force", "Optimized DP"
  code: { type: String, required: true },
  language: { type: String, default: 'javascript' },
  timeComplexity: { type: String },
  spaceComplexity: { type: String },
  explanation: { type: String },
});

const solutionSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  problem: { type: mongoose.Schema.Types.ObjectId, ref: 'Problem', required: true },

  title: { type: String, required: true },
  approaches: [approachSchema],
  personalNotes: { type: String, default: '' },
  tags: [{ type: String }],
  difficulty: { type: String },
  isFavorite: { type: Boolean, default: false },
}, { timestamps: true });

solutionSchema.index({ user: 1, createdAt: -1 });

module.exports = mongoose.model('Solution', solutionSchema);
