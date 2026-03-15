const Reading = require('../models/Reading');
const TarotCard = require('../models/TarotCard');
const Comment = require('../models/Comment');
const AppError = require('../utils/AppError');
const mongoose = require('mongoose');

class ReadingService {
  async drawCard(userId) {
    const session = await mongoose.startSession();
    session.startTransaction();

    try {
      // Get random card using aggregation
      const randomCard = await TarotCard.aggregate([
        { $match: { isDeleted: false } },
        { $sample: { size: 1 } },
      ]);

      if (randomCard.length === 0) {
        throw new AppError('No cards available', 404);
      }

      const card = randomCard[0];
      
      // Randomly determine if card is reversed
      const isReversed = Math.random() < 0.5;

      // Create reading with transaction
      const reading = new Reading({
        userId,
        cardId: card._id,
        isReversed,
      });

      await reading.save({ session });
      await session.commitTransaction();

      // Populate and return
      await reading.populate('cardId');
      await reading.populate('userId', 'username email');

      return reading;
    } catch (error) {
      await session.abortTransaction();
      throw error;
    } finally {
      session.endSession();
    }
  }

  async getReadingHistory(userId, skip = 0, limit = 10) {
    const readings = await Reading.find({
      userId,
      isDeleted: false,
    })
      .skip(skip)
      .limit(limit)
      .sort({ createdAt: -1 })
      .populate('cardId')
      .populate('userComments');

    const total = await Reading.countDocuments({
      userId,
      isDeleted: false,
    });

    return { readings, total };
  }

  async getReadingById(readingId) {
    const reading = await Reading.findById(readingId)
      .where('isDeleted')
      .equals(false)
      .populate('cardId')
      .populate('userComments');

    if (!reading) {
      throw new AppError('Reading not found', 404);
    }

    return reading;
  }

  async deleteReading(readingId, hardDelete = false) {
    const reading = await Reading.findById(readingId);

    if (!reading) {
      throw new AppError('Reading not found', 404);
    }

    if (hardDelete) {
      // Hard delete reading and associated comments
      await Comment.deleteMany({ readingId });
      await Reading.findByIdAndDelete(readingId);
    } else {
      // Soft delete
      reading.isDeleted = true;
      await reading.save();
    }

    return reading;
  }

  async getReadingStatistics(userId) {
    const stats = await Reading.aggregate([
      { $match: { userId: new mongoose.Types.ObjectId(userId), isDeleted: false } },
      {
        $group: {
          _id: '$cardId',
          count: { $sum: 1 },
        },
      },
      { $sort: { count: -1 } },
      { $limit: 10 }, // Top 10 most drawn cards
      {
        $lookup: {
          from: 'tarotcards',
          localField: '_id',
          foreignField: '_id',
          as: 'card',
        },
      },
      { $unwind: '$card' },
      {
        $project: {
          _id: 0,
          cardId: '$_id',
          cardName: '$card.name',
          count: 1,
          arcana: '$card.arcana',
          suit: '$card.suit',
        },
      },
    ]);

    return stats;
  }

  async getGlobalStatistics() {
    const totalReadings = await Reading.countDocuments({ isDeleted: false });
    const totalCards = await TarotCard.countDocuments({ isDeleted: false });
    const totalComments = await Comment.countDocuments({ isDeleted: false });
    const totalUsers = await require('../models/User').countDocuments({
      isDeleted: false,
    });

    const mostDrawnCards = await Reading.aggregate([
      { $match: { isDeleted: false } },
      {
        $group: {
          _id: '$cardId',
          count: { $sum: 1 },
        },
      },
      { $sort: { count: -1 } },
      { $limit: 5 },
      {
        $lookup: {
          from: 'tarotcards',
          localField: '_id',
          foreignField: '_id',
          as: 'card',
        },
      },
      { $unwind: '$card' },
      {
        $project: {
          _id: 0,
          cardId: '$_id',
          cardName: '$card.name',
          count: 1,
        },
      },
    ]);

    return {
      totalReadings,
      totalCards,
      totalComments,
      totalUsers,
      mostDrawnCards,
    };
  }
}

module.exports = new ReadingService();
