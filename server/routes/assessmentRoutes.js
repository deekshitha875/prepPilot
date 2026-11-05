const express = require('express');
const router = express.Router();
const { generateAssessment, submitAssessment, getAssessments } = require('../controllers/assessmentController');
const { protect } = require('../middleware/auth');

router.use(protect);
router.get('/', getAssessments);
router.post('/generate', generateAssessment);
router.post('/:id/submit', submitAssessment);

module.exports = router;
