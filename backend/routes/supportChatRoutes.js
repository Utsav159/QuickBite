import express from 'express';
import { getSupportHistory, sendSupportMessage } from '../controllers/supportChatController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/history', protect, getSupportHistory);
router.post('/send', protect, sendSupportMessage);

export default router;
