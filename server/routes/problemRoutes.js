const express = require('express');
const router = express.Router();
const { getProblems, addProblem, updateProblem, deleteProblem, getRevisions, markRevised, getStats } = require('../controllers/problemController');
const { protect } = require('../middleware/auth');

router.use(protect);
router.get('/stats', getStats);
router.get('/revisions', getRevisions);
router.get('/', getProblems);
router.post('/', addProblem);
router.put('/:id', updateProblem);
router.delete('/:id', deleteProblem);
router.post('/:id/revise', markRevised);

module.exports = router;
