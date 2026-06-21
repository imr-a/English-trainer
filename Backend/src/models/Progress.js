import mongoose from 'mongoose';

const dailyProgressSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  date: {
    type: Date,
    required: true
  },
  activities: {
    grammarExercises: { type: Number, default: 0 },
    vocabularyWords: { type: Number, default: 0 },
    speakingMinutes: { type: Number, default: 0 },
    writingExercises: { type: Number, default: 0 },
    interviewPractice: { type: Number, default: 0 }
  },
  xpEarned: {
    type: Number,
    default: 0
  },
  goalsCompleted: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true
});

dailyProgressSchema.index({ user: 1, date: -1 });

const weeklyStatsSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  weekStart: {
    type: Date,
    required: true
  },
  totalXP: Number,
  totalMinutes: Number,
  activitiesCompleted: Number,
  averageScores: {
    grammar: Number,
    vocabulary: Number,
    speaking: Number,
    writing: Number
  }
}, {
  timestamps: true
});

export const DailyProgress = mongoose.model('DailyProgress', dailyProgressSchema);
export const WeeklyStats = mongoose.model('WeeklyStats', weeklyStatsSchema);