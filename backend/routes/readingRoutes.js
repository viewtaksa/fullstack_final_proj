const express = require('express');
const readingController = require('../controllers/readingController');
const protect = require('../middleware/protect');

const router = express.Router();

// All reading routes require authentication
router.use(protect);

// Draw a card
router.post('/draw', readingController.drawCard);

// Get reading history with pagination
router.get('/', readingController.getReadingHistory);

// Get single reading
router.get('/:id', readingController.getReadingById);

// Delete reading
router.delete('/:id', readingController.deleteReading);

// Get user statistics
router.get('/stats/me', readingController.getStatistics);

module.exports = router;
