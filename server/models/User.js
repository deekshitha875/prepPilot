const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  password: { type: String, required: true, minlength: 6 },
  avatar: { type: String, default: '' },
  college: { type: String, default: '' },
  targetCompanies: [{ type: String }],
  placementDate: { type: Date },
  dailyGoal: { type: Number, default: 3 },
  weeklyGoal: { type: Number, default: 15 },

  // Platform usernames
  platforms: {
    leetcode: { username: String, connected: { type: Boolean, default: false }, lastSync: Date },
    codeforces: { username: String, connected: { type: Boolean, default: false }, lastSync: Date },
    hackerrank: { username: String, connected: { type: Boolean, default: false }, lastSync: Date },
    gfg: { username: String, connected: { type: Boolean, default: false }, lastSync: Date },
  },

  // Streak data
  currentStreak: { type: Number, default: 0 },
  longestStreak: { type: Number, default: 0 },
  lastActiveDate: { type: Date },

  // Notification preferences
  notifications: {
    dailyReminder: { type: Boolean, default: true },
    streakReminder: { type: Boolean, default: true },
    weeklyReport: { type: Boolean, default: true },
    reminderTime: { type: String, default: '09:00' },
  },

  role: { type: String, enum: ['student', 'admin'], default: 'student' },
}, { timestamps: true });

// Hash password before save
userSchema.pre('save', async function () {
  if (!this.isModified('password')) return;
  this.password = await bcrypt.hash(this.password, 12);
});

// Compare password
userSchema.methods.comparePassword = async function (candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};

module.exports = mongoose.model('User', userSchema);
