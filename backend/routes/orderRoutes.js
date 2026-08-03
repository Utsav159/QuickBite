import express from 'express';
import {
  createOrder,
  getMyOrders,
  getOrderById,
  updateOrderStatus,
  getAllOrders,
  getDeliveryOrders,
  acceptDeliveryJob
} from '../controllers/orderController.js';
import { protect, admin, delivery } from '../middleware/authMiddleware.js';

const router = express.Router();

router.route('/')
  .post(protect, createOrder)
  .get(protect, admin, getAllOrders);

router.get('/myorders', protect, getMyOrders);
router.get('/delivery', protect, delivery, getDeliveryOrders);

router.route('/:id')
  .get(protect, getOrderById)
  .put(protect, updateOrderStatus); // Put updates status

router.put('/:id/delivery', protect, delivery, acceptDeliveryJob);

export default router;
