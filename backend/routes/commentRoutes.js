const express = require('express');
const commentController = require('../controllers/commentController');
const protect = require('../middleware/protect');

const router = express.Router();

// All comment routes require authentication
router.use(protect);

// Get comments for a reading
router.get('/:readingId', commentController.getComments);

// Create comment on a reading
router.post('/:readingId', commentController.createComment);

// Delete a comment
router.delete('/:commentId', commentController.deleteComment);

module.exports = router;
