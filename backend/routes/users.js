import express from 'express';
import auth from '../middleware/auth.js';
import admin from '../middleware/admin.js';
import { getAllUsers, getDashboardStats } from '../controllers/userController.js';

const router = express.Router();

// Admin routes
router.get('/', auth, admin, getAllUsers);
router.get('/stats/dashboard', auth, admin, getDashboardStats);

export default router;
