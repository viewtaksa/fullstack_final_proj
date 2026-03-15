const AppError = require('../utils/AppError');

// 404 Not Found middleware
const notFoundHandler = (req, res, next) => {
  const message = `Cannot find ${req.originalUrl} on this server!`;
  next(new AppError(message, 404));
};

module.exports = notFoundHandler;
