import User from '../models/User.model.js';
import { GrammarProgress } from '../models/Grammar.model.js';
import { UserVocabulary } from '../models/Vocabulary.model.js';
import { UserAchievement, Achievement } from '../models/Achievement.model.js';
import Certificate from '../models/Certificate.model.js';
import { DailyProgress } from '../models/Progress.model.js';
import SpeakingSession from '../models/Speaking.model.js';
import WritingSubmission from '../models/Writing.model.js';
import InterviewSession from '../models/Interview.model.js';
import bcrypt from 'bcryptjs';
import logger from '../utils/logger.js';
import { calculateXPForLevel } from '../utils/helpers.js';

// ==================== Profile Management ====================

export const getProfile = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id)
      .select('-password')
      .populate('achievements');

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    res.status(200).json({
      success: true,
      data: user
    });
  } catch (error) {
    next(error);
  }
};

export const updateProfile = async (req, res, next) => {
  try {
    const { name, email } = req.body;

    // Check if email is already taken by another user
    if (email) {
      const existingUser = await User.findOne({ 
        email, 
        _id: { $ne: req.user.id } 
      });

      if (existingUser) {
        return res.status(400).json({
          success: false,
          message: 'Email already in use'
        });
      }
    }

    const user = await User.findByIdAndUpdate(
      req.user.id,
      { name, email },
      { new: true, runValidators: true }
    ).select('-password');

    logger.info(`Profile updated: ${user.email}`);

    res.status(200).json({
      success: true,
      data: user
    });
  } catch (error) {
    next(error);
  }
};

export const changePassword = async (req, res, next) => {
  try {
    const { currentPassword, newPassword } = req.body;

    if (!currentPassword || !newPassword) {
      return res.status(400).json({
        success: false,
        message: 'Please provide current and new password'
      });
    }

    // Get user with password
    const user = await User.findById(req.user.id).select('+password');

    // Check current password
    const isMatch = await user.comparePassword(currentPassword);

    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: 'Current password is incorrect'
      });
    }

    // Update password
    user.password = newPassword;
    await user.save();

    logger.info(`Password changed: ${user.email}`);

    res.status(200).json({
      success: true,
      message: 'Password updated successfully'
    });
  } catch (error) {
    next(error);
  }
};

export const deleteAccount = async (req, res, next) => {
  try {
    const { password } = req.body;

    if (!password) {
      return res.status(400).json({
        success: false,
        message: 'Please provide your password to confirm'
      });
    }

    // Get user with password
    const user = await User.findById(req.user.id).select('+password');

    // Verify password
    const isMatch = await user.comparePassword(password);

    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: 'Incorrect password'
      });
    }

    // Delete all user data
    await Promise.all([
      GrammarProgress.deleteMany({ user: user._id }),
      UserVocabulary.deleteMany({ user: user._id }),
      UserAchievement.deleteMany({ user: user._id }),
      Certificate.deleteMany({ user: user._id }),
      DailyProgress.deleteMany({ user: user._id }),
      SpeakingSession.deleteMany({ user: user._id }),
      WritingSubmission.deleteMany({ user: user._id }),
      InterviewSession.deleteMany({ user: user._id })
    ]);

    await user.deleteOne();

    logger.info(`Account deleted: ${user.email}`);

    res.status(200).json({
      success: true,
      message: 'Account deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};

// ==================== Settings Management ====================

export const getSettings = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id).select('settings dailyGoals');

    res.status(200).json({
      success: true,
      data: {
        settings: user.settings,
        dailyGoals: user.dailyGoals
      }
    });
  } catch (error) {
    next(error);
  }
};

export const updateSettings = async (req, res, next) => {
  try {
    const { theme, notifications, language } = req.body;

    const user = await User.findByIdAndUpdate(
      req.user.id,
      {
        'settings.theme': theme,
        'settings.notifications': notifications,
        'settings.language': language
      },
      { new: true }
    ).select('settings');

    logger.info(`Settings updated: ${req.user.email}`);

    res.status(200).json({
      success: true,
      data: user.settings
    });
  } catch (error) {
    next(error);
  }
};

export const updateDailyGoals = async (req, res, next) => {
  try {
    const { grammarExercises, vocabularyWords, speakingMinutes, writingExercises } = req.body;

    const user = await User.findByIdAndUpdate(
      req.user.id,
      {
        'dailyGoals.grammarExercises': grammarExercises,
        'dailyGoals.vocabularyWords': vocabularyWords,
        'dailyGoals.speakingMinutes': speakingMinutes,
        'dailyGoals.writingExercises': writingExercises
      },
      { new: true }
    ).select('dailyGoals');

    logger.info(`Daily goals updated: ${req.user.email}`);

    res.status(200).json({
      success: true,
      data: user.dailyGoals
    });
  } catch (error) {
    next(error);
  }
};

// ==================== Achievements & Gamification ====================

export const getAchievements = async (req, res, next) => {
  try {
    const userAchievements = await UserAchievement.find({ user: req.user.id })
      .populate('achievement')
      .sort({ unlockedAt: -1 });

    const allAchievements = await Achievement.find();

    const unlocked = userAchievements.map(ua => ({
      ...ua.achievement.toObject(),
      unlockedAt: ua.unlockedAt,
      progress: ua.progress
    }));

    const locked = allAchievements.filter(
      a => !userAchievements.some(ua => ua.achievement._id.toString() === a._id.toString())
    );

    res.status(200).json({
      success: true,
      data: {
        unlocked,
        locked,
        totalUnlocked: unlocked.length,
        totalAchievements: allAchievements.length
      }
    });
  } catch (error) {
    next(error);
  }
};

export const checkAchievements = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id);
    const newAchievements = [];

    // Get all achievements
    const allAchievements = await Achievement.find();

    // Get user's current achievements
    const userAchievements = await UserAchievement.find({ user: user._id });
    const unlockedAchievementIds = userAchievements.map(ua => ua.achievement.toString());

    // Check each achievement
    for (const achievement of allAchievements) {
      // Skip if already unlocked
      if (unlockedAchievementIds.includes(achievement._id.toString())) {
        continue;
      }

      let unlocked = false;

      // Check conditions based on achievement type
      switch (achievement.condition) {
        case 'xp_reached':
          unlocked = user.xp >= achievement.conditionValue;
          break;
        case 'level_reached':
          unlocked = user.level >= achievement.conditionValue;
          break;
        case 'streak_days':
          unlocked = user.streak.currentStreak >= achievement.conditionValue;
          break;
        case 'grammar_completed':
          const grammarCount = await GrammarProgress.countDocuments({ 
            user: user._id, 
            completed: true 
          });
          unlocked = grammarCount >= achievement.conditionValue;
          break;
        case 'vocabulary_mastered':
          const vocabCount = await UserVocabulary.countDocuments({ 
            user: user._id, 
            status: 'mastered' 
          });
          unlocked = vocabCount >= achievement.conditionValue;
          break;
        case 'speaking_sessions':
          const speakingCount = await SpeakingSession.countDocuments({ user: user._id });
          unlocked = speakingCount >= achievement.conditionValue;
          break;
        case 'writing_submissions':
          const writingCount = await WritingSubmission.countDocuments({ user: user._id });
          unlocked = writingCount >= achievement.conditionValue;
          break;
        case 'interview_sessions':
          const interviewCount = await InterviewSession.countDocuments({ 
            user: user._id, 
            completed: true 
          });
          unlocked = interviewCount >= achievement.conditionValue;
          break;
      }

      if (unlocked) {
        const userAchievement = await UserAchievement.create({
          user: user._id,
          achievement: achievement._id,
          progress: achievement.conditionValue
        });

        await userAchievement.populate('achievement');

        // Award XP
        user.xp += achievement.xpReward;
        user.achievements.push(achievement._id);

        newAchievements.push(userAchievement);

        logger.info(`Achievement unlocked: ${achievement.name} for user ${user.email}`);
      }
    }

    // Update level if XP changed
    if (newAchievements.length > 0) {
      user.updateLevel();
      await user.save();
    }

    res.status(200).json({
      success: true,
      data: {
        newAchievements,
        totalXPEarned: newAchievements.reduce((acc, a) => acc + a.achievement.xpReward, 0)
      }
    });
  } catch (error) {
    next(error);
  }
};

export const getLevelProgress = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id);

    const currentLevelXP = calculateXPForLevel(user.level);
    const nextLevelXP = calculateXPForLevel(user.level + 1);
    const xpInCurrentLevel = user.xp - currentLevelXP;
    const xpNeededForNextLevel = nextLevelXP - user.xp;
    const progressPercentage = (xpInCurrentLevel / (nextLevelXP - currentLevelXP)) * 100;

    res.status(200).json({
      success: true,
      data: {
        currentLevel: user.level,
        currentXP: user.xp,
        xpInCurrentLevel,
        xpNeededForNextLevel,
        nextLevelXP,
        progressPercentage: Math.min(100, Math.max(0, progressPercentage))
      }
    });
  } catch (error) {
    next(error);
  }
};

export const getStreak = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id);

    res.status(200).json({
      success: true,
      data: {
        currentStreak: user.streak.currentStreak,
        longestStreak: user.streak.longestStreak,
        lastActivityDate: user.streak.lastActivityDate
      }
    });
  } catch (error) {
    next(error);
  }
};

export const updateStreak = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id);

    user.updateStreak();
    await user.save();

    logger.info(`Streak updated: ${user.email} - Current: ${user.streak.currentStreak}`);

    res.status(200).json({
      success: true,
      data: {
        currentStreak: user.streak.currentStreak,
        longestStreak: user.streak.longestStreak
      }
    });
  } catch (error) {
    next(error);
  }
};

// ==================== Certificates ====================

export const getCertificates = async (req, res, next) => {
  try {
    const certificates = await Certificate.find({ user: req.user.id })
      .sort({ issueDate: -1 });

    res.status(200).json({
      success: true,
      count: certificates.length,
      data: certificates
    });
  } catch (error) {
    next(error);
  }
};

export const getCertificate = async (req, res, next) => {
  try {
    const certificate = await Certificate.findOne({
      _id: req.params.id,
      user: req.user.id
    });

    if (!certificate) {
      return res.status(404).json({
        success: false,
        message: 'Certificate not found'
      });
    }

    res.status(200).json({
      success: true,
      data: certificate
    });
  } catch (error) {
    next(error);
  }
};

export const verifyCertificate = async (req, res, next) => {
  try {
    const { certificateId } = req.params;

    const certificate = await Certificate.findOne({ certificateId })
      .populate('user', 'name email');

    if (!certificate) {
      return res.status(404).json({
        success: false,
        message: 'Certificate not found or invalid'
      });
    }

    res.status(200).json({
      success: true,
      data: {
        valid: true,
        certificate: {
          id: certificate.certificateId,
          type: certificate.type,
          level: certificate.level,
          userName: certificate.user.name,
          issueDate: certificate.issueDate,
          score: certificate.score
        }
      }
    });
  } catch (error) {
    next(error);
  }
};

// ==================== Statistics ====================

export const getUserStats = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id);

    // Get various statistics
    const [
      grammarCompleted,
      vocabularyMastered,
      speakingSessions,
      writingSubmissions,
      interviewSessions,
      totalDaysActive,
      certificates
    ] = await Promise.all([
      GrammarProgress.countDocuments({ user: user._id, completed: true }),
      UserVocabulary.countDocuments({ user: user._id, status: 'mastered' }),
      SpeakingSession.countDocuments({ user: user._id }),
      WritingSubmission.countDocuments({ user: user._id }),
      InterviewSession.countDocuments({ user: user._id, completed: true }),
      DailyProgress.countDocuments({ user: user._id }),
      Certificate.countDocuments({ user: user._id })
    ]);

    // Get average scores
    const speakingAvg = await SpeakingSession.aggregate([
      { $match: { user: user._id } },
      { $group: { _id: null, avgScore: { $avg: '$analysis.overallScore' } } }
    ]);

    const writingAvg = await WritingSubmission.aggregate([
      { $match: { user: user._id } },
      { $group: { _id: null, avgScore: { $avg: '$analysis.overallScore' } } }
    ]);

    res.status(200).json({
      success: true,
      data: {
        profile: {
          level: user.level,
          xp: user.xp,
          streak: user.streak.currentStreak,
          longestStreak: user.streak.longestStreak
        },
        activities: {
          grammarCompleted,
          vocabularyMastered,
          speakingSessions,
          writingSubmissions,
          interviewSessions,
          totalDaysActive,
          certificates
        },
        averageScores: {
          speaking: speakingAvg[0]?.avgScore || 0,
          writing: writingAvg[0]?.avgScore || 0
        }
      }
    });
  } catch (error) {
    next(error);
  }
};

export const getLeaderboard = async (req, res, next) => {
  try {
    const { period = 'all', limit = 10 } = req.query;

    let filter = { isActive: true };

    if (period === 'week') {
      const weekAgo = new Date();
      weekAgo.setDate(weekAgo.getDate() - 7);
      filter.lastLogin = { $gte: weekAgo };
    } else if (period === 'month') {
      const monthAgo = new Date();
      monthAgo.setMonth(monthAgo.getMonth() - 1);
      filter.lastLogin = { $gte: monthAgo };
    }

    const leaderboard = await User.find(filter)
      .select('name profilePicture level xp streak')
      .sort({ xp: -1, level: -1 })
      .limit(parseInt(limit));

    // Find current user's rank
    const userRank = await User.countDocuments({
      ...filter,
      xp: { $gt: req.user.xp }
    }) + 1;

    res.status(200).json({
      success: true,
      data: {
        leaderboard,
        userRank
      }
    });
  } catch (error) {
    next(error);
  }
};