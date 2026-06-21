import WritingSubmission from '../models/Writing.model.js';
import User from '../models/User.model.js';
import openAIService from '../services/openai.service.js';

export const submitWriting = async (req, res, next) => {
  try {
    const { type, title, content, prompt } = req.body;

    // Get AI analysis
    const analysis = await openAIService.analyzeWriting(content, type);

    // Count words, sentences, paragraphs
    const wordCount = content.split(/\s+/).length;
    const sentenceCount = content.split(/[.!?]+/).filter(s => s.trim()).length;
    const paragraphCount = content.split(/\n\n+/).filter(p => p.trim()).length;

    const submission = await WritingSubmission.create({
      user: req.user.id,
      type,
      title,
      content,
      prompt,
      corrections: analysis.corrections || [],
      analysis: {
        wordCount,
        sentenceCount,
        paragraphCount,
        readabilityScore: analysis.readabilityScore || 0,
        grammarScore: analysis.grammarScore || 0,
        vocabularyScore: analysis.vocabularyScore || 0,
        coherenceScore: analysis.coherenceScore || 0,
        overallScore: analysis.overallScore || 0
      },
      suggestions: analysis.suggestions || [],
      improvedVersion: analysis.improvedVersion || '',
      feedback: analysis.feedback || ''
    });

    // Award XP
    const xpEarned = Math.floor(submission.analysis.overallScore / 10) * 15;
    await User.findByIdAndUpdate(req.user.id, {
      $inc: { xp: xpEarned }
    });

    res.status(201).json({
      success: true,
      data: submission,
      xpEarned
    });
  } catch (error) {
    next(error);
  }
};

export const getWritingSubmissions = async (req, res, next) => {
  try {
    const { type, page = 1, limit = 10 } = req.query;
    const filter = { user: req.user.id };

    if (type) filter.type = type;

    const skip = (page - 1) * limit;
    const submissions = await WritingSubmission.find(filter)
      .sort({ createdAt: -1 })
      .limit(parseInt(limit))
      .skip(skip)
      .select('-improvedVersion -corrections');

    const total = await WritingSubmission.countDocuments(filter);

    res.status(200).json({
      success: true,
      count: submissions.length,
      total,
      pages: Math.ceil(total / limit),
      data: submissions
    });
  } catch (error) {
    next(error);
  }
};

export const getWritingSubmission = async (req, res, next) => {
  try {
    const submission = await WritingSubmission.findOne({
      _id: req.params.id,
      user: req.user.id
    });

    if (!submission) {
      return res.status(404).json({
        success: false,
        message: 'Submission not found'
      });
    }

    res.status(200).json({
      success: true,
      data: submission
    });
  } catch (error) {
    next(error);
  }
};

export const getWritingStats = async (req, res, next) => {
  try {
    const submissions = await WritingSubmission.find({ user: req.user.id });

    const stats = {
      totalSubmissions: submissions.length,
      totalWords: submissions.reduce((acc, s) => acc + (s.analysis?.wordCount || 0), 0),
      averageScore: submissions.length > 0
        ? Math.round(
            submissions.reduce((acc, s) => acc + (s.analysis?.overallScore || 0), 0) / submissions.length
          )
        : 0,
      byType: {
        essay: submissions.filter(s => s.type === 'essay').length,
        email: submissions.filter(s => s.type === 'email').length,
        resume: submissions.filter(s => s.type === 'resume').length,
        letter: submissions.filter(s => s.type === 'letter').length,
        article: submissions.filter(s => s.type === 'article').length,
        creative: submissions.filter(s => s.type === 'creative').length
      }
    };

    res.status(200).json({
      success: true,
      data: stats
    });
  } catch (error) {
    next(error);
  }
};