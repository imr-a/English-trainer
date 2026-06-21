import dotenv from 'dotenv';
import app from './src/app.js';
import connectDB from './src/config/database.js';
import logger from './src/utils/logger.js';

// Load environment variables
dotenv.config();

// Connect to database
connectDB();

// Get port from environment
const PORT = process.env.PORT || 5000;

// Start server
const server = app.listen(PORT, () => {
  logger.info(`Server running in ${process.env.NODE_ENV} mode on port ${PORT}`);
  console.log('\n' + '='.repeat(50));
  console.log(`🚀 Server Status: RUNNING`);
  console.log(`📝 Environment: ${process.env.NODE_ENV}`);
  console.log(`🌐 Port: ${PORT}`);
  console.log(`🔗 URL: http://localhost:${PORT}`);
  console.log(`💚 Health Check: http://localhost:${PORT}/health`);
  console.log(`📚 API Docs: http://localhost:${PORT}/api/docs`);
  console.log('='.repeat(50) + '\n');
});

// Handle server errors
server.on('error', (error) => {
  if (error.code === 'EADDRINUSE') {
    logger.error(`Port ${PORT} is already in use`);
    console.error(`❌ Error: Port ${PORT} is already in use`);
    process.exit(1);
  } else {
    logger.error('Server error:', error);
    console.error('❌ Server error:', error);
    process.exit(1);
  }
});

// Export server for testing
export default server;