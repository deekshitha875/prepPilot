const express = require('express');
const router = express.Router();
const { getSolutions, getSolution, createSolution, updateSolution, deleteSolution } = require('../controllers/solutionController');
const { protect } = require('../middleware/auth');

router.use(protect);
router.get('/', getSolutions);
router.get('/:id', getSolution);
router.post('/', createSolution);
router.put('/:id', updateSolution);
router.delete('/:id', deleteSolution);

module.exports = router;
