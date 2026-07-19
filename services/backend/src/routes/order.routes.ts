import { Router } from 'express';
import { createOrder, getUserOrders, getAllOrders, updateOrderStatus } from '../controllers/order.controller';
import { requireUser, requireAdmin } from '../middlewares/auth.middleware';

const router = Router();

// User routes
router.post('/', requireUser, createOrder);
router.get('/my-orders', requireUser, getUserOrders);

// Admin routes
router.get('/admin', requireAdmin, getAllOrders);
router.put('/admin/:id/status', requireAdmin, updateOrderStatus);

export default router;
