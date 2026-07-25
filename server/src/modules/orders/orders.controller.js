import { ordersService } from './orders.service.js';

export const ordersController = {
  async createOrder(req, res, next) {
    try {
      // Mock user id for scaffold phase
      const userId = req.user?.id || '00000000-0000-0000-0000-000000000000';
      const order = await ordersService.createOrder(userId, req.body);
      res.status(201).json({ success: true, data: order });
    } catch (error) {
      next(error);
    }
  },

  async getOrders(req, res, next) {
    try {
      // Mock user id for scaffold phase
      const userId = req.user?.id || '00000000-0000-0000-0000-000000000000';
      const orders = await ordersService.getOrders(userId);
      res.status(200).json({ success: true, data: orders });
    } catch (error) {
      next(error);
    }
  }
};
