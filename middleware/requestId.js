import { v4 as uuidv4 } from 'uuid';

/**
 * Request ID middleware
 * Generates a unique UUID for each request and adds it to:
 * - req.requestId (for use in application code)
 * - res.headers['X-Request-ID'] (returned to client)
 *
 * This enables request tracing across the application and in logs.
 */
export const requestIdMiddleware = (req, res, next) => {
  // Generate unique request ID using UUID v4
  req.requestId = uuidv4();

  // Add request ID to response headers so client can reference it
  // Useful for debugging and support tickets
  res.setHeader('X-Request-ID', req.requestId);

  next();
};
