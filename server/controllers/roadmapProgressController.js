const RoadmapProgress = require('../models/RoadmapProgress');
const Problem = require('../models/Problem');
const User = require('../models/User');
const { calculateNextRevision } = require('../services/intelligenceEngine');

// Encode URL to safe MongoDB Map key (replace . and $ with safe chars)
const encodeKey = (url) => Buffer.from(url).toString('base64').replace(/=/g,'');
const decodeKey = (key) => Buffer.from(key, 'base64').toString('utf8');

// GET /api/roadmap-progress/:role
const getProgress = async (req, res) => {
  try {
    const { role } = req.params;
    let progress = await RoadmapProgress.findOne({ user: req.user._id, role });
    if (!progress) {
      progress = await RoadmapProgress.create({ user: req.user._id, role, problems: {} });
    }
    // Convert Map to plain object — decode base64 keys back to URLs
    const data = {};
    progress.problems.forEach((val, key) => {
      try {
        const url = Buffer.from(key, 'base64').toString('utf8');
        data[url] = val;
      } catch {
        data[key] = val; // fallback
      }
    });
    res.json({ success: true, data });
  } catch (e) {
    res.status(500).json({ success: false, message: e.message });
  }
};

// POST /api/roadmap-progress/:role/toggle
const toggleProblem = async (req, res) => {
  try {
    const { role } = req.params;
    const { url, title, platform, difficulty } = req.body;

    if (!url) return res.status(400).json({ success: false, message: 'url required' });

    // Encode URL to safe key
    const safeKey = encodeKey(url);

    let progress = await RoadmapProgress.findOne({ user: req.user._id, role });
    if (!progress) {
      progress = await RoadmapProgress.create({ user: req.user._id, role, problems: {} });
    }

    const current = progress.problems.get(safeKey);
    const nowSolved = !(current?.solved);

    progress.problems.set(safeKey, { solved: nowSolved, solvedAt: nowSolved ? new Date() : null });
    await progress.save();

    // If marking solved → also add to Problem Tracker
    if (nowSolved && title && platform) {
      try {
        const existing = await Problem.findOne({ user: req.user._id, title, platform });
        if (!existing) {
          const diff = difficulty
            ? (difficulty.charAt(0).toUpperCase() + difficulty.slice(1).toLowerCase())
            : 'Medium';
          await Problem.create({
            user: req.user._id, title, platform, url,
            difficulty: ['Easy','Medium','Hard','Basic'].includes(diff) ? diff : 'Medium',
            topics: [],
            status: 'solved',
            solvedAt: new Date(),
            needsRevision: true,
            nextRevisionDate: new Date(Date.now() + 24*60*60*1000),
            revisionEase: 2.5,
          });
        }

        // Update streak
        const user = await User.findById(req.user._id);
        const today = new Date(); today.setHours(0,0,0,0);
        const yesterday = new Date(today); yesterday.setDate(yesterday.getDate()-1);
        const last = user.lastActiveDate ? new Date(user.lastActiveDate) : null;
        if (last) last.setHours(0,0,0,0);
        let streak = user.currentStreak || 0;
        if (!last || last < yesterday) streak = 1;
        else if (last && last.getTime() === yesterday.getTime()) streak += 1;
        // if last === today, streak stays same
        await User.findByIdAndUpdate(req.user._id, {
          currentStreak: streak,
          longestStreak: Math.max(user.longestStreak||0, streak),
          lastActiveDate: new Date(),
        });
      } catch (inner) {
        console.error('Tracker/streak update error:', inner.message);
      }
    }

    res.json({ success: true, data: { url, solved: nowSolved } });
  } catch (e) {
    console.error('Toggle error:', e.message);
    res.status(500).json({ success: false, message: e.message });
  }
};

// GET /api/roadmap-progress/:role/stats — how many problems solved per phase/topic
const getStats = async (req, res) => {
  try {
    const { role } = req.params;
    const progress = await RoadmapProgress.findOne({ user: req.user._id, role });
    let solved = 0;
    if (progress) {
      progress.problems.forEach(val => { if (val.solved) solved++; });
    }
    res.json({ success: true, data: { solved } });
  } catch (e) {
    res.status(500).json({ success: false, message: e.message });
  }
};

module.exports = { getProgress, toggleProblem, getStats };
