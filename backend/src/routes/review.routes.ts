import { Router } from 'express';
import { authenticate } from '../middleware/auth.middleware';

const router = Router();

// POST /api/reviews - Create review
// GET /api/reviews/product/:productId - Get product reviews
// PUT /api/reviews/:id - Update review
// DELETE /api/reviews/:id - Delete review

export default router;
