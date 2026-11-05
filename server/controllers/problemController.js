const Problem = require('../models/Problem');
const User = require('../models/User');
const StudyPlan = require('../models/StudyPlan');
const { calculateNextRevision } = require('../services/intelligenceEngine');

// ── Helper: update streak when a problem is solved today ──────
async function updateStreak(userId) {
  try {
    const user = await User.findById(userId);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    const lastActive = user.lastActiveDate ? new Date(user.lastActiveDate) : null;
    if (lastActive) lastActive.setHours(0, 0, 0, 0);

    let newStreak = user.currentStreak || 0;

    if (!lastActive || lastActive < yesterday) {
      // Gap of more than 1 day — reset streak
      newStreak = 1;
    } else if (lastActive.getTime() === yesterday.getTime()) {
      // Solved yesterday too — increment streak
      newStreak = newStreak + 1;
    } else if (lastActive.getTime() === today.getTime()) {
      // Already solved today — streak stays same
      newStreak = newStreak;
    } else {
      newStreak = 1;
    }

    const longestStreak = Math.max(user.longestStreak || 0, newStreak);

    await User.findByIdAndUpdate(userId, {
      currentStreak: newStreak,
      longestStreak,
      lastActiveDate: new Date(),
    });
  } catch (e) {
    console.error('Streak update error:', e.message);
  }
}

// ── Helper: mark matching task in today's plan as done ────────
async function markPlanTaskDone(userId, problemTitle, taskType = 'solve') {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const plan = await StudyPlan.findOne({ user: userId, date: today });
    if (!plan) return;

    let updated = false;
    plan.tasks.forEach(task => {
      // Match by title or by type (revise tasks match any revision)
      if (!task.isCompleted) {
        if (taskType === 'revise' && task.type === 'revise') {
          task.completedCount = (task.completedCount || 0) + 1;
          if (task.completedCount >= task.targetCount) task.isCompleted = true;
          updated = true;
        } else if (taskType === 'solve' && task.type === 'solve') {
          task.completedCount = (task.completedCount || 0) + 1;
          if (task.completedCount >= task.targetCount) task.isCompleted = true;
          updated = true;
        }
      }
    });

    if (updated) {
      plan.completedTasks = plan.tasks.filter(t => t.isCompleted).length;
      plan.completionRate = Math.round((plan.completedTasks / plan.totalTasks) * 100);
      await plan.save();
    }
  } catch (e) {
    console.error('Plan update error:', e.message);
  }
}

// GET /api/problems
const getProblems = async (req, res) => {
  try {
    const { platform, difficulty, topic, status, page = 1, limit = 20 } = req.query;
    const filter = { user: req.user._id };
    if (platform) filter.platform = platform;
    if (difficulty) filter.difficulty = difficulty;
    if (topic) filter.topics = topic;
    if (status) filter.status = status;
    if (req.query.search) filter.title = { $regex: req.query.search, $options: 'i' };

    const total = await Problem.countDocuments(filter);
    const problems = await Problem.find(filter)
      .sort({ solvedAt: -1 })
      .skip((page - 1) * limit)
      .limit(parseInt(limit));

    res.json({ success: true, data: problems, total, page: parseInt(page), pages: Math.ceil(total / limit) });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// POST /api/problems
const addProblem = async (req, res) => {
  try {
    // Check for duplicate (same user + same title + same platform)
    const existing = await Problem.findOne({
      user: req.user._id,
      title: req.body.title,
      platform: req.body.platform,
    });

    if (existing) {
      // Update existing instead of duplicate
      existing.status = req.body.status || 'solved';
      if (req.body.topics?.length) existing.topics = req.body.topics;
      await existing.save();
      return res.json({ success: true, data: existing, updated: true });
    }

    const problem = await Problem.create({ ...req.body, user: req.user._id });

    // Schedule revision
    const { nextRevisionDate } = calculateNextRevision(problem);
    problem.nextRevisionDate = nextRevisionDate;
    problem.needsRevision = true;
    await problem.save();

    // Update streak
    await updateStreak(req.user._id);

    // Mark solve task in today's plan
    if (problem.status === 'solved') {
      await markPlanTaskDone(req.user._id, problem.title, 'solve');
    }

    res.status(201).json({ success: true, data: problem });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// PUT /api/problems/:id
const updateProblem = async (req, res) => {
  try {
    const problem = await Problem.findOneAndUpdate(
      { _id: req.params.id, user: req.user._id },
      req.body,
      { new: true }
    );
    if (!problem) return res.status(404).json({ success: false, message: 'Problem not found' });

    // If marking as solved, update streak and plan
    if (req.body.status === 'solved') {
      await updateStreak(req.user._id);
      await markPlanTaskDone(req.user._id, problem.title, 'solve');
    }

    res.json({ success: true, data: problem });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// DELETE /api/problems/:id
const deleteProblem = async (req, res) => {
  try {
    const problem = await Problem.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    if (!problem) return res.status(404).json({ success: false, message: 'Problem not found' });
    res.json({ success: true, message: 'Problem deleted' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// GET /api/problems/revisions
const getRevisions = async (req, res) => {
  try {
    const today = new Date();
    const problems = await Problem.find({
      user: req.user._id,
      needsRevision: true,
      nextRevisionDate: { $lte: today },
    }).sort({ nextRevisionDate: 1 });
    res.json({ success: true, data: problems, count: problems.length });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// POST /api/problems/:id/revise
const markRevised = async (req, res) => {
  try {
    const problem = await Problem.findOne({ _id: req.params.id, user: req.user._id });
    if (!problem) return res.status(404).json({ success: false, message: 'Problem not found' });

    problem.revisionCount += 1;
    problem.lastRevised = new Date();
    const { nextRevisionDate, revisionEase } = calculateNextRevision(problem);
    problem.nextRevisionDate = nextRevisionDate;
    problem.revisionEase = revisionEase;
    await problem.save();

    // Update streak + mark revision task in today's plan
    await updateStreak(req.user._id);
    await markPlanTaskDone(req.user._id, problem.title, 'revise');

    res.json({ success: true, data: problem, nextRevisionDate });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// GET /api/problems/stats
const getStats = async (req, res) => {
  try {
    const userId = req.user._id;
    const problems = await Problem.find({ user: userId, status: { $in: ['solved', 'mastered'] } });

    const today = new Date(); today.setHours(0, 0, 0, 0);
    const weekAgo = new Date(); weekAgo.setDate(weekAgo.getDate() - 7);
    const monthAgo = new Date(); monthAgo.setDate(monthAgo.getDate() - 30);

    const todaySolved = problems.filter(p => new Date(p.solvedAt) >= today).length;
    const weekSolved = problems.filter(p => new Date(p.solvedAt) >= weekAgo).length;

    const byDifficulty = { Easy: 0, Medium: 0, Hard: 0 };
    const byPlatform = {};
    const byTopic = {};

    problems.forEach(p => {
      if (byDifficulty[p.difficulty] !== undefined) byDifficulty[p.difficulty]++;
      byPlatform[p.platform] = (byPlatform[p.platform] || 0) + 1;
      (p.topics || []).forEach(t => { byTopic[t] = (byTopic[t] || 0) + 1; });
    });

    // Heatmap — last 365 days
    const activityMap = {};
    problems.forEach(p => {
      const dateStr = new Date(p.solvedAt).toISOString().split('T')[0];
      activityMap[dateStr] = (activityMap[dateStr] || 0) + 1;
    });
    const heatmapData = Object.entries(activityMap).map(([date, count]) => ({ date, count }));

    // Weekly chart — last 7 days
    const weeklyData = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date(); d.setDate(d.getDate() - i); d.setHours(0, 0, 0, 0);
      const next = new Date(d); next.setDate(next.getDate() + 1);
      weeklyData.push({
        day: d.toLocaleDateString('en-US', { weekday: 'short' }),
        count: problems.filter(p => new Date(p.solvedAt) >= d && new Date(p.solvedAt) < next).length,
      });
    }

    res.json({
      success: true,
      data: { total: problems.length, todaySolved, weekSolved, byDifficulty, byPlatform, byTopic, heatmapData, weeklyData },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { getProblems, addProblem, updateProblem, deleteProblem, getRevisions, markRevised, getStats };
