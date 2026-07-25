import { Router } from 'express';
import { catalogController } from './catalog.controller.js';

const router = Router();

router.get('/categories', catalogController.getCategories);
router.get('/products', catalogController.getProducts);
router.get('/products/:id', catalogController.getProductById);

export default router;
