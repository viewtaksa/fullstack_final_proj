const authService = require('../services/authService');
const catchAsync = require('../utils/catchAsync');
const { sendResponse, sendErrorResponse } = require('../utils/response');
const AppError = require('../utils/AppError');

const authController = {
  register: catchAsync(async (req, res, next) => {
    const { username, email, password, passwordConfirm } = req.body;

    // Validation
    if (!username || !email || !password || !passwordConfirm) {
      return sendErrorResponse(
        res,
        400,
        'Please provide all required fields'
      );
    }

    if (password !== passwordConfirm) {
      return sendErrorResponse(res, 400, 'Passwords do not match');
    }

    if (password.length < 6) {
      return sendErrorResponse(res, 400, 'Password must be at least 6 characters');
    }

    try {
      const { user, token } = await authService.register(username, email, password);

      // Set HTTP-only cookie
      res.cookie('jwt', token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'strict',
        maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
      });

      return sendResponse(res, 201, 'User registered successfully', {
        user,
      });
    } catch (error) {
      if (error.statusCode) {
        return sendErrorResponse(res, error.statusCode, error.message);
      }
      throw error;
    }
  }),

  login: catchAsync(async (req, res, next) => {
    const { email, password } = req.body;

    if (!email || !password) {
      return sendErrorResponse(res, 400, 'Please provide email and password');
    }

    try {
      const { user, token } = await authService.login(email, password);

      // Set HTTP-only cookie
      res.cookie('jwt', token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'strict',
        maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
      });

      return sendResponse(res, 200, 'User logged in successfully', {
        user,
      });
    } catch (error) {
      if (error.statusCode) {
        return sendErrorResponse(res, error.statusCode, error.message);
      }
      throw error;
    }
  }),

  logout: catchAsync(async (req, res, next) => {
    res.cookie('jwt', '', {
      httpOnly: true,
      expires: new Date(0),
    });

    return sendResponse(res, 200, 'User logged out successfully');
  }),

  getMe: catchAsync(async (req, res, next) => {
    const user = await authService.getUserById(req.user.id);

    return sendResponse(res, 200, 'User retrieved successfully', { user });
  }),

  getAllUsers: catchAsync(async (req, res, next) => {
    const users = await authService.getAllUsers();

    return sendResponse(res, 200, 'Users retrieved successfully', {
      users,
      total: users.length,
    });
  }),
};

module.exports = authController;
