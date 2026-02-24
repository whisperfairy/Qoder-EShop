import type { Request, Response, NextFunction } from 'express';
import { UserService } from '../services/user.service';
import { successResponse, errorResponse, paginatedResponse } from '../utils/response';
import logger from '../utils/logger';

export class UserController {
  /**
   * GET /api/v1/users
   */
  static async getUsers(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const page = parseInt(req.query.page as string) || 1;
      const pageSize = parseInt(req.query.pageSize as string) || 10;

      logger.debug('Fetching users', { page, pageSize });

      const { users, total } = await UserService.getUsers(page, pageSize);

      paginatedResponse(res, users, total, page, pageSize);
    } catch (error) {
      next(error);
    }
  }

  /**
   * GET /api/v1/users/:id
   */
  static async getUserById(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const id = req.params.id as string;

      logger.debug('Fetching user by ID', { id });

      const user = await UserService.getUserById(id);

      if (!user) {
        errorResponse(res, 'User not found', 404);
        return;
      }

      successResponse(res, user);
    } catch (error) {
      next(error);
    }
  }

  /**
   * POST /api/v1/users
   */
  static async createUser(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { name, email } = req.body;

      // Validation
      if (!name || !email) {
        errorResponse(res, 'Name and email are required', 400);
        return;
      }

      logger.debug('Creating user', { name, email });

      const user = await UserService.createUser({ name, email });

      successResponse(res, user, 'User created successfully', 201);
    } catch (error) {
      next(error);
    }
  }

  /**
   * PUT /api/v1/users/:id
   */
  static async updateUser(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const id = req.params.id as string;
      const { name, email } = req.body;

      logger.debug('Updating user', { id, name, email });

      const user = await UserService.updateUser(id, { name, email });

      if (!user) {
        errorResponse(res, 'User not found', 404);
        return;
      }

      successResponse(res, user, 'User updated successfully');
    } catch (error) {
      next(error);
    }
  }

  /**
   * DELETE /api/v1/users/:id
   */
  static async deleteUser(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const id = req.params.id as string;

      logger.debug('Deleting user', { id });

      const deleted = await UserService.deleteUser(id);

      if (!deleted) {
        errorResponse(res, 'User not found', 404);
        return;
      }

      successResponse(res, null, 'User deleted successfully');
    } catch (error) {
      next(error);
    }
  }
}
