import { Router } from 'express';
import { authenticate } from '../middleware/auth.middleware';

const router = Router();

// POST /api/bookings - Create new booking
// GET /api/bookings - Get user bookings
// GET /api/bookings/:id - Get booking detail
// PUT /api/bookings/:id/cancel - Cancel booking
// PUT /api/bookings/:id/return - Mark as returned

export default router;
