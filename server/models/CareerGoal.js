const mongoose = require('mongoose');

const careerGoalSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
  roles: [{
    type: String,
    enum: ['sde','fullstack','frontend','backend','data_analyst','data_scientist',
           'data_engineer','cybersecurity','cloud_engineer','devops','mobile_dev'],
  }],
  primaryRole: { type: String },
  targetCompanies: [{ type: String }],
  placementDate: { type: Date },
  studyHoursPerDay: { type: Number, default: 3 },
  experienceLevel: { type: String, enum: ['beginner','intermediate','advanced'], default: 'beginner' },
  currentYear: { type: Number },
  completedSetup: { type: Boolean, default: false },
}, { timestamps: true });

module.exports = mongoose.model('CareerGoal', careerGoalSchema);
