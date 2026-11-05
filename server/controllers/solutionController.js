const Solution = require('../models/Solution');
const Problem = require('../models/Problem');

const getSolutions = async (req, res) => {
  try {
    const { search, tag, page = 1, limit = 12 } = req.query;
    const filter = { user: req.user._id };
    if (search) filter.title = { $regex: search, $options: 'i' };
    if (tag) filter.tags = tag;

    const total = await Solution.countDocuments(filter);
    const solutions = await Solution.find(filter)
      .populate('problem', 'title platform difficulty topics')
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(parseInt(limit));

    res.json({ success: true, data: solutions, total });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const getSolution = async (req, res) => {
  try {
    const solution = await Solution.findOne({ _id: req.params.id, user: req.user._id })
      .populate('problem');
    if (!solution) return res.status(404).json({ success: false, message: 'Solution not found' });
    res.json({ success: true, data: solution });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const createSolution = async (req, res) => {
  try {
    const solution = await Solution.create({ ...req.body, user: req.user._id });
    // Mark problem as having a solution
    if (req.body.problem) {
      await Problem.findByIdAndUpdate(req.body.problem, { hasSolution: true });
    }
    res.status(201).json({ success: true, data: solution });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const updateSolution = async (req, res) => {
  try {
    const solution = await Solution.findOneAndUpdate(
      { _id: req.params.id, user: req.user._id },
      req.body,
      { new: true }
    );
    if (!solution) return res.status(404).json({ success: false, message: 'Solution not found' });
    res.json({ success: true, data: solution });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const deleteSolution = async (req, res) => {
  try {
    await Solution.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    res.json({ success: true, message: 'Solution deleted' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { getSolutions, getSolution, createSolution, updateSolution, deleteSolution };
