const express = require('express');
const router = express.Router();
const { getTodayPlan, updateTask, getPlanHistory } = require('../controllers/studyPlanController');
const { protect } = require('../middleware/auth');

router.use(protect);
router.get('/today', getTodayPlan);
router.get('/history', getPlanHistory);
router.put('/:id/tasks/:taskId', updateTask);

module.exports = router;
