import type { Request, Response, NextFunction } from 'express';
import logger from '../utils/logger';

/**
 * Request Logger Middleware
 */
export const requestLogger = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  const startTime = Date.now();

  // Log request
  logger.info(`→ ${req.method} ${req.path}`, {
    query: req.query,
    body: req.body,
    ip: req.ip,
  });

  // Log response
  res.on('finish', () => {
    const duration = Date.now() - startTime;
    logger.info(`← ${req.method} ${req.path} ${res.statusCode} ${duration}ms`);
  });

  next();
};
