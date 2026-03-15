const mongoose = require('mongoose');

const tarotCardSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Please provide a card name'],
      unique: true,
      trim: true,
    },
    arcana: {
      type: String,
      enum: ['Major', 'Minor'],
      required: [true, 'Please specify arcana type'],
    },
    suit: {
      type: String,
      enum: ['Wands', 'Cups', 'Swords', 'Pentacles', 'None'],
      default: 'None', // Major arcana have no suit
    },
    number: {
      type: Number,
      required: [true, 'Please provide a card number'],
    },
    meaning: {
      upright: {
        type: String,
        required: [true, 'Please provide upright meaning'],
      },
      reversed: {
        type: String,
        required: [true, 'Please provide reversed meaning'],
      },
    },
    description: {
      type: String,
      required: [true, 'Please provide a description'],
    },
    image: {
      type: String, // URL to card image
    },
    keywords: [
      {
        type: String,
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
    },
    updatedAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

// Index for faster queries
tarotCardSchema.index({ name: 1, arcana: 1 });
tarotCardSchema.index({ suit: 1 });

// Query to exclude soft-deleted cards
tarotCardSchema.query.active = function () {
  return this.where({ isDeleted: false });
};

module.exports = mongoose.model('TarotCard', tarotCardSchema);
