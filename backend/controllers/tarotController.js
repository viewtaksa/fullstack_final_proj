const tarotService = require('../services/tarotService');
const catchAsync = require('../utils/catchAsync');
const { sendResponse, sendErrorResponse } = require('../utils/response');

const tarotController = {
  getAllCards: catchAsync(async (req, res, next) => {
    const page = Math.max(1, parseInt(req.query.page) || 1);
    const limit = Math.min(
      parseInt(req.query.limit) || 10,
      process.env.MAX_LIMIT || 100
    );

    const skip = (page - 1) * limit;

    const { cards, total } = await tarotService.getAllCards({}, skip, limit);

    return sendResponse(res, 200, 'Cards retrieved successfully', {
      cards,
      pagination: {
        total,
        page,
        limit,
        pages: Math.ceil(total / limit),
      },
    });
  }),

  getCardById: catchAsync(async (req, res, next) => {
    const card = await tarotService.getCardById(req.params.id);

    return sendResponse(res, 200, 'Card retrieved successfully', { card });
  }),

  createCard: catchAsync(async (req, res, next) => {
    const { name, arcana, suit, number, meaning, description, image, keywords } =
      req.body;

    // Validation
    if (!name || !arcana || !number || !meaning || !description) {
      return sendErrorResponse(res, 400, 'Please provide all required fields');
    }

    if (!meaning.upright || !meaning.reversed) {
      return sendErrorResponse(res, 400, 'Please provide both upright and reversed meanings');
    }

    try {
      const card = await tarotService.createCard({
        name,
        arcana,
        suit,
        number,
        meaning,
        description,
        image,
        keywords,
      });

      return sendResponse(res, 201, 'Card created successfully', { card });
    } catch (error) {
      if (error.statusCode) {
        return sendErrorResponse(res, error.statusCode, error.message);
      }
      throw error;
    }
  }),

  updateCard: catchAsync(async (req, res, next) => {
    const card = await tarotService.updateCard(req.params.id, req.body);

    return sendResponse(res, 200, 'Card updated successfully', { card });
  }),

  deleteCard: catchAsync(async (req, res, next) => {
    const hardDelete = req.query.hard === 'true';
    const card = await tarotService.deleteCard(req.params.id, hardDelete);

    return sendResponse(res, 200, 'Card deleted successfully', { card });
  }),
};

module.exports = tarotController;
