const RoadmapProgress = require('../models/RoadmapProgress');
const Problem = require('../models/Problem');
const User = require('../models/User');

// Encode URL to safe MongoDB Map key (no dots or $ allowed)
const encodeKey = (url) => Buffer.from(url).toString('base64').replace(/=/g, '');

// GET /api/roadmap-progress/:role
const getProgress = async (req, res) => {
  try {
    const { role } = req.params;
    let progress = await RoadmapProgress.findOne({ user: req.user._id, role });
    if (!progress) {
      progress = await RoadmapProgress.create({ user: req.user._id, role, problems: {} });
    }
    // Decode base64 keys back to URLs
    const data = {};
    progress.problems.forEach((val, key) => {
      try {
        const url = Buffer.from(key, 'base64').toString('utf8');
        data[url] = val;
      } catch {
        data[key] = val;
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
    const { url, title, platform, difficulty, topics } = req.body;

    if (!url) return res.status(400).json({ success: false, message: 'url required' });

    const safeKey = encodeKey(url);

    let progress = await RoadmapProgress.findOne({ user: req.user._id, role });
    if (!progress) {
      progress = await RoadmapProgress.create({ user: req.user._id, role, problems: {} });
    }

    const current = progress.problems.get(safeKey);
    const nowSolved = !(current?.solved);

    progress.problems.set(safeKey, {
      solved: nowSolved,
      solvedAt: nowSolved ? new Date() : null,
    });
    await progress.save();

    // If marking as solved → add to Problem Tracker + update streak
    if (nowSolved && title && platform) {
      try {
        // Check if already in tracker
        const existing = await Problem.findOne({ user: req.user._id, title, platform });

        if (!existing) {
          // Fix difficulty capitalization (roadmap sends 'easy','medium','hard')
          let diff = 'Medium';
          if (difficulty) {
            const d = difficulty.charAt(0).toUpperCase() + difficulty.slice(1).toLowerCase();
            if (['Easy', 'Medium', 'Hard', 'Basic'].includes(d)) diff = d;
          }

          // Build topics array
          const topicsArr = Array.isArray(topics)
            ? topics
            : (topics ? [topics] : []);

          await Problem.create({
            user: req.user._id,
            title,
            platform,
            url,
            difficulty: diff,
            topics: topicsArr,
            status: 'solved',
            solvedAt: new Date(),
            needsRevision: true,
            nextRevisionDate: new Date(Date.now() + 24 * 60 * 60 * 1000),
            revisionEase: 2.5,
            attemptsCount: 1,
            solvedWithoutHelp: true,
          });

          console.log(`✅ Added to tracker: "${title}" | ${diff} | topics: ${topicsArr}`);
        }

        // Update streak
        const user = await User.findById(req.user._id);
        const today = new Date(); today.setHours(0, 0, 0, 0);
        const yesterday = new Date(today); yesterday.setDate(yesterday.getDate() - 1);
        const last = user.lastActiveDate ? new Date(user.lastActiveDate) : null;
        if (last) last.setHours(0, 0, 0, 0);

        let streak = user.currentStreak || 0;
        if (!last || last < yesterday) {
          streak = 1; // reset — gap in solving
        } else if (last && last.getTime() === yesterday.getTime()) {
          streak += 1; // consecutive day
        }
        // if last === today, streak stays same

        await User.findByIdAndUpdate(req.user._id, {
          currentStreak: streak,
          longestStreak: Math.max(user.longestStreak || 0, streak),
          lastActiveDate: new Date(),
        });

        console.log(`🔥 Streak: ${streak}`);
      } catch (inner) {
        console.error('Tracker/streak error:', inner.message);
        // Non-fatal — progress is still saved
      }
    }

    res.json({ success: true, data: { url, solved: nowSolved } });
  } catch (e) {
    console.error('Toggle error:', e.message);
    res.status(500).json({ success: false, message: e.message });
  }
};

// GET /api/roadmap-progress/:role/stats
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
