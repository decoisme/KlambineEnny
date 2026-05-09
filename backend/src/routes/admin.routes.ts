import { Router } from 'express';
import { authenticate, authorizeAdmin } from '../middleware/auth.middleware';

const router = Router();

// All routes require admin authentication
router.use(authenticate, authorizeAdmin);

// Products Management
// POST /api/admin/products - Create product
// PUT /api/admin/products/:id - Update product
// DELETE /api/admin/products/:id - Delete product
// POST /api/admin/products/:id/images - Upload product images

// Bookings Management
// GET /api/admin/bookings - Get all bookings
// PUT /api/admin/bookings/:id/confirm - Confirm booking
// PUT /api/admin/bookings/:id/complete - Complete booking

// Payments Management
// GET /api/admin/payments - Get all payments
// PUT /api/admin/payments/:id/verify - Verify payment

// Users Management
// GET /api/admin/users - Get all users
// PUT /api/admin/users/:id/toggle-status - Activate/deactivate user

// Dashboard Stats
// GET /api/admin/dashboard/stats - Get dashboard statistics

export default router;
