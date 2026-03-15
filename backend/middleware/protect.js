const { verifyToken } = require('../config/jwt');
const User = require('../models/User');
const AppError = require('../utils/AppError');
const catchAsync = require('../utils/catchAsync');

const protect = catchAsync(async (req, res, next) => {
  let token;

  // Get token from cookie or Authorization header
  if (req.cookies.jwt) {
    token = req.cookies.jwt;
  } else if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    token = req.headers.authorization.split(' ')[1];
  }

  if (!token) {
    return next(new AppError('You are not logged in. Please log in to get access.', 401));
  }

  // Verify token
  const decoded = verifyToken(token);

  if (!decoded) {
    return next(new AppError('Invalid or expired token. Please log in again.', 401));
  }

  // Check if user still exists
  const user = await User.findById(decoded.id).where('isDeleted').equals(false);

  if (!user) {
    return next(new AppError('User no longer exists.', 401));
  }

  // Grant access to protected route
  req.user = {
    id: user._id,
    username: user.username,
    email: user.email,
    role: user.role,
  };

  next();
});

module.exports = protect;
