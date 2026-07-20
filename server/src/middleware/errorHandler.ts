import { Request, Response, NextFunction } from 'express';
import { CustomError } from '../utils/errors';
import { logger } from '../utils/logger';

export const errorHandler = (err: Error, req: Request, res: Response, next: NextFunction) => {
  if (err instanceof CustomError) {
    logger.error({ err, conversationId: req.params.conversationId || req.body.conversationId }, `${err.type}: ${err.message}`);
    return res.status(err.statusCode).json({
      error: err.type,
      message: err.message
    });
  }

  logger.error({ err, conversationId: req.params.conversationId || req.body.conversationId }, 'Unhandled server error');
  return res.status(500).json({
    error: 'SERVER_ERROR',
    message: 'An unexpected error occurred.'
  });
};
