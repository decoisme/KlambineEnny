import { Router } from 'express';
import { authenticate } from '../middleware/auth.middleware';

const router = Router();

// GET /api/notifications - Get user notifications
// PUT /api/notifications/:id/read - Mark as read
// PUT /api/notifications/read-all - Mark all as read

export default router;
