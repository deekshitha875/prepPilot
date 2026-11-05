const Problem = require('../models/Problem');
const Assessment = require('../models/Assessment');
const User = require('../models/User');
const {
  calculateTopicPerformance,
  detectWeakTopics,
  calculateReadinessScore,
} = require('../services/intelligenceEngine');

// @desc    Get full performance analysis
// @route   GET /api/performance
const getPerformance = async (req, res) => {
  try {
    const userId = req.user._id;
    const [problems, assessments, user] = await Promise.all([
      Problem.find({ user: userId, status: 'solved' }),
      Assessment.find({ user: userId, status: 'completed' }),
      User.findById(userId),
    ]);

    const topicPerformance = calculateTopicPerformance(problems);
    const weakTopics = detectWeakTopics(topicPerformance);
    const { score: readinessScore, breakdown } = calculateReadinessScore(user, problems, assessments);

    // Platform breakdown
    const platformBreakdown = {};
    problems.forEach(p => {
      if (!platformBreakdown[p.platform]) {
        platformBreakdown[p.platform] = { total: 0, easy: 0, medium: 0, hard: 0 };
      }
      platformBreakdown[p.platform].total++;
      const diff = p.difficulty.toLowerCase();
      if (platformBreakdown[p.platform][diff] !== undefined) platformBreakdown[p.platform][diff]++;
    });

    // Difficulty curve over time (last 30 days)
    const thirtyDaysAgo = new Date(); thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
    const recentProblems = problems.filter(p => new Date(p.solvedAt) >= thirtyDaysAgo);
    const difficultyCurve = { Easy: 0, Medium: 0, Hard: 0 };
    recentProblems.forEach(p => { if (difficultyCurve[p.difficulty] !== undefined) difficultyCurve[p.difficulty]++; });

    // Recommendations based on weak topics + placement date
    const recommendations = weakTopics.slice(0, 3).map(w => ({
      topic: w.topic,
      performance: w.performance,
      message: w.recommendation,
      priority: w.priority > 50 ? 'high' : w.priority > 25 ? 'medium' : 'low',
    }));

    if (user.placementDate) {
      const daysLeft = Math.ceil((new Date(user.placementDate) - new Date()) / (1000 * 60 * 60 * 24));
      if (daysLeft > 0 && daysLeft <= 60) {
        recommendations.unshift({
          topic: 'Placement Countdown',
          message: `${daysLeft} days to your placement. Focus on: ${weakTopics.slice(0, 2).map(w => w.topic).join(', ')}`,
          priority: 'urgent',
        });
      }
    }

    res.json({
      success: true,
      data: {
        topicPerformance,
        weakTopics,
        readinessScore,
        readinessBreakdown: breakdown,
        platformBreakdown,
        difficultyCurve,
        recommendations,
        totalProblems: problems.length,
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { getPerformance };
