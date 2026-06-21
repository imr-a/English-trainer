import nodemailer from 'nodemailer';
import logger from '../utils/logger.js';
import dotenv from 'dotenv';

dotenv.config();

// Create reusable transporter
const createTransporter = () => {
  return nodemailer.createTransport({
    host: process.env.EMAIL_HOST,
    port: process.env.EMAIL_PORT,
    secure: false, // true for 465, false for other ports
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASSWORD,
    },
  });
};

class EmailService {
  // Send generic email
  async sendEmail({ to, subject, html, text }) {
    try {
      const transporter = createTransporter();

      const mailOptions = {
        from: `"English Master AI" <${process.env.EMAIL_FROM || process.env.EMAIL_USER}>`,
        to,
        subject,
        text,
        html,
      };

      const info = await transporter.sendMail(mailOptions);
      logger.info(`Email sent: ${info.messageId} to ${to}`);
      return info;
    } catch (error) {
      logger.error('Email sending error:', error);
      throw new Error('Failed to send email');
    }
  }

  // Welcome email
  async sendWelcomeEmail(user) {
    const subject = 'Welcome to English Master AI! 🎉';
    const html = `
      <!DOCTYPE html>
      <html>
        <head>
          <style>
            body {
              font-family: 'Arial', sans-serif;
              line-height: 1.6;
              color: #333;
              max-width: 600px;
              margin: 0 auto;
              padding: 20px;
            }
            .header {
              background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
              color: white;
              padding: 30px;
              text-align: center;
              border-radius: 10px 10px 0 0;
            }
            .content {
              background: #f9f9f9;
              padding: 30px;
              border-radius: 0 0 10px 10px;
            }
            .button {
              display: inline-block;
              padding: 12px 30px;
              background: #667eea;
              color: white;
              text-decoration: none;
              border-radius: 5px;
              margin: 20px 0;
            }
            .feature {
              background: white;
              padding: 15px;
              margin: 10px 0;
              border-left: 4px solid #667eea;
              border-radius: 5px;
            }
            .footer {
              text-align: center;
              padding: 20px;
              color: #666;
              font-size: 12px;
            }
          </style>
        </head>
        <body>
          <div class="header">
            <h1>🎓 Welcome to English Master AI!</h1>
          </div>
          <div class="content">
            <h2>Hi ${user.name}! 👋</h2>
            <p>Welcome aboard! We're thrilled to have you join our community of English learners.</p>
            
            <p>With English Master AI, you'll have access to:</p>
            
            <div class="feature">
              <strong>🤖 AI-Powered Chat Tutor</strong>
              <p>Get instant help with grammar, vocabulary, and more!</p>
            </div>
            
            <div class="feature">
              <strong>🎤 Speaking Practice</strong>
              <p>Improve your pronunciation and fluency with AI feedback.</p>
            </div>
            
            <div class="feature">
              <strong>✍️ Writing Assistant</strong>
              <p>Get detailed corrections and suggestions for your writing.</p>
            </div>
            
            <div class="feature">
              <strong>💼 Interview Preparation</strong>
              <p>Practice with realistic interview scenarios.</p>
            </div>
            
            <div class="feature">
              <strong>📚 Grammar & Vocabulary</strong>
              <p>Master English fundamentals with interactive lessons.</p>
            </div>
            
            <div class="feature">
              <strong>🏆 Gamification</strong>
              <p>Earn XP, unlock achievements, and track your progress!</p>
            </div>
            
            <p style="text-align: center;">
              <a href="${process.env.FRONTEND_URL}/dashboard" class="button">
                Get Started Now!
              </a>
            </p>
            
            <p>Your current stats:</p>
            <ul>
              <li>Level: ${user.level}</li>
              <li>XP: ${user.xp}</li>
              <li>Streak: ${user.streak.currentStreak} days</li>
            </ul>
            
            <p><strong>Pro Tip:</strong> Set daily goals to track your progress and stay motivated!</p>
            
            <p>If you have any questions, feel free to reach out to our support team.</p>
            
            <p>Happy learning!</p>
            <p><strong>The English Master AI Team</strong></p>
          </div>
          <div class="footer">
            <p>© ${new Date().getFullYear()} English Master AI. All rights reserved.</p>
            <p>You're receiving this email because you signed up for English Master AI.</p>
          </div>
        </body>
      </html>
    `;

    return this.sendEmail({
      to: user.email,
      subject,
      html,
      text: `Welcome to English Master AI, ${user.name}! Start your learning journey today.`
    });
  }

  // Password reset email
  async sendPasswordResetEmail(user, resetToken) {
    const resetUrl = `${process.env.FRONTEND_URL}/reset-password/${resetToken}`;
    const subject = 'Password Reset Request';
    
    const html = `
      <!DOCTYPE html>
      <html>
        <head>
          <style>
            body {
              font-family: 'Arial', sans-serif;
              line-height: 1.6;
              color: #333;
              max-width: 600px;
              margin: 0 auto;
              padding: 20px;
            }
            .container {
              background: #f9f9f9;
              padding: 30px;
              border-radius: 10px;
              border: 1px solid #ddd;
            }
            .button {
              display: inline-block;
              padding: 12px 30px;
              background: #667eea;
              color: white;
              text-decoration: none;
              border-radius: 5px;
              margin: 20px 0;
            }
            .warning {
              background: #fff3cd;
              border-left: 4px solid #ffc107;
              padding: 15px;
              margin: 20px 0;
            }
          </style>
        </head>
        <body>
          <div class="container">
            <h2>🔒 Password Reset Request</h2>
            <p>Hi ${user.name},</p>
            <p>You recently requested to reset your password for your English Master AI account.</p>
            
            <p style="text-align: center;">
              <a href="${resetUrl}" class="button">Reset Password</a>
            </p>
            
            <p>Or copy and paste this link into your browser:</p>
            <p style="word-break: break-all; color: #667eea;">${resetUrl}</p>
            
            <div class="warning">
              <strong>⚠️ Security Notice:</strong>
              <p>This link will expire in 1 hour for security reasons.</p>
              <p>If you didn't request a password reset, please ignore this email or contact support if you have concerns.</p>
            </div>
            
            <p>Best regards,<br><strong>English Master AI Team</strong></p>
          </div>
        </body>
      </html>
    `;

    return this.sendEmail({
      to: user.email,
      subject,
      html,
      text: `Reset your password: ${resetUrl}`
    });
  }

  // Achievement unlocked email
  async sendAchievementEmail(user, achievement) {
    const subject = `🏆 Achievement Unlocked: ${achievement.name}!`;
    
    const html = `
      <!DOCTYPE html>
      <html>
        <head>
          <style>
            body {
              font-family: 'Arial', sans-serif;
              line-height: 1.6;
              color: #333;
              max-width: 600px;
              margin: 0 auto;
              padding: 20px;
            }
            .achievement-card {
              background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
              color: white;
              padding: 40px;
              text-align: center;
              border-radius: 10px;
              margin: 20px 0;
            }
            .achievement-icon {
              font-size: 80px;
              margin: 20px 0;
            }
            .stats {
              background: #f9f9f9;
              padding: 20px;
              border-radius: 10px;
              margin: 20px 0;
            }
          </style>
        </head>
        <body>
          <div class="achievement-card">
            <div class="achievement-icon">${achievement.icon || '🏆'}</div>
            <h1>Achievement Unlocked!</h1>
            <h2>${achievement.name}</h2>
            <p>${achievement.description}</p>
            <p style="font-size: 24px; margin-top: 20px;">+${achievement.xpReward} XP</p>
          </div>
          
          <div class="stats">
            <h3>Your Progress</h3>
            <p><strong>Current Level:</strong> ${user.level}</p>
            <p><strong>Total XP:</strong> ${user.xp}</p>
            <p><strong>Achievements:</strong> ${user.achievements.length}</p>
          </div>
          
          <p>Keep up the great work, ${user.name}! 🎉</p>
          
          <p style="text-align: center;">
            <a href="${process.env.FRONTEND_URL}/dashboard" style="display: inline-block; padding: 12px 30px; background: #667eea; color: white; text-decoration: none; border-radius: 5px;">
              View Dashboard
            </a>
          </p>
        </body>
      </html>
    `;

    return this.sendEmail({
      to: user.email,
      subject,
      html,
      text: `Congratulations! You've unlocked the achievement: ${achievement.name}`
    });
  }

  // Streak reminder email
  async sendStreakReminderEmail(user) {
    const subject = '🔥 Don\'t Break Your Streak!';
    
    const html = `
      <!DOCTYPE html>
      <html>
        <head>
          <style>
            body {
              font-family: 'Arial', sans-serif;
              line-height: 1.6;
              color: #333;
              max-width: 600px;
              margin: 0 auto;
              padding: 20px;
            }
            .streak-card {
              background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
              color: white;
              padding: 40px;
              text-align: center;
              border-radius: 10px;
              margin: 20px 0;
            }
            .flame {
              font-size: 80px;
            }
          </style>
        </head>
        <body>
          <div class="streak-card">
            <div class="flame">🔥</div>
            <h2>Your ${user.streak.currentStreak}-Day Streak is at Risk!</h2>
            <p>Don't let it break! Complete at least one activity today to keep your streak alive.</p>
          </div>
          
          <h3>Quick Activities (5-10 minutes):</h3>
          <ul>
            <li>📝 Complete a grammar exercise</li>
            <li>📚 Learn 5 new vocabulary words</li>
            <li>🎤 Practice speaking for 5 minutes</li>
            <li>✍️ Write a short paragraph</li>
          </ul>
          
          <p style="text-align: center;">
            <a href="${process.env.FRONTEND_URL}/dashboard" style="display: inline-block; padding: 12px 30px; background: #f5576c; color: white; text-decoration: none; border-radius: 5px;">
              Continue Learning
            </a>
          </p>
          
          <p><strong>Remember:</strong> Consistency is key to mastering English! 💪</p>
        </body>
      </html>
    `;

    return this.sendEmail({
      to: user.email,
      subject,
      html,
      text: `Don't break your ${user.streak.currentStreak}-day streak! Complete an activity today.`
    });
  }

  // Certificate email
  async sendCertificateEmail(user, certificate) {
    const subject = `🎓 Your English Master AI Certificate is Ready!`;
    
    const html = `
      <!DOCTYPE html>
      <html>
        <head>
          <style>
            body {
              font-family: 'Arial', sans-serif;
              line-height: 1.6;
              color: #333;
              max-width: 600px;
              margin: 0 auto;
              padding: 20px;
            }
            .certificate-header {
              background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
              color: white;
              padding: 40px;
              text-align: center;
              border-radius: 10px;
            }
            .certificate-details {
              background: #f9f9f9;
              padding: 30px;
              border-radius: 10px;
              margin: 20px 0;
            }
          </style>
        </head>
        <body>
          <div class="certificate-header">
            <h1>🎓 Congratulations!</h1>
            <p style="font-size: 18px;">You've earned a certificate!</p>
          </div>
          
          <div class="certificate-details">
            <h2>Certificate Details</h2>
            <p><strong>Type:</strong> ${certificate.type}</p>
            <p><strong>Level:</strong> ${certificate.level}</p>
            <p><strong>Certificate ID:</strong> ${certificate.certificateId}</p>
            <p><strong>Issue Date:</strong> ${new Date(certificate.issueDate).toLocaleDateString()}</p>
            <p><strong>Score:</strong> ${certificate.score}/100</p>
          </div>
          
          <p>This certificate validates your proficiency in English ${certificate.type}.</p>
          
          <p style="text-align: center;">
            <a href="${certificate.verificationUrl}" style="display: inline-block; padding: 12px 30px; background: #667eea; color: white; text-decoration: none; border-radius: 5px; margin: 10px;">
              View Certificate
            </a>
            <a href="${certificate.pdfUrl}" style="display: inline-block; padding: 12px 30px; background: #28a745; color: white; text-decoration: none; border-radius: 5px; margin: 10px;">
              Download PDF
            </a>
          </p>
          
          <p>Share your achievement on social media and inspire others! 🎉</p>
          
          <p>Congratulations on your hard work, ${user.name}!</p>
        </body>
      </html>
    `;

    return this.sendEmail({
      to: user.email,
      subject,
      html,
      text: `Congratulations! Your certificate is ready. Certificate ID: ${certificate.certificateId}`
    });
  }

  // Weekly progress report
  async sendWeeklyProgressEmail(user, stats) {
    const subject = '📊 Your Weekly English Learning Report';
    
    const html = `
      <!DOCTYPE html>
      <html>
        <head>
          <style>
            body {
              font-family: 'Arial', sans-serif;
              line-height: 1.6;
              color: #333;
              max-width: 600px;
              margin: 0 auto;
              padding: 20px;
            }
            .stat-card {
              background: #f9f9f9;
              padding: 20px;
              margin: 10px 0;
              border-radius: 10px;
              border-left: 4px solid #667eea;
            }
            .progress-bar {
              background: #e0e0e0;
              height: 20px;
              border-radius: 10px;
              overflow: hidden;
              margin: 10px 0;
            }
            .progress-fill {
              background: linear-gradient(90deg, #667eea, #764ba2);
              height: 100%;
              transition: width 0.3s;
            }
          </style>
        </head>
        <body>
          <h1>📊 Your Weekly Progress Report</h1>
          <p>Hi ${user.name}! Here's what you accomplished this week:</p>
          
          <div class="stat-card">
            <h3>🎯 XP Earned</h3>
            <p style="font-size: 24px; color: #667eea; margin: 0;">${stats.xpEarned}</p>
          </div>
          
          <div class="stat-card">
            <h3>⏱️ Time Spent Learning</h3>
            <p style="font-size: 24px; color: #667eea; margin: 0;">${stats.minutesSpent} minutes</p>
          </div>
          
          <div class="stat-card">
            <h3>✅ Activities Completed</h3>
            <ul>
              <li>Grammar Exercises: ${stats.grammarExercises}</li>
              <li>Vocabulary Words: ${stats.vocabularyWords}</li>
              <li>Speaking Minutes: ${stats.speakingMinutes}</li>
              <li>Writing Submissions: ${stats.writingSubmissions}</li>
            </ul>
          </div>
          
          <div class="stat-card">
            <h3>📈 Average Scores</h3>
            <ul>
              <li>Grammar: ${stats.averageScores.grammar}%</li>
              <li>Speaking: ${stats.averageScores.speaking}%</li>
              <li>Writing: ${stats.averageScores.writing}%</li>
            </ul>
          </div>
          
          <div class="stat-card">
            <h3>🔥 Current Streak</h3>
            <p style="font-size: 24px; color: #f5576c; margin: 0;">${user.streak.currentStreak} days</p>
          </div>
          
          <p style="background: #e7f3ff; padding: 15px; border-radius: 10px; border-left: 4px solid #2196F3;">
            <strong>💡 Tip for Next Week:</strong> ${this.getWeeklyTip(stats)}
          </p>
          
          <p style="text-align: center;">
            <a href="${process.env.FRONTEND_URL}/progress" style="display: inline-block; padding: 12px 30px; background: #667eea; color: white; text-decoration: none; border-radius: 5px;">
              View Detailed Progress
            </a>
          </p>
          
          <p>Keep up the excellent work! 🌟</p>
        </body>
      </html>
    `;

    return this.sendEmail({
      to: user.email,
      subject,
      html,
      text: `Your weekly progress: ${stats.xpEarned} XP earned, ${stats.minutesSpent} minutes studied.`
    });
  }

  // Daily reminder email
  async sendDailyReminderEmail(user) {
    const subject = '📚 Time for Your Daily English Practice!';
    
    const html = `
      <!DOCTYPE html>
      <html>
        <head>
          <style>
            body {
              font-family: 'Arial', sans-serif;
              line-height: 1.6;
              color: #333;
              max-width: 600px;
              margin: 0 auto;
              padding: 20px;
            }
            .daily-card {
              background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
              color: white;
              padding: 30px;
              text-align: center;
              border-radius: 10px;
            }
            .goal-item {
              background: white;
              color: #333;
              padding: 15px;
              margin: 10px 0;
              border-radius: 5px;
            }
          </style>
        </head>
        <body>
          <div class="daily-card">
            <h2>📚 Daily Learning Reminder</h2>
            <p>Hi ${user.name}! Ready to practice today?</p>
          </div>
          
          <h3>Your Daily Goals:</h3>
          <div class="goal-item">
            ✍️ Complete ${user.dailyGoals.grammarExercises} grammar exercises
          </div>
          <div class="goal-item">
            📖 Learn ${user.dailyGoals.vocabularyWords} new words
          </div>
          <div class="goal-item">
            🎤 Practice speaking for ${user.dailyGoals.speakingMinutes} minutes
          </div>
          <div class="goal-item">
            ✏️ Complete ${user.dailyGoals.writingExercises} writing exercises
          </div>
          
          <p style="text-align: center; margin-top: 30px;">
            <a href="${process.env.FRONTEND_URL}/dashboard" style="display: inline-block; padding: 12px 30px; background: #667eea; color: white; text-decoration: none; border-radius: 5px;">
              Start Learning
            </a>
          </p>
          
          <p><em>"Success is the sum of small efforts repeated day in and day out." - Robert Collier</em></p>
        </body>
      </html>
    `;

    return this.sendEmail({
      to: user.email,
      subject,
      html,
      text: `Time for your daily English practice! Complete your goals today.`
    });
  }

  // Helper method to get weekly tip
  getWeeklyTip(stats) {
    if (stats.grammarExercises < 10) {
      return 'Focus on completing more grammar exercises to strengthen your foundation.';
    } else if (stats.speakingMinutes < 30) {
      return 'Try to practice speaking more - aim for at least 5 minutes daily!';
    } else if (stats.vocabularyWords < 20) {
      return 'Expand your vocabulary by learning at least 5 new words each day.';
    } else if (stats.writingSubmissions < 3) {
      return 'Practice writing more to improve your composition skills.';
    } else {
      return 'You\'re doing great! Consider challenging yourself with more advanced topics.';
    }
  }

  // Contact form email
  async sendContactFormEmail(name, email, message) {
    const subject = 'New Contact Form Submission';
    
    const html = `
      <!DOCTYPE html>
      <html>
        <body style="font-family: Arial, sans-serif; padding: 20px;">
          <h2>New Contact Form Submission</h2>
          <p><strong>From:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Message:</strong></p>
          <p style="background: #f9f9f9; padding: 20px; border-radius: 5px;">${message}</p>
        </body>
      </html>
    `;

    return this.sendEmail({
      to: process.env.EMAIL_USER,
      subject,
      html,
      text: `Contact form from ${name} (${email}): ${message}`
    });
  }
}

export default new EmailService();