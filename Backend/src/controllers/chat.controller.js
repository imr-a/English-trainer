import Chat from '../models/Chat.model.js';
import openAIService from '../services/openai.service.js';
import logger from '../utils/logger.js';

export const createChat = async (req, res, next) => {
  try {
    const { title, category } = req.body;

    const chat = await Chat.create({
      user: req.user.id,
      title: title || 'New Conversation',
      category: category || 'general'
    });

    res.status(201).json({
      success: true,
      data: chat
    });
  } catch (error) {
    next(error);
  }
};

export const getChats = async (req, res, next) => {
  try {
    const chats = await Chat.find({ user: req.user.id, isActive: true })
      .sort({ updatedAt: -1 })
      .select('title category updatedAt messages');

    res.status(200).json({
      success: true,
      count: chats.length,
      data: chats
    });
  } catch (error) {
    next(error);
  }
};

export const getChat = async (req, res, next) => {
  try {
    const chat = await Chat.findOne({
      _id: req.params.id,
      user: req.user.id
    });

    if (!chat) {
      return res.status(404).json({
        success: false,
        message: 'Chat not found'
      });
    }

    res.status(200).json({
      success: true,
      data: chat
    });
  } catch (error) {
    next(error);
  }
};

export const sendMessage = async (req, res, next) => {
  try {
    const { message } = req.body;
    const chatId = req.params.id;

    const chat = await Chat.findOne({
      _id: chatId,
      user: req.user.id
    });

    if (!chat) {
      return res.status(404).json({
        success: false,
        message: 'Chat not found'
      });
    }

    // Add user message
    chat.messages.push({
      role: 'user',
      content: message
    });

    // Prepare messages for OpenAI
    const messages = [
      {
        role: 'system',
        content: 'You are an expert English teacher helping students learn English. Provide clear, encouraging, and educational responses. Correct grammar gently and explain concepts thoroughly.'
      },
      ...chat.messages.slice(-10).map(msg => ({
        role: msg.role,
        content: msg.content
      }))
    ];

    // Get AI response
    const aiResponse = await openAIService.chatCompletion(messages);

    // Add AI response
    chat.messages.push({
      role: 'assistant',
      content: aiResponse
    });

    await chat.save();

    res.status(200).json({
      success: true,
      data: {
        userMessage: chat.messages[chat.messages.length - 2],
        aiMessage: chat.messages[chat.messages.length - 1]
      }
    });
  } catch (error) {
    logger.error('Chat message error:', error);
    next(error);
  }
};

export const deleteChat = async (req, res, next) => {
  try {
    const chat = await Chat.findOneAndUpdate(
      { _id: req.params.id, user: req.user.id },
      { isActive: false },
      { new: true }
    );

    if (!chat) {
      return res.status(404).json({
        success: false,
        message: 'Chat not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Chat deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};