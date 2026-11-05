const User = require('../models/User');
const generateToken = require('../utils/generateToken');

const COOKIE_OPTIONS = {
  httpOnly: true,          // JS cannot read this cookie — XSS protection
  secure: process.env.NODE_ENV === 'production', // HTTPS only in production
  sameSite: 'strict',      // CSRF protection
  maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
};

// @desc    Register user
// @route   POST /api/auth/register
const register = async (req, res) => {
  try {
    const { name, email, password, college } = req.body;
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ success: false, message: 'Email already registered' });
    }
    const user = await User.create({ name, email, password, college });
    const token = generateToken(user._id);

    // Set HttpOnly cookie + still send token in body (frontend uses body for Zustand store)
    res.cookie('pp_token', token, COOKIE_OPTIONS);

    res.status(201).json({
      success: true,
      token, // also in body for Zustand store initialization
      user: { _id: user._id, name: user.name, email: user.email, college: user.college, platforms: user.platforms, currentStreak: 0, longestStreak: 0 },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Login user
// @route   POST /api/auth/login
const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user || !(await user.comparePassword(password))) {
      return res.status(401).json({ success: false, message: 'Invalid email or password' });
    }
    const token = generateToken(user._id);

    // Set HttpOnly cookie
    res.cookie('pp_token', token, COOKIE_OPTIONS);

    res.json({
      success: true,
      token, // also in body for Zustand store
      user: { _id: user._id, name: user.name, email: user.email, college: user.college, platforms: user.platforms, currentStreak: user.currentStreak, longestStreak: user.longestStreak },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get current user
// @route   GET /api/auth/me
const getMe = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select('-password');
    res.json({ success: true, user });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Update profile
// @route   PUT /api/auth/profile
const updateProfile = async (req, res) => {
  try {
    const { name, college, targetCompanies, placementDate, dailyGoal, weeklyGoal, notifications } = req.body;
    const user = await User.findByIdAndUpdate(
      req.user._id,
      { name, college, targetCompanies, placementDate, dailyGoal, weeklyGoal, notifications },
      { new: true, runValidators: true }
    ).select('-password');
    res.json({ success: true, user });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Logout — clear cookie
// @route   POST /api/auth/logout
const logout = async (req, res) => {
  res.clearCookie('pp_token');
  res.json({ success: true, message: 'Logged out' });
};

module.exports = { register, login, getMe, updateProfile, logout };
