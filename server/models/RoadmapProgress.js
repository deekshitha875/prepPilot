const mongoose = require('mongoose');

const roadmapProgressSchema = new mongoose.Schema({
  user:   { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  role:   { type: String, required: true },
  // Map of problem URL -> { solved, solvedAt }
  problems: {
    type: Map,
    of: new mongoose.Schema({
      solved:   { type: Boolean, default: false },
      solvedAt: { type: Date },
    }, { _id: false }),
    default: {},
  },
}, { timestamps: true });

roadmapProgressSchema.index({ user: 1, role: 1 }, { unique: true });

module.exports = mongoose.model('RoadmapProgress', roadmapProgressSchema);
