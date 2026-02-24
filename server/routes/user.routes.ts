import { Router } from 'express';
import { UserController } from '../controllers/user.controller';

const router = Router();

/**
 * User Routes
 * Base path: /api/v1/users
 */

// GET /api/v1/users - Get all users
router.get('/', UserController.getUsers);

// GET /api/v1/users/:id - Get user by ID
router.get('/:id', UserController.getUserById);

// POST /api/v1/users - Create new user
router.post('/', UserController.createUser);

// PUT /api/v1/users/:id - Update user
router.put('/:id', UserController.updateUser);

// DELETE /api/v1/users/:id - Delete user
router.delete('/:id', UserController.deleteUser);

export default router;
