const express = require('express');
const authController = require('../controllers/authController');
const protect = require('../middleware/protect');
const { loginLimiter } = require('../middleware/rateLimiter');

const router = express.Router();

router.post('/register', authController.register);
router.post('/login', loginLimiter, authController.login);
router.post('/logout', protect, authController.logout);
router.get('/me', protect, authController.getMe);
router.get('/users', protect, authController.getAllUsers);

module.exports = router;
