import express from 'express';
import { 
  getOrders, getOrder, createOrder, updateOrderStatus, deleteOrder 
} from '../controllers/order.controller.js';
import { authenticate, authorizeAdmin } from '../middleware/auth.middleware.js';
import { validate } from '../middleware/validation.js';
import { orderSchema } from '../validators/order.validator.js';

const router = express.Router();

router.get('/', authenticate, getOrders);
router.get('/:id', authenticate, getOrder);
router.post('/', authenticate, validate(orderSchema), createOrder);
router.patch('/:id/status', authenticate, authorizeAdmin, updateOrderStatus);
router.delete('/:id', authenticate, deleteOrder);

export default router;
