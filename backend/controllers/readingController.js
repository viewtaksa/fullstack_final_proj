const readingService = require('../services/readingService');
const catchAsync = require('../utils/catchAsync');
const { sendResponse, sendErrorResponse } = require('../utils/response');

const readingController = {
  drawCard: catchAsync(async (req, res, next) => {
    const reading = await readingService.drawCard(req.user.id);

    return sendResponse(res, 201, 'Card drawn successfully', { reading });
  }),

  getReadingHistory: catchAsync(async (req, res, next) => {
    const page = Math.max(1, parseInt(req.query.page) || 1);
    const limit = Math.min(
      parseInt(req.query.limit) || 10,
      process.env.MAX_LIMIT || 100
    );

    const skip = (page - 1) * limit;

    const { readings, total } = await readingService.getReadingHistory(
      req.user.id,
      skip,
      limit
    );

    return sendResponse(res, 200, 'Reading history retrieved successfully', {
      readings,
      pagination: {
        total,
        page,
        limit,
        pages: Math.ceil(total / limit),
      },
    });
  }),

  getReadingById: catchAsync(async (req, res, next) => {
    const reading = await readingService.getReadingById(req.params.id);

    return sendResponse(res, 200, 'Reading retrieved successfully', { reading });
  }),

  deleteReading: catchAsync(async (req, res, next) => {
    const hardDelete = req.query.hard === 'true';
    const reading = await readingService.deleteReading(req.params.id, hardDelete);

    return sendResponse(res, 200, 'Reading deleted successfully', { reading });
  }),

  getStatistics: catchAsync(async (req, res, next) => {
    const stats = await readingService.getReadingStatistics(req.user.id);

    return sendResponse(res, 200, 'Statistics retrieved successfully', {
      statistics: stats,
    });
  }),

  getGlobalStatistics: catchAsync(async (req, res, next) => {
    const stats = await readingService.getGlobalStatistics();

    return sendResponse(res, 200, 'Global statistics retrieved successfully', {
      statistics: stats,
    });
  }),
};

module.exports = readingController;
