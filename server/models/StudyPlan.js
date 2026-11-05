const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema({
  type: { type: String, enum: ['solve', 'revise', 'topic', 'test', 'custom'], required: true },
  description: { type: String, required: true },
  topic: { type: String },
  targetCount: { type: Number, default: 1 },
  completedCount: { type: Number, default: 0 },
  isCompleted: { type: Boolean, default: false },
  problemIds: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Problem' }],
  difficulty: { type: String },
});

const studyPlanSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  date: { type: Date, required: true },
  tasks: [taskSchema],
  totalTasks: { type: Number, default: 0 },
  completedTasks: { type: Number, default: 0 },
  completionRate: { type: Number, default: 0 },
  generatedBy: { type: String, enum: ['ai', 'manual', 'system'], default: 'system' },
  notes: { type: String },
}, { timestamps: true });

studyPlanSchema.index({ user: 1, date: -1 });

module.exports = mongoose.model('StudyPlan', studyPlanSchema);
