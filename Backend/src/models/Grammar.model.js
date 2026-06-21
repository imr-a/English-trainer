import mongoose from 'mongoose';

const grammarTopicSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  category: {
    type: String,
    enum: [
      'parts-of-speech',
      'tenses',
      'voice',
      'speech',
      'articles',
      'prepositions',
      'conjunctions'
    ],
    required: true
  },
  level: {
    type: String,
    enum: ['beginner', 'intermediate', 'advanced'],
    required: true
  },
  description: String,
  content: {
    explanation: String,
    rules: [String],
    examples: [{
      sentence: String,
      explanation: String
    }]
  },
  exercises: [{
    question: String,
    options: [String],
    correctAnswer: Number,
    explanation: String
  }],
  order: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true
});

const grammarProgressSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  topic: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'GrammarTopic',
    required: true
  },
  completed: {
    type: Boolean,
    default: false
  },
  score: {
    type: Number,
    default: 0
  },
  attempts: {
    type: Number,
    default: 0
  },
  lastAttempt: Date
}, {
  timestamps: true
});

export const GrammarTopic = mongoose.model('GrammarTopic', grammarTopicSchema);
export const GrammarProgress = mongoose.model('GrammarProgress', grammarProgressSchema);