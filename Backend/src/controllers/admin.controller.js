import User from '../models/User.model.js';
import { GrammarTopic, GrammarProgress } from '../models/Grammar.model.js';
import { VocabularyWord, UserVocabulary } from '../models/Vocabulary.model.js';
import { InterviewQuestion, InterviewSession } from '../models/Interview.model.js';
import { Achievement, UserAchievement } from '../models/Achievement.model.js';
import Certificate from '../models/Certificate.model.js';
import Chat from '../models/Chat.model.js';
import SpeakingSession from '../models/Speaking.model.js';
import WritingSubmission from '../models/Writing.model.js';
import { DailyProgress, WeeklyStats } from '../models/Progress.model.js';
import logger from '../utils/logger.js';

// ==================== Dashboard Statistics ====================

export const getDashboardStats = async (req, res, next) => {
  try {
    // Get total counts
    const totalUsers = await User.countDocuments();
    const activeUsers = await User.countDocuments({ isActive: true });
    const premiumUsers = await User.countDocuments({ 'subscription.plan': 'premium' });
    
    // Get new users (last 30 days)
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
    const newUsers = await User.countDocuments({ createdAt: { $gte: thirtyDaysAgo } });

    // Content statistics
    const totalGrammarTopics = await GrammarTopic.countDocuments();
    const totalVocabularyWords = await VocabularyWord.countDocuments();
    const totalInterviewQuestions = await InterviewQuestion.countDocuments();
    const totalAchievements = await Achievement.countDocuments();

    // Activity statistics
    const totalChats = await Chat.countDocuments();
    const totalSpeakingSessions = await SpeakingSession.countDocuments();
    const totalWritingSubmissions = await WritingSubmission.countDocuments();
    const totalInterviewSessions = await InterviewSession.countDocuments();

    // Recent activity
    const recentUsers = await User.find()
      .sort({ createdAt: -1 })
      .limit(5)
      .select('name email createdAt profilePicture level xp');

    const recentActivity = await DailyProgress.find()
      .sort({ createdAt: -1 })
      .limit(10)
      .populate('user', 'name email profilePicture');

    // User level distribution
    const userLevelDistribution = await User.aggregate([
      {
        $group: {
          _id: '$level',
          count: { $sum: 1 }
        }
      },
      { $sort: { _id: 1 } }
    ]);

    // Monthly growth
    const monthlyGrowth = await User.aggregate([
      {
        $match: {
          createdAt: { $gte: new Date(new Date().setMonth(new Date().getMonth() - 12)) }
        }
      },
      {
        $group: {
          _id: {
            year: { $year: '$createdAt' },
            month: { $month: '$createdAt' }
          },
          count: { $sum: 1 }
        }
      },
      { $sort: { '_id.year': 1, '_id.month': 1 } }
    ]);

    res.status(200).json({
      success: true,
      data: {
        users: {
          total: totalUsers,
          active: activeUsers,
          premium: premiumUsers,
          new: newUsers,
          levelDistribution: userLevelDistribution
        },
        content: {
          grammarTopics: totalGrammarTopics,
          vocabularyWords: totalVocabularyWords,
          interviewQuestions: totalInterviewQuestions,
          achievements: totalAchievements
        },
        activity: {
          chats: totalChats,
          speakingSessions: totalSpeakingSessions,
          writingSubmissions: totalWritingSubmissions,
          interviewSessions: totalInterviewSessions
        },
        recentUsers,
        recentActivity,
        monthlyGrowth
      }
    });
  } catch (error) {
    logger.error('Admin dashboard stats error:', error);
    next(error);
  }
};

// ==================== User Management ====================

export const getAllUsers = async (req, res, next) => {
  try {
    const { page = 1, limit = 20, search, role, isActive, subscription } = req.query;
    const filter = {};

    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } }
      ];
    }

    if (role) filter.role = role;
    if (isActive !== undefined) filter.isActive = isActive === 'true';
    if (subscription) filter['subscription.plan'] = subscription;

    const skip = (page - 1) * limit;
    const users = await User.find(filter)
      .select('-password')
      .sort({ createdAt: -1 })
      .limit(parseInt(limit))
      .skip(skip);

    const total = await User.countDocuments(filter);

    res.status(200).json({
      success: true,
      count: users.length,
      total,
      pages: Math.ceil(total / limit),
      data: users
    });
  } catch (error) {
    next(error);
  }
};

export const getUserById = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id).select('-password');

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    // Get user statistics
    const grammarProgress = await GrammarProgress.countDocuments({ user: user._id });
    const vocabularyCount = await UserVocabulary.countDocuments({ user: user._id });
    const speakingSessions = await SpeakingSession.countDocuments({ user: user._id });
    const writingSubmissions = await WritingSubmission.countDocuments({ user: user._id });
    const interviewSessions = await InterviewSession.countDocuments({ user: user._id });
    const certificates = await Certificate.countDocuments({ user: user._id });

    res.status(200).json({
      success: true,
      data: {
        user,
        statistics: {
          grammarProgress,
          vocabularyCount,
          speakingSessions,
          writingSubmissions,
          interviewSessions,
          certificates
        }
      }
    });
  } catch (error) {
    next(error);
  }
};

export const updateUser = async (req, res, next) => {
  try {
    const { name, email, role, isActive, subscription } = req.body;
    
    const user = await User.findByIdAndUpdate(
      req.params.id,
      {
        name,
        email,
        role,
        isActive,
        ...(subscription && { 
          'subscription.plan': subscription.plan,
          'subscription.expiresAt': subscription.expiresAt
        })
      },
      { new: true, runValidators: true }
    ).select('-password');

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    logger.info(`User updated by admin: ${user.email}`);

    res.status(200).json({
      success: true,
      data: user
    });
  } catch (error) {
    next(error);
  }
};

export const deleteUser = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    // Delete all user data
    await Promise.all([
      GrammarProgress.deleteMany({ user: user._id }),
      UserVocabulary.deleteMany({ user: user._id }),
      SpeakingSession.deleteMany({ user: user._id }),
      WritingSubmission.deleteMany({ user: user._id }),
      InterviewSession.deleteMany({ user: user._id }),
      Chat.deleteMany({ user: user._id }),
      DailyProgress.deleteMany({ user: user._id }),
      Certificate.deleteMany({ user: user._id }),
      UserAchievement.deleteMany({ user: user._id })
    ]);

    await user.deleteOne();

    logger.info(`User deleted by admin: ${user.email}`);

    res.status(200).json({
      success: true,
      message: 'User and all associated data deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};

export const toggleUserStatus = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    user.isActive = !user.isActive;
    await user.save();

    logger.info(`User status toggled by admin: ${user.email} - Active: ${user.isActive}`);

    res.status(200).json({
      success: true,
      message: `User ${user.isActive ? 'activated' : 'deactivated'} successfully`,
      data: user
    });
  } catch (error) {
    next(error);
  }
};

// ==================== Grammar Management ====================

export const createGrammarTopic = async (req, res, next) => {
  try {
    const topic = await GrammarTopic.create(req.body);

    logger.info(`Grammar topic created: ${topic.title}`);

    res.status(201).json({
      success: true,
      data: topic
    });
  } catch (error) {
    next(error);
  }
};

export const updateGrammarTopic = async (req, res, next) => {
  try {
    const topic = await GrammarTopic.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!topic) {
      return res.status(404).json({
        success: false,
        message: 'Grammar topic not found'
      });
    }

    logger.info(`Grammar topic updated: ${topic.title}`);

    res.status(200).json({
      success: true,
      data: topic
    });
  } catch (error) {
    next(error);
  }
};

export const deleteGrammarTopic = async (req, res, next) => {
  try {
    const topic = await GrammarTopic.findById(req.params.id);

    if (!topic) {
      return res.status(404).json({
        success: false,
        message: 'Grammar topic not found'
      });
    }

    // Delete associated progress
    await GrammarProgress.deleteMany({ topic: topic._id });

    await topic.deleteOne();

    logger.info(`Grammar topic deleted: ${topic.title}`);

    res.status(200).json({
      success: true,
      message: 'Grammar topic deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};

// ==================== Vocabulary Management ====================

export const createVocabularyWord = async (req, res, next) => {
  try {
    const word = await VocabularyWord.create(req.body);

    logger.info(`Vocabulary word created: ${word.word}`);

    res.status(201).json({
      success: true,
      data: word
    });
  } catch (error) {
    next(error);
  }
};

export const updateVocabularyWord = async (req, res, next) => {
  try {
    const word = await VocabularyWord.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!word) {
      return res.status(404).json({
        success: false,
        message: 'Vocabulary word not found'
      });
    }

    logger.info(`Vocabulary word updated: ${word.word}`);

    res.status(200).json({
      success: true,
      data: word
    });
  } catch (error) {
    next(error);
  }
};

export const deleteVocabularyWord = async (req, res, next) => {
  try {
    const word = await VocabularyWord.findById(req.params.id);

    if (!word) {
      return res.status(404).json({
        success: false,
        message: 'Vocabulary word not found'
      });
    }

    // Delete associated user vocabulary
    await UserVocabulary.deleteMany({ word: word._id });

    await word.deleteOne();

    logger.info(`Vocabulary word deleted: ${word.word}`);

    res.status(200).json({
      success: true,
      message: 'Vocabulary word deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};

export const bulkImportVocabulary = async (req, res, next) => {
  try {
    const { words } = req.body;

    if (!Array.isArray(words) || words.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Please provide an array of words'
      });
    }

    const createdWords = await VocabularyWord.insertMany(words, { ordered: false });

    logger.info(`Bulk vocabulary import: ${createdWords.length} words`);

    res.status(201).json({
      success: true,
      message: `${createdWords.length} words imported successfully`,
      data: createdWords
    });
  } catch (error) {
    if (error.code === 11000) {
      // Some duplicates were found
      return res.status(207).json({
        success: true,
        message: 'Words imported with some duplicates skipped',
        insertedCount: error.result.nInserted
      });
    }
    next(error);
  }
};

// ==================== Interview Questions Management ====================

export const createInterviewQuestion = async (req, res, next) => {
  try {
    const question = await InterviewQuestion.create(req.body);

    logger.info(`Interview question created: ${question.category}`);

    res.status(201).json({
      success: true,
      data: question
    });
  } catch (error) {
    next(error);
  }
};

export const updateInterviewQuestion = async (req, res, next) => {
  try {
    const question = await InterviewQuestion.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!question) {
      return res.status(404).json({
        success: false,
        message: 'Interview question not found'
      });
    }

    logger.info(`Interview question updated: ${question._id}`);

    res.status(200).json({
      success: true,
      data: question
    });
  } catch (error) {
    next(error);
  }
};

export const deleteInterviewQuestion = async (req, res, next) => {
  try {
    const question = await InterviewQuestion.findByIdAndDelete(req.params.id);

    if (!question) {
      return res.status(404).json({
        success: false,
        message: 'Interview question not found'
      });
    }

    logger.info(`Interview question deleted: ${question._id}`);

    res.status(200).json({
      success: true,
      message: 'Interview question deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};

export const bulkImportInterviewQuestions = async (req, res, next) => {
  try {
    const { questions } = req.body;

    if (!Array.isArray(questions) || questions.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Please provide an array of questions'
      });
    }

    const createdQuestions = await InterviewQuestion.insertMany(questions);

    logger.info(`Bulk interview questions import: ${createdQuestions.length} questions`);

    res.status(201).json({
      success: true,
      message: `${createdQuestions.length} questions imported successfully`,
      data: createdQuestions
    });
  } catch (error) {
    next(error);
  }
};

// ==================== Achievement Management ====================

export const createAchievement = async (req, res, next) => {
  try {
    const achievement = await Achievement.create(req.body);

    logger.info(`Achievement created: ${achievement.name}`);

    res.status(201).json({
      success: true,
      data: achievement
    });
  } catch (error) {
    next(error);
  }
};

export const updateAchievement = async (req, res, next) => {
  try {
    const achievement = await Achievement.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!achievement) {
      return res.status(404).json({
        success: false,
        message: 'Achievement not found'
      });
    }

    logger.info(`Achievement updated: ${achievement.name}`);

    res.status(200).json({
      success: true,
      data: achievement
    });
  } catch (error) {
    next(error);
  }
};

export const deleteAchievement = async (req, res, next) => {
  try {
    const achievement = await Achievement.findById(req.params.id);

    if (!achievement) {
      return res.status(404).json({
        success: false,
        message: 'Achievement not found'
      });
    }

    // Delete user achievements
    await UserAchievement.deleteMany({ achievement: achievement._id });

    await achievement.deleteOne();

    logger.info(`Achievement deleted: ${achievement.name}`);

    res.status(200).json({
      success: true,
      message: 'Achievement deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};

// ==================== Content Analytics ====================

export const getContentAnalytics = async (req, res, next) => {
  try {
    // Grammar analytics
    const grammarByCategory = await GrammarTopic.aggregate([
      { $group: { _id: '$category', count: { $sum: 1 } } }
    ]);

    const grammarByLevel = await GrammarTopic.aggregate([
      { $group: { _id: '$level', count: { $sum: 1 } } }
    ]);

    // Vocabulary analytics
    const vocabularyByLevel = await VocabularyWord.aggregate([
      { $group: { _id: '$level', count: { $sum: 1 } } }
    ]);

    const vocabularyByCategory = await VocabularyWord.aggregate([
      { $group: { _id: '$category', count: { $sum: 1 } } }
    ]);

    // Interview questions analytics
    const questionsByCategory = await InterviewQuestion.aggregate([
      { $group: { _id: '$category', count: { $sum: 1 } } }
    ]);

    const questionsByDifficulty = await InterviewQuestion.aggregate([
      { $group: { _id: '$difficulty', count: { $sum: 1 } } }
    ]);

    // Most active topics
    const popularGrammarTopics = await GrammarProgress.aggregate([
      { $group: { _id: '$topic', attempts: { $sum: '$attempts' } } },
      { $sort: { attempts: -1 } },
      { $limit: 10 },
      {
        $lookup: {
          from: 'grammartopics',
          localField: '_id',
          foreignField: '_id',
          as: 'topic'
        }
      },
      { $unwind: '$topic' }
    ]);

    res.status(200).json({
      success: true,
      data: {
        grammar: {
          byCategory: grammarByCategory,
          byLevel: grammarByLevel,
          popular: popularGrammarTopics
        },
        vocabulary: {
          byLevel: vocabularyByLevel,
          byCategory: vocabularyByCategory
        },
        interview: {
          byCategory: questionsByCategory,
          byDifficulty: questionsByDifficulty
        }
      }
    });
  } catch (error) {
    next(error);
  }
};

// ==================== System Settings ====================

export const getSystemSettings = async (req, res, next) => {
  try {
    // This would typically come from a Settings model
    const settings = {
      maintenance: false,
      registrationEnabled: true,
      aiEnabled: true,
      maxFileSize: process.env.MAX_FILE_UPLOAD || 10485760,
      supportedLanguages: ['en'],
      features: {
        chat: true,
        speaking: true,
        writing: true,
        interview: true,
        grammar: true,
        vocabulary: true
      }
    };

    res.status(200).json({
      success: true,
      data: settings
    });
  } catch (error) {
    next(error);
  }
};

export const updateSystemSettings = async (req, res, next) => {
  try {
    // Update system settings
    const settings = req.body;

    logger.info('System settings updated by admin');

    res.status(200).json({
      success: true,
      message: 'System settings updated successfully',
      data: settings
    });
  } catch (error) {
    next(error);
  }
};