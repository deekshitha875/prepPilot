const express = require('express');
const router = express.Router();
const { getProgress, toggleProblem, getStats } = require('../controllers/roadmapProgressController');
const { protect } = require('../middleware/auth');

router.use(protect);
router.get('/:role',          getProgress);
router.post('/:role/toggle',  toggleProblem);
router.get('/:role/stats',    getStats);

module.exports = router;
