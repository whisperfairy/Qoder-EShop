import { Router } from 'express';
import userRoutes from './user.routes';
import { successResponse } from '../utils/response';
import config from '../config';

const router = Router();

/**
 * Health Check
 */
router.get('/health', (req, res) => {
  successResponse(res, {
    status: 'ok',
    environment: config.nodeEnv,
    timestamp: new Date().toISOString(),
  });
});

/**
 * API Routes
 */
router.use('/users', userRoutes);

export default router;
