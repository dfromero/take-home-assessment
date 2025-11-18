import logger from '../config/logger.js';

/**
 * Enhanced error handling middleware
 * Provides consistent error response format
 */
export const errorHandler = (err, req, res, next) => {
  // Log error using Winston
  logger.logError(err, req);

  // Default error
  let statusCode = err.statusCode || 500;
  let message = err.message || 'Internal server error';

  // Handle specific error types
  if (err.name === 'ValidationError') {
    statusCode = 400;
    message = err.message;
  } else if (err.name === 'UnauthorizedError') {
    statusCode = 401;
    message = 'Unauthorized';
  } else if (err.code === 'INVALID_ARGUMENT') {
    statusCode = 400;
    message = 'Invalid input parameters';
  } else if (err.code === 'NETWORK_ERROR' || err.code === 'TIMEOUT') {
    statusCode = 503;
    message = 'Service temporarily unavailable. Please try again later.';
  }

  res.status(statusCode).json({
    success: false,
    error: {
      message,
      code: err.code || 'INTERNAL_ERROR',
      requestId: req.requestId, // Include request ID for tracing
      ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
    },
    timestamp: new Date().toISOString()
  });
};

