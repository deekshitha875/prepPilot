const User = require('../models/User');
const Problem = require('../models/Problem');
const { fetchLeetCodeStats, fetchLeetCodeSubmissions } = require('../services/platforms/leetcode');
const { fetchCodeforcesStats, fetchCodeforcesSubmissions } = require('../services/platforms/codeforces');

// @desc    Connect a platform
// @route   POST /api/platforms/connect
const connectPlatform = async (req, res) => {
  try {
    const { platform, username } = req.body;
    const validPlatforms = ['leetcode', 'codeforces', 'hackerrank', 'gfg'];
    if (!validPlatforms.includes(platform)) {
      return res.status(400).json({ success: false, message: 'Invalid platform' });
    }

    // Verify the username exists on the platform
    let verifyResult;
    if (platform === 'leetcode') verifyResult = await fetchLeetCodeStats(username);
    else if (platform === 'codeforces') verifyResult = await fetchCodeforcesStats(username);
    else verifyResult = { success: true }; // manual verify for others

    if (!verifyResult.success) {
      return res.status(400).json({ success: false, message: `Username not found on ${platform}` });
    }

    const updateField = {};
    updateField[`platforms.${platform}.username`] = username;
    updateField[`platforms.${platform}.connected`] = true;
    updateField[`platforms.${platform}.lastSync`] = new Date();

    const user = await User.findByIdAndUpdate(req.user._id, updateField, { new: true }).select('-password');
    res.json({ success: true, user, platformData: verifyResult.data });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Sync platform data
// @route   POST /api/platforms/sync/:platform
const syncPlatform = async (req, res) => {
  try {
    const { platform } = req.params;
    const user = await User.findById(req.user._id);
    const platformData = user.platforms[platform];

    if (!platformData?.connected) {
      return res.status(400).json({ success: false, message: `${platform} not connected` });
    }

    let submissions = [];
    if (platform === 'leetcode') {
      const result = await fetchLeetCodeSubmissions(platformData.username, 50);
      if (result.success) submissions = result.data;
    } else if (platform === 'codeforces') {
      const result = await fetchCodeforcesSubmissions(platformData.username, 50);
      if (result.success) submissions = result.data;
    }

    // Bulk insert new problems (avoid duplicates)
    let newCount = 0;
    for (const sub of submissions) {
      const exists = await Problem.findOne({
        user: req.user._id,
        platform,
        title: sub.title,
      });
      if (!exists) {
        await Problem.create({
          user: req.user._id,
          title: sub.title,
          platform,
          url: sub.url,
          difficulty: sub.difficulty || 'Medium',
          topics: sub.topics || [],
          status: 'solved',
          solvedAt: sub.timestamp,
          needsRevision: true,
          nextRevisionDate: new Date(Date.now() + 24 * 60 * 60 * 1000),
        });
        newCount++;
      }
    }

    // Update last sync time
    await User.findByIdAndUpdate(req.user._id, {
      [`platforms.${platform}.lastSync`]: new Date(),
    });

    res.json({ success: true, message: `Synced ${newCount} new problems from ${platform}`, newCount });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get platform stats
// @route   GET /api/platforms/stats
const getPlatformStats = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    const stats = {};

    if (user.platforms.leetcode?.connected) {
      const result = await fetchLeetCodeStats(user.platforms.leetcode.username);
      if (result.success) stats.leetcode = result.data;
    }
    if (user.platforms.codeforces?.connected) {
      const result = await fetchCodeforcesStats(user.platforms.codeforces.username);
      if (result.success) stats.codeforces = result.data;
    }

    res.json({ success: true, data: stats });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Disconnect a platform
// @route   DELETE /api/platforms/:platform
const disconnectPlatform = async (req, res) => {
  try {
    const { platform } = req.params;
    const updateField = {};
    updateField[`platforms.${platform}.connected`] = false;
    updateField[`platforms.${platform}.username`] = '';
    await User.findByIdAndUpdate(req.user._id, updateField);
    res.json({ success: true, message: `${platform} disconnected` });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { connectPlatform, syncPlatform, getPlatformStats, disconnectPlatform };
