import { Router } from 'express';
import { registerUser, loginUser, registerAdmin, loginAdmin } from '../controllers/auth.controller';

const router = Router();

// User Auth Routes
router.post('/user/register', registerUser);
router.post('/user/login', loginUser);

// Admin Auth Routes
router.post('/admin/register', registerAdmin);
router.post('/admin/login', loginAdmin);

export default router;
