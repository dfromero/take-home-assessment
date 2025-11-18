import logger from '../config/logger.js';

/**
 * Request logging middleware
 * Logs all incoming requests with method, path, IP, and response time
 */
export const requestLogger = (req, res, next) => {
  const start = Date.now();

  // Log response when finished
  res.on('finish', () => {
    const duration = Date.now() - start;
    logger.logRequest(req, res.statusCode, duration);
  });

  next();
};

