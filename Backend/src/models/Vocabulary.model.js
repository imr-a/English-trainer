import mongoose from 'mongoose';

const vocabularyWordSchema = new mongoose.Schema({
  word: {
    type: String,
    required: true,
    unique: true
  },
  pronunciation: String,
  phoneticSpelling: String,
  partOfSpeech: {
    type: String,
    enum: ['noun', 'verb', 'adjective', 'adverb', 'preposition', 'conjunction', 'interjection']
  },
  definition: {
    type: String,
    required: true
  },
  synonyms: [String],
  antonyms: [String],
  examples: [String],
  level: {
    type: String,
    enum: ['beginner', 'intermediate', 'advanced'],
    default: 'beginner'
  },
  category: {
    type: String,
    enum: ['general', 'business', 'academic', 'technical', 'idiom', 'phrasal-verb']
  },
  image: String,
  audioUrl: String
}, {
  timestamps: true
});

const userVocabularySchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  word: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'VocabularyWord',
    required: true
  },
  status: {
    type: String,
    enum: ['learning', 'reviewing', 'mastered'],
    default: 'learning'
  },
  correctAttempts: {
    type: Number,
    default: 0
  },
  totalAttempts: {
    type: Number,
    default: 0
  },
  lastReviewed: Date,
  nextReview: Date
}, {
  timestamps: true
});

export const VocabularyWord = mongoose.model('VocabularyWord', vocabularyWordSchema);
export const UserVocabulary = mongoose.model('UserVocabulary', userVocabularySchema);