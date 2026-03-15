const TarotCard = require('../models/TarotCard');
const AppError = require('../utils/AppError');

class TarotService {
  async getAllCards(filter = {}, skip = 0, limit = 10) {
    const query = { isDeleted: false, ...filter };
    
    const cards = await TarotCard.find(query)
      .skip(skip)
      .limit(limit)
      .sort({ arcana: 1, number: 1 });

    const total = await TarotCard.countDocuments(query);

    return { cards, total };
  }

  async getCardById(cardId) {
    const card = await TarotCard.findById(cardId).where('isDeleted').equals(false);

    if (!card) {
      throw new AppError('Tarot card not found', 404);
    }

    return card;
  }

  async createCard(cardData) {
    // Check if card already exists
    const existingCard = await TarotCard.findOne({
      name: cardData.name,
      isDeleted: false,
    });

    if (existingCard) {
      throw new AppError('Card with this name already exists', 409);
    }

    const card = new TarotCard(cardData);
    await card.save();

    return card;
  }

  async updateCard(cardId, updateData) {
    const card = await TarotCard.findById(cardId).where('isDeleted').equals(false);

    if (!card) {
      throw new AppError('Tarot card not found', 404);
    }

    // Update fields
    Object.assign(card, updateData);
    await card.save();

    return card;
  }

  async deleteCard(cardId, hardDelete = false) {
    const card = await TarotCard.findById(cardId);

    if (!card) {
      throw new AppError('Tarot card not found', 404);
    }

    if (hardDelete) {
      // Hard delete
      await TarotCard.findByIdAndDelete(cardId);
    } else {
      // Soft delete
      card.isDeleted = true;
      await card.save();
    }

    return card;
  }

  async getRandomCard() {
    // Use aggregation to get random card
    const cards = await TarotCard.aggregate([
      { $match: { isDeleted: false } },
      { $sample: { size: 1 } },
    ]);

    if (cards.length === 0) {
      throw new AppError('No cards available', 404);
    }

    return cards[0];
  }
}

module.exports = new TarotService();
