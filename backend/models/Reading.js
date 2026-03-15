const mongoose = require('mongoose');

const readingSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Reading must belong to a user'],
    },
    cardId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'TarotCard',
      required: [true, 'Reading must have a card'],
    },
    isReversed: {
      type: Boolean,
      default: false,
    },
    notes: {
      type: String,
      maxlength: [500, 'Notes must not exceed 500 characters'],
    },
    userComments: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Comment',
      },
    ],
    commentCount: {
      type: Number,
      default: 0,
    },
    isDeleted: {
      type: Boolean,
      default: false,
      select: false,
    },
    createdAt: {
      type: Date,
      default: Date.now,
      index: true, // For efficient sorting
    },
    updatedAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

// Index for efficient sorting and pagination
readingSchema.index({ userId: 1, createdAt: -1 });
readingSchema.index({ cardId: 1 });

// Query to exclude soft-deleted readings
readingSchema.query.active = function () {
  return this.where({ isDeleted: false });
};

// Populate references
readingSchema.pre(/^find/, function (next) {
  if (this.options._recursed) {
    return next();
  }

  this.populate({
    path: 'userId',
    select: 'username email',
  }).populate({
    path: 'cardId',
    select: 'name meaning image arcana suit number',
  });

  next();
});

module.exports = mongoose.model('Reading', readingSchema);
