const mongoose = require('mongoose');

const questionSchema = new mongoose.Schema({
  question: String,
  userAnswer: String,
  score: Number,
  feedback: String,
  modelAnswer: String
});

const sessionSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  topic: {
    type: String,
    enum: ['OOP', 'DSA', 'Operating Systems', 'DBMS'],
    required: true
  },
  difficulty: {
    type: String,
    enum: ['Easy', 'Medium', 'Hard'],
    required: true
  },
  questions: [questionSchema],
  averageScore: {
    type: Number,
    default: 0
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Session', sessionSchema);