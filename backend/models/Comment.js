const mongoose = require('mongoose');

const commentSchema = new mongoose.Schema(
  {
    readingId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Reading',
      required: [true, 'Comment must belong to a reading'],
      index: true,
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Comment must belong to a user'],
    },
    content: {
      type: String,
      required: [true, 'Please provide comment content'],
      minlength: [1, 'Comment must not be empty'],
      maxlength: [1000, 'Comment must not exceed 1000 characters'],
    },
    // For 2-level nested comments (parent comment)
    parentCommentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Comment',
      default: null,
    },
    // Track replies to this comment
    replies: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Comment',
      },
    ],
    isDeleted: {
      type: Boolean,
      default: false,
      select: false,
    },
    createdAt: {
      type: Date,
      default: Date.now,
      index: true,
    },
    updatedAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

// Index for efficient queries
commentSchema.index({ readingId: 1, createdAt: -1 });
commentSchema.index({ parentCommentId: 1 });

// Query to exclude soft-deleted comments
commentSchema.query.active = function () {
  return this.where({ isDeleted: false });
};

// Populate references
commentSchema.pre(/^find/, function (next) {
  if (this.options._recursed) {
    return next();
  }

  this.populate({
    path: 'userId',
    select: 'username',
  }).populate({
    path: 'replies',
    select: 'content userId createdAt',
    populate: {
      path: 'userId',
      select: 'username',
    },
  });

  next();
});

module.exports = mongoose.model('Comment', commentSchema);
