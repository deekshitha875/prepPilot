const CareerGoal = require('../models/CareerGoal');

// GET /api/career
const getCareerGoal = async (req, res) => {
  try {
    const goal = await CareerGoal.findOne({ user: req.user._id });
    res.json({ success: true, data: goal });
  } catch (e) {
    res.status(500).json({ success: false, message: e.message });
  }
};

// POST /api/career
const saveCareerGoal = async (req, res) => {
  try {
    const { roles, primaryRole, targetCompanies, placementDate, studyHoursPerDay, experienceLevel, currentYear } = req.body;
    const goal = await CareerGoal.findOneAndUpdate(
      { user: req.user._id },
      { user: req.user._id, roles, primaryRole, targetCompanies, placementDate, studyHoursPerDay, experienceLevel, currentYear, completedSetup: true },
      { upsert: true, new: true }
    );
    res.json({ success: true, data: goal });
  } catch (e) {
    res.status(500).json({ success: false, message: e.message });
  }
};

module.exports = { getCareerGoal, saveCareerGoal };
