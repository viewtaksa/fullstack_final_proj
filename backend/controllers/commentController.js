const commentService = require('../services/commentService');
const catchAsync = require('../utils/catchAsync');
const { sendResponse, sendErrorResponse } = require('../utils/response');

const commentController = {
  createComment: catchAsync(async (req, res, next) => {
    const { readingId } = req.params;
    const { content, parentCommentId } = req.body;

    if (!content) {
      return sendErrorResponse(res, 400, 'Please provide comment content');
    }

    try {
      const comment = await commentService.createComment(
        readingId,
        req.user.id,
        content,
        parentCommentId
      );

      return sendResponse(res, 201, 'Comment created successfully', { comment });
    } catch (error) {
      if (error.statusCode) {
        return sendErrorResponse(res, error.statusCode, error.message);
      }
      throw error;
    }
  }),

  getComments: catchAsync(async (req, res, next) => {
    const { readingId } = req.params;

    const comments = await commentService.getCommentsForReading(readingId);

    return sendResponse(res, 200, 'Comments retrieved successfully', {
      comments,
      total: comments.length,
    });
  }),

  deleteComment: catchAsync(async (req, res, next) => {
    const { commentId } = req.params;
    const hardDelete = req.query.hard === 'true';

    try {
      const comment = await commentService.deleteComment(commentId, hardDelete);

      return sendResponse(res, 200, 'Comment deleted successfully', { comment });
    } catch (error) {
      if (error.statusCode) {
        return sendErrorResponse(res, error.statusCode, error.message);
      }
      throw error;
    }
  }),
};

module.exports = commentController;
