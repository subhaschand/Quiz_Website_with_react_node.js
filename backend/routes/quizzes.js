const express = require('express');
const router = express.Router();

const Quiz = require('../models/Quiz');
const auth = require('../middleware/auth');

// Create quiz (protected)
router.post('/', auth, async (req, res) => {
  try {
    const { title, description, questions, public: isPublic } = req.body;
    // Debug: log incoming payload (trim large bodies)
    try { console.log('Create quiz payload:', JSON.stringify({ title, description, questions }, null, 2).slice(0, 2000)) } catch(e){}
    const quiz = new Quiz({ title, description, questions, author: req.user.id, public: isPublic });
    await quiz.save();
    res.json(quiz);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// List public quizzes
router.get('/', async (req, res) => {
  try {
    const quizzes = await Quiz.find({ public: true }).select('-questions.correctIndex');
    res.json(quizzes);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get quiz by id (include correct answers)
router.get('/:id', async (req, res) => {
  try {
    const quiz = await Quiz.findById(req.params.id);
    if (!quiz) return res.status(404).json({ message: 'Quiz not found' });
    res.json(quiz);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
