const AppError = require('../utils/AppError');

// Circuit Breaker for IP abuse detection
class CircuitBreaker {
  constructor(threshold = 5, timeout = 60000) {
    this.threshold = threshold;  // Max requests before blocking
    this.timeout = timeout;       // Block duration in ms
    this.ipRequests = new Map(); // Track requests per IP
  }

  middleware() {
    return (req, res, next) => {
      const ip = req.ip || req.connection.remoteAddress;
      const now = Date.now();

      // Get IP record
      let record = this.ipRequests.get(ip);

      // Reset if timeout expired
      if (record && now - record.firstRequest > this.timeout) {
        this.ipRequests.delete(ip);
        record = null;
      }

      // If IP is blocked, reject request
      if (record && record.isBlocked) {
        const timeLeft = Math.ceil((this.timeout - (now - record.blockTime)) / 1000);
        return next(
          new AppError(
            `Too many requests. Please try again in ${timeLeft} seconds.`,
            429
          )
        );
      }

      // If no record, create one
      if (!record) {
        this.ipRequests.set(ip, {
          count: 1,
          firstRequest: now,
          isBlocked: false,
          blockTime: null,
        });
      } else {
        // Increment count
        record.count += 1;

        // Block if threshold exceeded
        if (record.count >= this.threshold) {
          record.isBlocked = true;
          record.blockTime = now;
        }
      }

      next();
    };
  }
}

module.exports = CircuitBreaker;
