const mongoose = require('mongoose');

const questionSchema = new mongoose.Schema({
  subject: { type: String, required: true }, // DSA, DBMS, OS, CN, OOP, Aptitude
  topic: { type: String },
  question: { type: String, required: true },
  options: [{ type: String }],
  correctAnswer: { type: Number }, // index of correct option
  explanation: { type: String },
  difficulty: { type: String, enum: ['Easy', 'Medium', 'Hard'] },
  marks: { type: Number, default: 1 },
});

const userAnswerSchema = new mongoose.Schema({
  questionId: { type: mongoose.Schema.Types.ObjectId },
  selectedAnswer: { type: Number },
  isCorrect: { type: Boolean },
  timeTaken: { type: Number }, // seconds
});

const assessmentSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  title: { type: String, default: 'Placement Readiness Assessment' },
  type: { type: String, enum: ['full', 'topic', 'quick'], default: 'full' },
  subjects: [{ type: String }],

  questions: [questionSchema],
  userAnswers: [userAnswerSchema],

  totalQuestions: { type: Number },
  attempted: { type: Number, default: 0 },
  correct: { type: Number, default: 0 },
  score: { type: Number, default: 0 },
  accuracy: { type: Number, default: 0 },
  timeTaken: { type: Number }, // total seconds
  timeLimit: { type: Number, default: 3600 }, // seconds

  subjectWise: [{
    subject: String,
    total: Number,
    correct: Number,
    accuracy: Number,
  }],

  readinessScore: { type: Number }, // 0-100
  status: { type: String, enum: ['pending', 'in_progress', 'completed'], default: 'pending' },
  startedAt: { type: Date },
  completedAt: { type: Date },
}, { timestamps: true });

module.exports = mongoose.model('Assessment', assessmentSchema);
