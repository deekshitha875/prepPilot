const express = require('express');
const router = express.Router();
const { getCareerGoal, saveCareerGoal } = require('../controllers/careerGoalController');
const { protect } = require('../middleware/auth');

router.use(protect);
router.get('/', getCareerGoal);
router.post('/', saveCareerGoal);

module.exports = router;
