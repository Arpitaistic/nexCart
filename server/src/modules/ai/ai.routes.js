import { Router } from 'express';
import { aiController } from './ai.controller.js';

const router = Router();

router.get('/search', aiController.semanticSearch);

export default router;
