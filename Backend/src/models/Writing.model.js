import mongoose from 'mongoose';

const writingSubmissionSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  type: {
    type: String,
    enum: ['essay', 'email', 'resume', 'letter', 'article', 'creative'],
    required: true
  },
  title: String,
  content: {
    type: String,
    required: true
  },
  prompt: String,
  corrections: [{
    original: String,
    corrected: String,
    type: String, // grammar, spelling, style, punctuation
    explanation: String,
    position: {
      start: Number,
      end: Number
    }
  }],
  analysis: {
    wordCount: Number,
    sentenceCount: Number,
    paragraphCount: Number,
    readabilityScore: Number,
    grammarScore: Number,
    vocabularyScore: Number,
    coherenceScore: Number,
    overallScore: Number
  },
  suggestions: [String],
  improvedVersion: String,
  feedback: String
}, {
  timestamps: true
});

writingSubmissionSchema.index({ user: 1, createdAt: -1 });

export default mongoose.model('WritingSubmission', writingSubmissionSchema);