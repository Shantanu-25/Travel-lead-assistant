import rateLimit from 'express-rate-limit';

export const globalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100,
  message: { error: 'RATE_LIMITED', message: 'Too many requests from this IP, please try again later.' }
});

export const conversationLimiter = rateLimit({
  windowMs: 1 * 60 * 1000, // 1 minute
  max: 15,
  keyGenerator: (req) => {
    return req.params.conversationId || req.ip || 'unknown';
  },
  message: { error: 'RATE_LIMITED', message: 'Too many requests for this conversation, please slow down.' }
});
