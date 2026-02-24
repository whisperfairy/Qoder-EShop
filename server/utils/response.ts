import type { Response } from 'express';
import type { ApiResponse } from '../types';

/**
 * Success Response Helper
 */
export const successResponse = <T>(
  res: Response,
  data: T,
  message = 'Success',
  statusCode = 200
): Response => {
  const response: ApiResponse<T> = {
    success: true,
    data,
    message,
    timestamp: new Date().toISOString(),
  };
  return res.status(statusCode).json(response);
};

/**
 * Error Response Helper
 */
export const errorResponse = (
  res: Response,
  error: string,
  statusCode = 500
): Response => {
  const response: ApiResponse = {
    success: false,
    error,
    timestamp: new Date().toISOString(),
  };
  return res.status(statusCode).json(response);
};

/**
 * Paginated Response Helper
 */
export const paginatedResponse = <T>(
  res: Response,
  data: T[],
  total: number,
  page: number,
  pageSize: number
): Response => {
  const totalPages = Math.ceil(total / pageSize);
  
  return successResponse(res, {
    data,
    total,
    page,
    pageSize,
    totalPages,
  });
};
