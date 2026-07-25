import { aiService } from './ai.service.js';

export const aiController = {
  async semanticSearch(req, res, next) {
    try {
      const { q, limit } = req.query;
      
      if (!q) {
        return res.status(400).json({ success: false, error: 'Query parameter "q" is required' });
      }

      const results = await aiService.semanticSearch(q, parseInt(limit) || 10);
      res.status(200).json({ success: true, data: results });
    } catch (error) {
      next(error);
    }
  }
};
