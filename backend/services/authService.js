const User = require('../models/User');
const { generateToken } = require('../config/jwt');
const AppError = require('../utils/AppError');

class AuthService {
  async register(username, email, password) {
    // Check if user already exists
    const existingUser = await User.findOne({
      $or: [{ email }, { username }],
    });

    if (existingUser) {
      throw new AppError('User already exists with that email or username', 409);
    }

    // Create new user
    const user = new User({
      username,
      email,
      password,
    });

    await user.save();

    // Generate JWT token
    const token = generateToken(user._id, user.role);

    return {
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
        role: user.role,
      },
      token,
    };
  }

  async login(email, password) {
    // Validate input
    if (!email || !password) {
      throw new AppError('Please provide email and password', 400);
    }

    // Find user by email and include password field
    const user = await User.findOne({ email, isDeleted: false }).select(
      '+password'
    );

    // Check if user exists
    if (!user) {
      throw new AppError('Invalid email or password', 401);
    }

    // Check if account is locked
    if (user.isAccountLocked()) {
      throw new AppError(
        'Account is locked due to too many login attempts. Try again later.',
        429
      );
    }

    // Check password
    const isPasswordValid = await user.comparePassword(password);

    if (!isPasswordValid) {
      // Increment login attempts
      await user.incLoginAttempts();
      throw new AppError('Invalid email or password', 401);
    }

    // Reset login attempts on successful login
    if (user.loginAttempts > 0) {
      await user.resetLoginAttempts();
    }

    // Generate JWT token
    const token = generateToken(user._id, user.role);

    return {
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
        role: user.role,
      },
      token,
    };
  }

  async getUserById(userId) {
    const user = await User.findById(userId).where('isDeleted').equals(false);

    if (!user) {
      throw new AppError('User not found', 404);
    }

    return user;
  }

  async getAllUsers(filter = {}) {
    const query = { isDeleted: false, ...filter };
    const users = await User.find(query).select('-password -loginAttempts -lockUntil');
    return users;
  }
}

module.exports = new AuthService();
