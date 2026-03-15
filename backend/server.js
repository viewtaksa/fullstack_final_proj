const dotenv = require('dotenv');

// Load environment variables
dotenv.config();

const app = require('./app');
const connectDatabase = require('./config/database');

// Handle uncaught exceptions
process.on('uncaughtException', (err) => {
  console.error('❌ UNCAUGHT EXCEPTION! Shutting down...');
  console.error(err.name, err.message);
  process.exit(1);
});

// Connect to database
connectDatabase();

const PORT = process.env.PORT || 5001;

const server = app.listen(PORT, () => {
  console.log(`
╔════════════════════════════════════════════════════════╗
║          🔮 SimpleTarot Backend Server 🔮             ║
╠════════════════════════════════════════════════════════╣
║ Environment: ${process.env.NODE_ENV || 'development'}${' '.repeat(20 + (process.env.NODE_ENV || 'development').length < 25 ? Math.max(0, 20 - (process.env.NODE_ENV || 'development').length) : 0)} ║
║ Server running on: http://localhost:${PORT}${''.padEnd(Math.max(0, 45 - PORT.toString().length))} ║
║ Database: Connected                                    ║
║ API Status: Ready                                      ║
╚════════════════════════════════════════════════════════╝
  `);
});

// Handle unhandled promise rejections
process.on('unhandledRejection', (err) => {
  console.error('❌ UNHANDLED REJECTION! Shutting down...');
  console.error(err.name, err.message);
  server.close(() => {
    process.exit(1);
  });
});

// Graceful shutdown
process.on('SIGTERM', () => {
  console.log('😴 SIGTERM received. Shutting down gracefully...');
  server.close(() => {
    console.log('✅ Process terminated successfully.');
  });
});
