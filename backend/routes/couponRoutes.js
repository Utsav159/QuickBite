import express from 'express';
import {
  getCoupons,
  applyCoupon,
  createCoupon,
  deleteCoupon
} from '../controllers/couponController.js';
import { protect, admin } from '../middleware/authMiddleware.js';

const router = express.Router();

router.route('/')
  .get(protect, getCoupons)
  .post(protect, admin, createCoupon);

router.post('/apply', protect, applyCoupon);
router.delete('/:id', protect, admin, deleteCoupon);

export default router;
