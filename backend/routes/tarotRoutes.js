const express = require('express');
const tarotController = require('../controllers/tarotController');
const protect = require('../middleware/protect');
const restrictTo = require('../middleware/restrictTo');

const router = express.Router();

// Public routes
router.get('/', tarotController.getAllCards);
router.get('/:id', tarotController.getCardById);

// Admin routes
router.post('/', protect, restrictTo('admin'), tarotController.createCard);
router.patch('/:id', protect, restrictTo('admin'), tarotController.updateCard);
router.delete('/:id', protect, restrictTo('admin'), tarotController.deleteCard);

module.exports = router;
