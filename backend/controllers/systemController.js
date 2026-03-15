const os = require('os');
const catchAsync = require('../utils/catchAsync');
const { sendResponse } = require('../utils/response');

const systemController = {
  getSystemInfo: catchAsync(async (req, res, next) => {
    const systemInfo = {
      platform: os.platform(),
      architecture: os.arch(),
      cpus: os.cpus().length,
      totalMemory: os.totalmem() / (1024 ** 3), // Convert to GB
      freeMemory: os.freemem() / (1024 ** 3), // Convert to GB
      uptime: os.uptime() / 3600, // Convert to hours
      hostname: os.hostname(),
      loadAverage: os.loadavg(),
      nodeVersion: process.version,
      environment: process.env.NODE_ENV || 'development',
    };

    return sendResponse(res, 200, 'System information retrieved successfully', {
      systemInfo,
    });
  }),
};

module.exports = systemController;
