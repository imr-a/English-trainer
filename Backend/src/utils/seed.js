import dotenv from 'dotenv';
import connectDB from '../config/database.js';
import User from '../models/User.model.js';
import { GrammarTopic } from '../models/Grammar.model.js';
import { VocabularyWord } from '../models/Vocabulary.model.js';
import { InterviewQuestion } from '../models/Interview.model.js';
import { Achievement } from '../models/Achievement.model.js';
import logger from './logger.js';

dotenv.config();

// Sample data
const sampleUsers = [
  {
    name: 'Admin User',
    email: 'admin@englishmasterai.com',
    password: 'admin123',
    role: 'admin',
    level: 10,
    xp: 5000
  },
  {
    name: 'John Doe',
    email: 'john@example.com',
    password: 'password123',
    level: 5,
    xp: 1500
  }
];

const sampleGrammarTopics = [
  {
    title: 'Present Simple Tense',
    category: 'tenses',
    level: 'beginner',
    description: 'Learn about the present simple tense',
    content: {
      explanation: 'The present simple tense is used to describe habits, unchanging situations, general truths, and fixed arrangements.',
      rules: [
        'Add -s or -es to the base form for third person singular',
        'Use the base form for all other persons',
        'Form negatives with do not (don\'t) or does not (doesn\'t)',
        'Form questions with do or does'
      ],
      examples: [
        {
          sentence: 'I work in an office.',
          explanation: 'Base form for first person singular'
        },
        {
          sentence: 'She works in a hospital.',
          explanation: 'Add -s for third person singular'
        }
      ]
    },
    exercises: [
      {
        question: 'She _____ to school every day.',
        options: ['go', 'goes', 'going', 'gone'],
        correctAnswer: 1,
        explanation: 'Use "goes" for third person singular in present simple'
      },
      {
        question: 'They _____ football on weekends.',
        options: ['plays', 'play', 'playing', 'played'],
        correctAnswer: 1,
        explanation: 'Use base form "play" for third person plural'
      }
    ],
    order: 1
  },
  {
    title: 'Past Simple Tense',
    category: 'tenses',
    level: 'beginner',
    description: 'Master the past simple tense',
    content: {
      explanation: 'The past simple tense is used to describe completed actions in the past.',
      rules: [
        'Regular verbs add -ed to the base form',
        'Irregular verbs have special past forms',
        'Form negatives with did not (didn\'t)',
        'Form questions with did'
      ],
      examples: [
        {
          sentence: 'I walked to the store yesterday.',
          explanation: 'Regular verb: walk + ed'
        },
        {
          sentence: 'She went to Paris last year.',
          explanation: 'Irregular verb: go → went'
        }
      ]
    },
    exercises: [
      {
        question: 'I _____ a movie last night.',
        options: ['watch', 'watched', 'watching', 'watches'],
        correctAnswer: 1,
        explanation: 'Use past simple form "watched"'
      }
    ],
    order: 2
  }
];

const sampleVocabularyWords = [
  {
    word: 'achieve',
    pronunciation: '/əˈtʃiːv/',
    phoneticSpelling: 'uh-CHEEV',
    partOfSpeech: 'verb',
    definition: 'To successfully complete something or get a good result, especially by working hard',
    synonyms: ['accomplish', 'attain', 'reach', 'succeed'],
    antonyms: ['fail', 'lose'],
    examples: [
      'She achieved her goal of running a marathon.',
      'The company achieved record profits this year.',
      'It takes hard work to achieve success.'
    ],
    level: 'intermediate',
    category: 'general'
  },
  {
    word: 'amazing',
    pronunciation: '/əˈmeɪzɪŋ/',
    phoneticSpelling: 'uh-MAY-zing',
    partOfSpeech: 'adjective',
    definition: 'Very surprising, especially in a way that makes you feel pleasure or admiration',
    synonyms: ['wonderful', 'incredible', 'astonishing', 'remarkable'],
    antonyms: ['ordinary', 'boring', 'unremarkable'],
    examples: [
      'The view from the mountain was amazing.',
      'She has an amazing talent for music.',
      'It was an amazing performance.'
    ],
    level: 'beginner',
    category: 'general'
  },
  {
    word: 'collaborate',
    pronunciation: '/kəˈlæbəreɪt/',
    phoneticSpelling: 'kuh-LAB-uh-rayt',
    partOfSpeech: 'verb',
    definition: 'To work with another person or group in order to achieve or do something',
    synonyms: ['cooperate', 'team up', 'partner', 'work together'],
    antonyms: ['compete', 'oppose'],
    examples: [
      'Scientists from different countries collaborated on the research.',
      'We need to collaborate to finish this project on time.',
      'The two companies are collaborating on a new product.'
    ],
    level: 'intermediate',
    category: 'business'
  }
];

const sampleInterviewQuestions = [
  {
    category: 'hr',
    question: 'Tell me about yourself.',
    difficulty: 'easy',
    tips: [
      'Keep it professional and relevant to the job',
      'Start with your current situation',
      'Mention key achievements',
      'End with why you\'re interested in this position'
    ],
    sampleAnswer: 'I\'m a software developer with 5 years of experience...',
    keywords: ['background', 'experience', 'skills', 'achievements']
  },
  {
    category: 'hr',
    question: 'Why should we hire you?',
    difficulty: 'medium',
    tips: [
      'Highlight your unique qualifications',
      'Connect your skills to the job requirements',
      'Show enthusiasm for the role',
      'Provide specific examples'
    ],
    sampleAnswer: 'You should hire me because I bring a unique combination of...',
    keywords: ['qualifications', 'skills', 'value', 'contribution']
  },
  {
    category: 'behavioral',
    question: 'Describe a time when you faced a challenge at work and how you overcame it.',
    difficulty: 'medium',
    tips: [
      'Use the STAR method (Situation, Task, Action, Result)',
      'Choose a relevant example',
      'Focus on your actions and thought process',
      'Highlight the positive outcome'
    ],
    sampleAnswer: 'In my previous role, we faced a situation where...',
    keywords: ['problem-solving', 'resilience', 'adaptability', 'results']
  },
  {
    category: 'technical',
    question: 'Explain a complex technical concept in simple terms.',
    difficulty: 'hard',
    tips: [
      'Use analogies and examples',
      'Avoid jargon',
      'Check for understanding',
      'Be clear and concise'
    ],
    sampleAnswer: 'Let me explain this concept using an everyday example...',
    keywords: ['communication', 'technical knowledge', 'simplification']
  }
];

const sampleAchievements = [
  {
    name: 'First Steps',
    description: 'Complete your first lesson',
    icon: '🎯',
    category: 'special',
    condition: 'grammar_completed',
    conditionValue: 1,
    xpReward: 50,
    rarity: 'common'
  },
  {
    name: 'Grammar Master',
    description: 'Complete 10 grammar topics',
    icon: '📚',
    category: 'grammar',
    condition: 'grammar_completed',
    conditionValue: 10,
    xpReward: 200,
    rarity: 'rare'
  },
  {
    name: 'Word Wizard',
    description: 'Master 50 vocabulary words',
    icon: '📖',
    category: 'vocabulary',
    condition: 'vocabulary_mastered',
    conditionValue: 50,
    xpReward: 300,
    rarity: 'rare'
  },
  {
    name: 'Speaking Star',
    description: 'Complete 20 speaking sessions',
    icon: '🎤',
    category: 'speaking',
    condition: 'speaking_sessions',
    conditionValue: 20,
    xpReward: 250,
    rarity: 'rare'
  },
  {
    name: '7-Day Streak',
    description: 'Maintain a 7-day learning streak',
    icon: '🔥',
    category: 'streak',
    condition: 'streak_days',
    conditionValue: 7,
    xpReward: 100,
    rarity: 'common'
  },
  {
    name: '30-Day Streak',
    description: 'Maintain a 30-day learning streak',
    icon: '🔥🔥',
    category: 'streak',
    condition: 'streak_days',
    conditionValue: 30,
    xpReward: 500,
    rarity: 'epic'
  },
  {
    name: 'Level 10 Master',
    description: 'Reach level 10',
    icon: '⭐',
    category: 'level',
    condition: 'level_reached',
    conditionValue: 10,
    xpReward: 1000,
    rarity: 'epic'
  },
  {
    name: 'Perfect Score',
    description: 'Get a perfect score in any exercise',
    icon: '💯',
    category: 'special',
    condition: 'perfect_score',
    conditionValue: 1,
    xpReward: 150,
    rarity: 'rare'
  },
  {
    name: 'Writing Pro',
    description: 'Submit 15 writing pieces',
    icon: '✍️',
    category: 'writing',
    condition: 'writing_submissions',
    conditionValue: 15,
    xpReward: 200,
    rarity: 'rare'
  },
  {
    name: 'Interview Ready',
    description: 'Complete 10 interview practice sessions',
    icon: '💼',
    category: 'special',
    condition: 'interview_sessions',
    conditionValue: 10,
    xpReward: 300,
    rarity: 'epic'
  }
];

// Seed function
const seedDatabase = async () => {
  try {
    await connectDB();

    // Clear existing data
    console.log('🗑️  Clearing existing data...');
    await Promise.all([
      User.deleteMany({}),
      GrammarTopic.deleteMany({}),
      VocabularyWord.deleteMany({}),
      InterviewQuestion.deleteMany({}),
      Achievement.deleteMany({})
    ]);
    console.log('✅ Existing data cleared');

    // Seed users
    console.log('👥 Seeding users...');
    await User.create(sampleUsers);
    console.log('✅ Users seeded');

    // Seed grammar topics
    console.log('📚 Seeding grammar topics...');
    await GrammarTopic.create(sampleGrammarTopics);
    console.log('✅ Grammar topics seeded');

    // Seed vocabulary
    console.log('📖 Seeding vocabulary...');
    await VocabularyWord.create(sampleVocabularyWords);
    console.log('✅ Vocabulary seeded');

    // Seed interview questions
    console.log('💼 Seeding interview questions...');
    await InterviewQuestion.create(sampleInterviewQuestions);
    console.log('✅ Interview questions seeded');

    // Seed achievements
    console.log('🏆 Seeding achievements...');
    await Achievement.create(sampleAchievements);
    console.log('✅ Achievements seeded');

    console.log('\n✅ Database seeded successfully!');
    console.log('\nSample credentials:');
    console.log('Admin: admin@englishmasterai.com / admin123');
    console.log('User: john@example.com / password123');

    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    logger.error('Database seed error:', error);
    process.exit(1);
  }
};

// Run seeder
seedDatabase();