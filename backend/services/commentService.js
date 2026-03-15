const Comment = require('../models/Comment');
const Reading = require('../models/Reading');
const AppError = require('../utils/AppError');

class CommentService {
  async createComment(readingId, userId, content, parentCommentId = null) {
    // Verify reading exists
    const reading = await Reading.findById(readingId).where('isDeleted').equals(false);

    if (!reading) {
      throw new AppError('Reading not found', 404);
    }

    // If this is a reply, verify parent comment exists
    if (parentCommentId) {
      const parentComment = await Comment.findById(parentCommentId)
        .where('isDeleted')
        .equals(false);

      if (!parentComment) {
        throw new AppError('Parent comment not found', 404);
      }

      // Ensure we don't go deeper than 2 levels (no reply to reply)
      if (parentComment.parentCommentId) {
        throw new AppError('You can only reply to top-level comments', 400);
      }
    }

    // Create comment
    const comment = new Comment({
      readingId,
      userId,
      content,
      parentCommentId,
    });

    await comment.save();

    // Add comment to reading
    reading.userComments.push(comment._id);
    reading.commentCount += 1;
    await reading.save();

    // If this is a reply, add to parent comment's replies
    if (parentCommentId) {
      await Comment.findByIdAndUpdate(parentCommentId, {
        $push: { replies: comment._id },
      });
    }

    await comment.populate('userId', 'username');

    return comment;
  }

  async getCommentsForReading(readingId) {
    // Get only top-level comments (parentCommentId is null)
    const comments = await Comment.find({
      readingId,
      parentCommentId: null,
      isDeleted: false,
    })
      .sort({ createdAt: -1 })
      .populate('userId', 'username')
      .populate({
        path: 'replies',
        match: { isDeleted: false },
        select: 'content userId createdAt',
        populate: {
          path: 'userId',
          select: 'username',
        },
      });

    return comments;
  }

  async deleteComment(commentId, hardDelete = false) {
    const comment = await Comment.findById(commentId);

    if (!comment) {
      throw new AppError('Comment not found', 404);
    }

    if (hardDelete) {
      // Hard delete comment and its replies
      if (comment.parentCommentId === null) {
        // Delete parent and all its replies
        await Comment.deleteMany({
          $or: [{ _id: commentId }, { parentCommentId: commentId }],
        });
      } else {
        // Just delete the reply
        await Comment.findByIdAndDelete(commentId);
      }
    } else {
      // Soft delete
      comment.isDeleted = true;
      await comment.save();

      // Update reply count in reading
      const reading = await Reading.findById(comment.readingId);
      if (reading) {
        reading.commentCount = Math.max(0, reading.commentCount - 1);
        await reading.save();
      }
    }

    return comment;
  }

  async getCommentById(commentId) {
    const comment = await Comment.findById(commentId)
      .where('isDeleted')
      .equals(false);

    if (!comment) {
      throw new AppError('Comment not found', 404);
    }

    return comment;
  }
}

module.exports = new CommentService();
