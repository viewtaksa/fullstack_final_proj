const express = require('express');
const cookieParser = require('cookie-parser');
const cors = require('cors');
const morgan = require('morgan');
const CircuitBreaker = require('./middleware/circuitBreaker');
const { apiLimiter } = require('./middleware/rateLimiter');
const noCache = require('./middleware/noCache');
const globalErrorHandler = require('./middleware/errorHandler');
const notFoundHandler = require('./middleware/notFoundHandler');

// Routes
const authRoutes = require('./routes/authRoutes');
const tarotRoutes = require('./routes/tarotRoutes');
const readingRoutes = require('./routes/readingRoutes');
const commentRoutes = require('./routes/commentRoutes');
const systemRoutes = require('./routes/systemRoutes');

const app = express();

// 1. MIDDLEWARE

// Security & Parsing
app.use(express.json({ limit: '10kb' }));
app.use(express.urlencoded({ limit: '10kb', extended: true }));
app.use(cookieParser());

// CORS
const allowedOrigins = (process.env.ALLOWED_ORIGINS || 'http://localhost:3000').split(',');
app.use(
  cors({
    origin: allowedOrigins,
    credentials: true,
    optionsSuccessStatus: 200,
  })
);

// Logging
if (process.env.NODE_ENV === 'development') {
  app.use(morgan('dev'));
} else {
  app.use(morgan('combined'));
}

// Circuit Breaker for IP abuse protection
// Much higher threshold in development to allow testing
const circuitBreaker = new CircuitBreaker(
  process.env.NODE_ENV === 'development' ? 500 : (process.env.CIRCUIT_BREAKER_THRESHOLD || 5),
  process.env.NODE_ENV === 'development' ? 3600000 : (process.env.CIRCUIT_BREAKER_TIMEOUT || 60000)
);
app.use(circuitBreaker.middleware());

// API Rate Limiting
app.use('/api/', apiLimiter);

// Disable caching for dynamic/user-specific endpoints
app.use('/api/auth/', noCache);
app.use('/api/readings/', noCache);
app.use('/api/comments/', noCache);

// 2. ROUTES

app.get('/', (req, res) => {
  res.status(200).json({
    status: 'success',
    message: 'SimpleTarot Backend API',
    version: '1.0.0',
    endpoints: {
      auth: '/api/auth',
      cards: '/api/cards',
      readings: '/api/readings',
      comments: '/api/comments',
      system: '/api/system-info',
    },
  });
});

app.use('/api/auth', authRoutes);
app.use('/api/cards', tarotRoutes);
app.use('/api/readings', readingRoutes);
app.use('/api/comments', commentRoutes);
app.use('/api/system', systemRoutes);

// 3. ERROR HANDLING

// 404 Not Found
app.use('*', notFoundHandler);

// Global Error Handler (must be last)
app.use(globalErrorHandler);

module.exports = app;
