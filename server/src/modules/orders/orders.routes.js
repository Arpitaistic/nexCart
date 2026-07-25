import { Router } from 'express';
import { ordersController } from './orders.controller.js';

const router = Router();

router.post('/', ordersController.createOrder);
router.get('/', ordersController.getOrders);

export default router;
