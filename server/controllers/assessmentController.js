const Assessment = require('../models/Assessment');

// Question bank
const QUESTION_BANK = require('../utils/questionBank');

// @desc    Generate a new assessment
// @route   POST /api/assessments/generate
const generateAssessment = async (req, res) => {
  try {
    const { subjects = ['DSA', 'DBMS', 'OS', 'CN', 'OOP', 'Aptitude'], questionCount = 30 } = req.body;
    const questions = [];

    const perSubject = Math.floor(questionCount / subjects.length);

    subjects.forEach(subject => {
      const subjectQs = QUESTION_BANK.filter(q => q.subject === subject);
      const shuffled = subjectQs.sort(() => Math.random() - 0.5);
      questions.push(...shuffled.slice(0, perSubject));
    });

    // Shuffle all questions
    const finalQuestions = questions.sort(() => Math.random() - 0.5);

    const assessment = await Assessment.create({
      user: req.user._id,
      questions: finalQuestions,
      totalQuestions: finalQuestions.length,
      subjects,
      timeLimit: finalQuestions.length * 90, // 90 seconds per question
      status: 'pending',
    });

    // Don't send correct answers to client
    const safeAssessment = {
      ...assessment.toObject(),
      questions: assessment.questions.map(q => ({
        _id: q._id,
        subject: q.subject,
        topic: q.topic,
        question: q.question,
        options: q.options,
        difficulty: q.difficulty,
        marks: q.marks,
      })),
    };

    res.status(201).json({ success: true, data: safeAssessment });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Submit assessment answers
// @route   POST /api/assessments/:id/submit
const submitAssessment = async (req, res) => {
  try {
    const { answers, timeTaken } = req.body;
    const assessment = await Assessment.findOne({ _id: req.params.id, user: req.user._id });
    if (!assessment) return res.status(404).json({ success: false, message: 'Assessment not found' });

    let correct = 0;
    const userAnswers = [];
    const subjectMap = {};

    assessment.questions.forEach((q, idx) => {
      const userAnswer = answers[idx];
      const isCorrect = userAnswer === q.correctAnswer;
      if (isCorrect) correct++;

      userAnswers.push({ questionId: q._id, selectedAnswer: userAnswer, isCorrect, timeTaken: 0 });

      if (!subjectMap[q.subject]) subjectMap[q.subject] = { total: 0, correct: 0 };
      subjectMap[q.subject].total++;
      if (isCorrect) subjectMap[q.subject].correct++;
    });

    const score = Math.round((correct / assessment.totalQuestions) * 100);
    const accuracy = score;

    const subjectWise = Object.entries(subjectMap).map(([subject, data]) => ({
      subject,
      total: data.total,
      correct: data.correct,
      accuracy: Math.round((data.correct / data.total) * 100),
    }));

    // Calculate readiness score from this assessment
    const readinessScore = Math.min(
      Math.round(score * 0.7 + (timeTaken < assessment.timeLimit ? 15 : 5) + correct * 0.3),
      100
    );

    assessment.userAnswers = userAnswers;
    assessment.correct = correct;
    assessment.attempted = answers.filter(a => a !== null && a !== undefined).length;
    assessment.score = score;
    assessment.accuracy = accuracy;
    assessment.timeTaken = timeTaken;
    assessment.subjectWise = subjectWise;
    assessment.readinessScore = readinessScore;
    assessment.status = 'completed';
    assessment.completedAt = new Date();

    await assessment.save();

    res.json({
      success: true,
      data: {
        score,
        accuracy,
        correct,
        total: assessment.totalQuestions,
        attempted: assessment.attempted,
        timeTaken,
        subjectWise,
        readinessScore,
        questions: assessment.questions, // now safe to send with answers
        userAnswers,
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get assessment history
// @route   GET /api/assessments
const getAssessments = async (req, res) => {
  try {
    const assessments = await Assessment.find({ user: req.user._id, status: 'completed' })
      .select('-questions -userAnswers')
      .sort({ completedAt: -1 });
    res.json({ success: true, data: assessments });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { generateAssessment, submitAssessment, getAssessments };
