// API Configuration
export const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
export const APP_NAME = import.meta.env.VITE_APP_NAME || 'English Master AI';
export const APP_VERSION = import.meta.env.VITE_APP_VERSION || '1.0.0';

// Application Routes
export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  REGISTER: '/register',
  DASHBOARD: '/dashboard',
  AI_TUTOR: '/ai-tutor',
  GRAMMAR: '/grammar',
  VOCABULARY: '/vocabulary',
  SPEAKING: '/speaking',
  PRONUNCIATION: '/pronunciation',
  READING: '/reading',
  WRITING: '/writing',
  INTERVIEW: '/interview',
  GROUP_DISCUSSION: '/group-discussion',
  PUBLIC_SPEAKING: '/public-speaking',
  PROGRESS: '/progress',
  CERTIFICATES: '/certificates',
  ADMIN: '/admin',
  NOT_FOUND: '/404',
};

// User Roles
export const USER_ROLES = {
  USER: 'user',
  ADMIN: 'admin',
};

// Grammar Categories
export const GRAMMAR_CATEGORIES = {
  PARTS_OF_SPEECH: 'parts-of-speech',
  TENSES: 'tenses',
  VOICE: 'voice',
  SPEECH: 'speech',
  ARTICLES: 'articles',
  PREPOSITIONS: 'prepositions',
  CONJUNCTIONS: 'conjunctions',
};

// Difficulty Levels
export const DIFFICULTY_LEVELS = {
  BEGINNER: 'beginner',
  INTERMEDIATE: 'intermediate',
  ADVANCED: 'advanced',
};

// Vocabulary Categories
export const VOCABULARY_CATEGORIES = {
  GENERAL: 'general',
  BUSINESS: 'business',
  ACADEMIC: 'academic',
  TECHNICAL: 'technical',
  IDIOM: 'idiom',
  PHRASAL_VERB: 'phrasal-verb',
};

// Speaking Session Types
export const SPEAKING_TYPES = {
  PRONUNCIATION: 'pronunciation',
  FLUENCY: 'fluency',
  CONVERSATION: 'conversation',
  PRESENTATION: 'presentation',
};

// Interview Types
export const INTERVIEW_TYPES = {
  HR: 'hr',
  TECHNICAL: 'technical',
  BEHAVIORAL: 'behavioral',
  MIXED: 'mixed',
};

// Writing Types
export const WRITING_TYPES = {
  ESSAY: 'essay',
  EMAIL: 'email',
  RESUME: 'resume',
  LETTER: 'letter',
  ARTICLE: 'article',
  CREATIVE: 'creative',
};

// Achievement Categories
export const ACHIEVEMENT_CATEGORIES = {
  GRAMMAR: 'grammar',
  VOCABULARY: 'vocabulary',
  SPEAKING: 'speaking',
  WRITING: 'writing',
  STREAK: 'streak',
  LEVEL: 'level',
  SPECIAL: 'special',
};

// Achievement Rarity
export const ACHIEVEMENT_RARITY = {
  COMMON: 'common',
  RARE: 'rare',
  EPIC: 'epic',
  LEGENDARY: 'legendary',
};

// Certificate Types
export const CERTIFICATE_TYPES = {
  GRAMMAR: 'grammar',
  VOCABULARY: 'vocabulary',
  SPEAKING: 'speaking',
  WRITING: 'writing',
  COMPREHENSIVE: 'comprehensive',
};

// XP Points for Activities
export const XP_REWARDS = {
  GRAMMAR_EXERCISE: 10,
  VOCABULARY_WORD: 5,
  SPEAKING_SESSION: 15,
  WRITING_SUBMISSION: 20,
  INTERVIEW_SESSION: 25,
  DAILY_GOAL_COMPLETED: 50,
  PERFECT_SCORE: 100,
  STREAK_BONUS: 5, // Per day
};

// Score Thresholds
export const SCORE_THRESHOLDS = {
  EXCELLENT: 90,
  GOOD: 70,
  PASS: 50,
};

// Pagination
export const PAGINATION = {
  DEFAULT_PAGE: 1,
  DEFAULT_LIMIT: 20,
  MAX_LIMIT: 100,
};

// Local Storage Keys
export const STORAGE_KEYS = {
  TOKEN: 'token',
  USER: 'user',
  THEME: 'theme',
  LANGUAGE: 'language',
  WRITING_DRAFT: 'writing-draft',
};

// Theme Options
export const THEMES = {
  LIGHT: 'light',
  DARK: 'dark',
};

// Notification Types
export const NOTIFICATION_TYPES = {
  SUCCESS: 'success',
  ERROR: 'error',
  INFO: 'info',
  WARNING: 'warning',
};

// Date Formats
export const DATE_FORMATS = {
  FULL: 'MMMM d, yyyy',
  SHORT: 'MMM d, yyyy',
  TIME: 'h:mm a',
  FULL_WITH_TIME: 'MMMM d, yyyy h:mm a',
};

// Supported Languages
export const SUPPORTED_LANGUAGES = [
  { code: 'en', name: 'English', flag: '🇺🇸' },
];

// File Upload Limits
export const FILE_UPLOAD = {
  MAX_SIZE: 10 * 1024 * 1024, // 10MB
  ALLOWED_IMAGE_TYPES: ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'],
  ALLOWED_AUDIO_TYPES: ['audio/mp3', 'audio/wav', 'audio/ogg', 'audio/m4a', 'audio/webm'],
  ALLOWED_DOCUMENT_TYPES: ['application/pdf', 'application/msword', 'text/plain'],
};

// Error Messages
export const ERROR_MESSAGES = {
  NETWORK_ERROR: 'Network error. Please check your internet connection.',
  UNAUTHORIZED: 'You are not authorized to perform this action.',
  SESSION_EXPIRED: 'Your session has expired. Please login again.',
  SERVER_ERROR: 'Server error. Please try again later.',
  VALIDATION_ERROR: 'Please check your input and try again.',
  NOT_FOUND: 'The requested resource was not found.',
  FILE_TOO_LARGE: 'File size exceeds the maximum limit.',
  INVALID_FILE_TYPE: 'Invalid file type.',
};

// Success Messages
export const SUCCESS_MESSAGES = {
  LOGIN: 'Login successful!',
  LOGOUT: 'Logged out successfully',
  REGISTER: 'Registration successful!',
  PROFILE_UPDATED: 'Profile updated successfully',
  PASSWORD_CHANGED: 'Password changed successfully',
  EXERCISE_COMPLETED: 'Exercise completed!',
  ACHIEVEMENT_UNLOCKED: 'Achievement unlocked!',
  CERTIFICATE_EARNED: 'Certificate earned!',
  PROGRESS_SAVED: 'Progress saved successfully',
};

// Regex Patterns
export const REGEX_PATTERNS = {
  EMAIL: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  PASSWORD: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d@$!%*?&]{6,}$/,
  PHONE: /^[+]?[(]?[0-9]{3}[)]?[-\s.]?[0-9]{3}[-\s.]?[0-9]{4,6}$/,
  URL: /^(https?:\/\/)?([\da-z.-]+)\.([a-z.]{2,6})([/\w .-]*)*\/?$/,
};

// Social Media Links
export const SOCIAL_LINKS = {
  FACEBOOK: 'https://facebook.com',
  TWITTER: 'https://twitter.com',
  INSTAGRAM: 'https://instagram.com',
  LINKEDIN: 'https://linkedin.com',
  GITHUB: 'https://github.com',
};

// Feature Flags
export const FEATURES = {
  AI_TUTOR: true,
  GRAMMAR_TRAINER: true,
  VOCABULARY_BUILDER: true,
  SPEAKING_TRAINER: true,
  WRITING_TRAINER: true,
  INTERVIEW_TRAINER: true,
  GROUP_DISCUSSION: true,
  PUBLIC_SPEAKING: true,
  CERTIFICATES: true,
  LEADERBOARD: true,
  ACHIEVEMENTS: true,
  DARK_MODE: true,
  GOOGLE_LOGIN: false, // Set to true when configured
};

// Animation Durations (in milliseconds)
export const ANIMATION_DURATION = {
  FAST: 200,
  NORMAL: 300,
  SLOW: 500,
};

// Toast Configuration
export const TOAST_CONFIG = {
  DURATION: 4000,
  POSITION: 'top-right',
};

// Chart Colors
export const CHART_COLORS = {
  PRIMARY: '#667eea',
  SECONDARY: '#764ba2',
  SUCCESS: '#10b981',
  WARNING: '#f59e0b',
  ERROR: '#ef4444',
  INFO: '#3b82f6',
};

// Default Profile Picture
export const DEFAULT_PROFILE_PICTURE = 'https://ui-avatars.com/api/?name=User&background=667eea&color=fff';

// App Metadata
export const APP_METADATA = {
  TITLE: 'English Master AI - Learn English with AI',
  DESCRIPTION: 'Master English with AI-powered learning platform. Grammar, vocabulary, speaking, writing, and interview preparation.',
  KEYWORDS: 'English learning, AI tutor, grammar, vocabulary, speaking practice, writing assistance, interview preparation',
  AUTHOR: 'English Master AI',
  OG_IMAGE: '/og-image.png',
};

export default {
  API_URL,
  APP_NAME,
  APP_VERSION,
  ROUTES,
  USER_ROLES,
  GRAMMAR_CATEGORIES,
  DIFFICULTY_LEVELS,
  VOCABULARY_CATEGORIES,
  SPEAKING_TYPES,
  INTERVIEW_TYPES,
  WRITING_TYPES,
  ACHIEVEMENT_CATEGORIES,
  ACHIEVEMENT_RARITY,
  CERTIFICATE_TYPES,
  XP_REWARDS,
  SCORE_THRESHOLDS,
  PAGINATION,
  STORAGE_KEYS,
  THEMES,
  NOTIFICATION_TYPES,
  DATE_FORMATS,
  SUPPORTED_LANGUAGES,
  FILE_UPLOAD,
  ERROR_MESSAGES,
  SUCCESS_MESSAGES,
  REGEX_PATTERNS,
  SOCIAL_LINKS,
  FEATURES,
  ANIMATION_DURATION,
  TOAST_CONFIG,
  CHART_COLORS,
  DEFAULT_PROFILE_PICTURE,
  APP_METADATA,
};