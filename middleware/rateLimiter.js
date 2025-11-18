/**
 * Simple in-memory rate limiter
 * For production, consider using Redis-based rate limiting
 */
const requestCounts = new Map();

export const rateLimiter = (windowMs = 15 * 60 * 1000, maxRequests = 100) => {
  return (req, res, next) => {
    const clientId = req.ip || req.connection.remoteAddress || 'unknown';
    const now = Date.now();
    
    // Clean up old entries periodically
    if (requestCounts.size > 10000) {
      for (const [key, value] of requestCounts.entries()) {
        if (now - value.resetTime > windowMs) {
          requestCounts.delete(key);
        }
      }
    }
    
    const clientData = requestCounts.get(clientId);
    
    if (!clientData || now - clientData.resetTime > windowMs) {
      // New window or expired window
      requestCounts.set(clientId, {
        count: 1,
        resetTime: now
      });
      return next();
    }
    
    if (clientData.count >= maxRequests) {
      return res.status(429).json({
        error: 'Too many requests',
        message: `Rate limit exceeded. Maximum ${maxRequests} requests per ${windowMs / 1000} seconds.`,
        retryAfter: Math.ceil((windowMs - (now - clientData.resetTime)) / 1000)
      });
    }
    
    clientData.count++;
    next();
  };
};

