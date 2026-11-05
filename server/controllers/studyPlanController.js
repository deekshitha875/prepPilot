const StudyPlan = require('../models/StudyPlan');
const Problem = require('../models/Problem');
const User = require('../models/User');
const { calculateTopicPerformance, detectWeakTopics, generateDailyPlan } = require('../services/intelligenceEngine');

// @desc    Get today's study plan (generate if not exists)
// @route   GET /api/study-plan/today
const getTodayPlan = async (req, res) => {
  try {
    const today = new Date(); today.setHours(0, 0, 0, 0);
    let plan = await StudyPlan.findOne({ user: req.user._id, date: today });

    if (!plan) {
      // Generate new plan
      const [user, problems] = await Promise.all([
        User.findById(req.user._id),
        Problem.find({ user: req.user._id, status: 'solved' }),
      ]);

      const topicPerf = calculateTopicPerformance(problems);
      const weakTopics = detectWeakTopics(topicPerf);
      const dueRevisions = await Problem.find({
        user: req.user._id,
        needsRevision: true,
        nextRevisionDate: { $lte: new Date() },
      }).limit(3);

      const tasks = generateDailyPlan(user, weakTopics, dueRevisions, problems);

      plan = await StudyPlan.create({
        user: req.user._id,
        date: today,
        tasks,
        totalTasks: tasks.length,
        generatedBy: 'system',
      });
    }

    res.json({ success: true, data: plan });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Update task completion
// @route   PUT /api/study-plan/:id/tasks/:taskId
const updateTask = async (req, res) => {
  try {
    const { isCompleted, completedCount } = req.body;
    const plan = await StudyPlan.findOne({ _id: req.params.id, user: req.user._id });
    if (!plan) return res.status(404).json({ success: false, message: 'Plan not found' });

    const task = plan.tasks.id(req.params.taskId);
    if (!task) return res.status(404).json({ success: false, message: 'Task not found' });

    task.isCompleted = isCompleted;
    if (completedCount !== undefined) task.completedCount = completedCount;

    plan.completedTasks = plan.tasks.filter(t => t.isCompleted).length;
    plan.completionRate = Math.round((plan.completedTasks / plan.totalTasks) * 100);
    await plan.save();

    res.json({ success: true, data: plan });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get plan history
// @route   GET /api/study-plan/history
const getPlanHistory = async (req, res) => {
  try {
    const plans = await StudyPlan.find({ user: req.user._id })
      .sort({ date: -1 }).limit(30);
    res.json({ success: true, data: plans });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { getTodayPlan, updateTask, getPlanHistory };
