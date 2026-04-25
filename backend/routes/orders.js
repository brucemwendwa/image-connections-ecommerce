import express from 'express';
import auth from '../middleware/auth.js';
import admin from '../middleware/admin.js';
import {
  createOrder,
  getUserOrders,
  getOrderById,
  getAllOrders,
  updateOrderStatus,
  confirmPayment,
} from '../controllers/orderController.js';

const router = express.Router();

// User routes
router.post('/', auth, createOrder);
router.get('/', auth, getUserOrders);
router.get('/:id', auth, getOrderById);
router.post('/:orderId/confirm-payment', auth, confirmPayment);

// Admin routes
router.get('/admin/all', auth, admin, getAllOrders);
router.patch('/:id/status', auth, admin, updateOrderStatus);

export default router;
