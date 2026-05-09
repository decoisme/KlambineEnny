import { Router } from 'express';
import { authenticate } from '../middleware/auth.middleware';

const router = Router();

// POST /api/payments/create - Create payment
// POST /api/payments/upload-proof - Upload payment proof
// POST /api/payments/midtrans-notification - Midtrans webhook
// GET /api/payments/:bookingId - Get payment status

export default router;
