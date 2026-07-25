import { catalogService } from './catalog.service.js';

export const catalogController = {
  async getCategories(req, res, next) {
    try {
      const categories = await catalogService.getCategories();
      res.status(200).json({ success: true, data: categories });
    } catch (error) {
      next(error);
    }
  },

  async getProducts(req, res, next) {
    try {
      const result = await catalogService.getProducts(req.query);
      res.status(200).json({ success: true, data: result });
    } catch (error) {
      next(error);
    }
  },

  async getProductById(req, res, next) {
    try {
      const product = await catalogService.getProductById(req.params.id);
      res.status(200).json({ success: true, data: product });
    } catch (error) {
      next(error);
    }
  }
};
