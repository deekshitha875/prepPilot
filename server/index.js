require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const cookieParser = require('cookie-parser');
const rateLimit = require('express-rate-limit');
const connectDB = require('./config/db');

const app = express();

connectDB();

app.use(helmet());
app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:5173',
  credentials: true, // allow cookies to be sent cross-origin
}));
app.use(express.json({ limit: '10mb' }));
app.use(cookieParser()); // parse cookies
app.use(morgan('dev'));

// Rate limiting
const limiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 100 });
app.use('/api/', limiter);

// Routes
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/career', require('./routes/careerGoalRoutes'));
app.use('/api/problems', require('./routes/problemRoutes'));
app.use('/api/roadmap-progress', require('./routes/roadmapProgressRoutes'));
app.use('/api/platforms', require('./routes/platformRoutes'));
app.use('/api/performance', require('./routes/performanceRoutes'));
app.use('/api/solutions', require('./routes/solutionRoutes'));
app.use('/api/assessments', require('./routes/assessmentRoutes'));
app.use('/api/study-plan', require('./routes/studyPlanRoutes'));

// Health check
app.get('/api/health', (req, res) => res.json({ status: 'PrepPilot API running 🚀' }));

// 404 handler
app.use((req, res) => res.status(404).json({ success: false, message: 'Route not found' }));

// Global error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ success: false, message: err.message || 'Internal server error' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 PrepPilot server running on port ${PORT}`));
