import { authService } from './auth.service.js';

export const authController = {
  async register(req, res, next) {
    try {
      const { email, phone, name, password } = req.body;
      const user = await authService.register({ email, phone, name, password });
      res.status(201).json({ success: true, data: user });
    } catch (error) {
      next(error);
    }
  },

  async login(req, res, next) {
    try {
      const { email, password } = req.body;
      const result = await authService.login({ email, password });
      res.status(200).json({ success: true, data: result });
    } catch (error) {
      next(error);
    }
  }
};
