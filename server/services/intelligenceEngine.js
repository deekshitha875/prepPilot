/**
 * PrepPilot Intelligence Engine
 * Handles: performance scoring, weakness detection, revision scheduling, readiness scoring
 */

const TOPIC_WEIGHTS = {
  'Arrays': 1.0, 'Strings': 1.0, 'Linked List': 1.1, 'Stack': 0.9, 'Queue': 0.9,
  'Trees': 1.2, 'Binary Search Tree': 1.2, 'Graphs': 1.5, 'Dynamic Programming': 1.8,
  'Recursion': 1.1, 'Backtracking': 1.4, 'Greedy': 1.2, 'Binary Search': 1.0,
  'Hashing': 1.0, 'Heap': 1.3, 'Trie': 1.4, 'Segment Tree': 1.5, 'Math': 0.8,
  'Bit Manipulation': 1.1, 'Two Pointers': 0.9, 'Sliding Window': 0.9,
};

const DIFFICULTY_SCORES = { Easy: 1, Basic: 1, School: 0.8, Medium: 2.5, Hard: 4 };
const PLACEMENT_IMPORTANCE = {
  'Arrays': 95, 'Strings': 90, 'Dynamic Programming': 88, 'Trees': 87,
  'Graphs': 85, 'Linked List': 82, 'Binary Search': 80, 'Recursion': 78,
  'Hashing': 85, 'Stack': 75, 'Queue': 70, 'Heap': 72, 'Greedy': 70,
  'Backtracking': 65, 'Trie': 60, 'Bit Manipulation': 55,
};

/**
 * Calculate topic-wise performance score (0-100)
 * Considers: difficulty, hints used, time taken, accuracy, revision performance
 */
function calculateTopicPerformance(problems) {
  const topicStats = {};

  problems.forEach(p => {
    const topics = p.topics || ['Uncategorized'];
    topics.forEach(topic => {
      if (!topicStats[topic]) {
        topicStats[topic] = { solved: 0, totalScore: 0, maxScore: 0, problems: [] };
      }

      const diffScore = DIFFICULTY_SCORES[p.difficulty] || 1;
      const weight = TOPIC_WEIGHTS[topic] || 1.0;

      // Base score from difficulty
      let score = diffScore * weight * 10;

      // Deduct for hints used (up to 30% penalty)
      const hintPenalty = Math.min((p.hintsUsed || 0) * 0.1, 0.3);
      score *= (1 - hintPenalty);

      // Bonus for solving without help
      if (p.solvedWithoutHelp) score *= 1.15;

      // Time bonus/penalty (if timeTaken exists)
      if (p.timeTaken) {
        const expectedTime = p.difficulty === 'Easy' ? 15 : p.difficulty === 'Medium' ? 30 : 50;
        if (p.timeTaken < expectedTime) score *= 1.1; // faster than expected
        else if (p.timeTaken > expectedTime * 2) score *= 0.85; // much slower
      }

      // Revision bonus
      if (p.revisionCount > 0) score *= 1.05;

      topicStats[topic].solved += 1;
      topicStats[topic].totalScore += score;
      topicStats[topic].maxScore += diffScore * weight * 10 * 1.15; // max possible
      topicStats[topic].problems.push(p);
    });
  });

  // Normalize to 0-100
  const result = {};
  Object.entries(topicStats).forEach(([topic, stats]) => {
    const rawPerformance = stats.maxScore > 0 ? (stats.totalScore / stats.maxScore) * 100 : 0;
    // Volume bonus — more solved = more confidence (up to 10% bonus)
    const volumeBonus = Math.min(stats.solved * 1.5, 10);
    result[topic] = {
      performance: Math.min(Math.round(rawPerformance + volumeBonus), 100),
      solved: stats.solved,
      importance: PLACEMENT_IMPORTANCE[topic] || 50,
    };
  });

  return result;
}

/**
 * Identify weak topics that need attention
 */
function detectWeakTopics(topicPerformance) {
  const weak = [];
  Object.entries(topicPerformance).forEach(([topic, data]) => {
    if (data.performance < 60) {
      weak.push({
        topic,
        performance: data.performance,
        importance: data.importance || 50,
        priority: data.importance * (1 - data.performance / 100), // higher = needs more attention
        recommendation: getRecommendation(topic, data.performance),
      });
    }
  });
  return weak.sort((a, b) => b.priority - a.priority);
}

/**
 * Generate topic-specific recommendation
 */
function getRecommendation(topic, performance) {
  if (performance < 30) return `Critical: Start ${topic} from basics. Solve 5 Easy problems first.`;
  if (performance < 50) return `Weak: Practice 3-4 ${topic} Medium problems. Focus on patterns.`;
  if (performance < 60) return `Improving: Attempt 2 Hard ${topic} problems to solidify understanding.`;
  return `Good progress on ${topic}. Keep practicing.`;
}

/**
 * SM-2 Spaced Repetition Algorithm
 * Returns next review date and updated ease factor
 */
function calculateNextRevision(problem) {
  const { revisionCount = 0, revisionEase = 2.5, lastRevised } = problem;

  let interval;
  if (revisionCount === 0) interval = 1;
  else if (revisionCount === 1) interval = 3;
  else interval = Math.round((revisionCount - 1) * revisionEase);

  // Adjust ease factor based on difficulty
  let ease = revisionEase;
  const difficultyPenalty = problem.difficulty === 'Hard' ? 0.1 : 0;
  ease = Math.max(1.3, ease - difficultyPenalty);

  const nextDate = new Date();
  nextDate.setDate(nextDate.getDate() + interval);

  return { nextRevisionDate: nextDate, revisionEase: ease, interval };
}

/**
 * Calculate overall placement readiness score (0-100)
 */
function calculateReadinessScore(user, problems, assessments) {
  let score = 0;
  const breakdown = {};

  // 1. Problem solving volume (20 points)
  const solved = problems.filter(p => p.status === 'solved').length;
  const volumeScore = Math.min((solved / 150) * 20, 20);
  breakdown.volume = Math.round(volumeScore);
  score += volumeScore;

  // 2. Difficulty distribution (20 points)
  const easy = problems.filter(p => p.difficulty === 'Easy').length;
  const medium = problems.filter(p => p.difficulty === 'Medium').length;
  const hard = problems.filter(p => p.difficulty === 'Hard').length;
  const diffScore = Math.min((easy * 0.5 + medium * 1.5 + hard * 3) / 10, 20);
  breakdown.difficulty = Math.round(diffScore);
  score += diffScore;

  // 3. Topic coverage (25 points)
  const topicPerf = calculateTopicPerformance(problems);
  const coveredTopics = Object.keys(topicPerf).length;
  const importantTopics = Object.keys(PLACEMENT_IMPORTANCE).length;
  const coverageScore = Math.min((coveredTopics / importantTopics) * 25, 25);
  breakdown.coverage = Math.round(coverageScore);
  score += coverageScore;

  // 4. Consistency / streak (15 points)
  const streakScore = Math.min((user.currentStreak || 0) * 1.5, 15);
  breakdown.consistency = Math.round(streakScore);
  score += streakScore;

  // 5. Assessment performance (20 points)
  if (assessments && assessments.length > 0) {
    const avgAccuracy = assessments.reduce((sum, a) => sum + (a.accuracy || 0), 0) / assessments.length;
    const assessScore = (avgAccuracy / 100) * 20;
    breakdown.assessments = Math.round(assessScore);
    score += assessScore;
  } else {
    breakdown.assessments = 0;
  }

  return { score: Math.round(Math.min(score, 100)), breakdown };
}

/**
 * Generate personalized daily study plan
 */
function generateDailyPlan(user, weakTopics, dueRevisions, recentProblems) {
  const tasks = [];
  const dailyGoal = user.dailyGoal || 3;

  // 1. Revision tasks (highest priority)
  const revisionTasks = dueRevisions.slice(0, 2).map(p => ({
    type: 'revise',
    description: `Revise: ${p.title}`,
    topic: p.topics?.[0] || 'General',
    targetCount: 1,
    problemIds: [p._id],
    difficulty: p.difficulty,
  }));
  tasks.push(...revisionTasks);

  // 2. Weak topic practice
  if (weakTopics.length > 0 && tasks.length < dailyGoal) {
    const topWeakTopic = weakTopics[0];
    tasks.push({
      type: 'solve',
      description: `Practice ${topWeakTopic.topic}: Solve ${Math.min(2, dailyGoal - tasks.length)} problems`,
      topic: topWeakTopic.topic,
      targetCount: Math.min(2, dailyGoal - tasks.length),
      difficulty: topWeakTopic.performance < 40 ? 'Easy' : 'Medium',
    });
  }

  // 3. Fill remaining with general solving
  if (tasks.length < dailyGoal) {
    tasks.push({
      type: 'solve',
      description: `Solve ${dailyGoal - tasks.length} new problems`,
      targetCount: dailyGoal - tasks.length,
      difficulty: 'Medium',
    });
  }

  // 4. If placement date is set, add subject study tasks
  if (user.placementDate) {
    const daysLeft = Math.ceil((new Date(user.placementDate) - new Date()) / (1000 * 60 * 60 * 24));
    if (daysLeft <= 30) {
      tasks.push({
        type: 'topic',
        description: `Study DBMS: ${daysLeft} days to placement!`,
        topic: 'DBMS',
        targetCount: 1,
      });
    }
  }

  return tasks;
}

module.exports = {
  calculateTopicPerformance,
  detectWeakTopics,
  calculateNextRevision,
  calculateReadinessScore,
  generateDailyPlan,
};
