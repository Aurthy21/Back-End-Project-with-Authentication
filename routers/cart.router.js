import express from 'express';
import { 
  getUserCart, 
  addToCart, 
  updateCartItem, 
  removeFromCart, 
  clearCart 
} from '../controllers/cart.controller.js';
import { authenticate } from '../middleware/auth.middleware.js';
import { validate } from '../middleware/validation.js';
import { addToCartSchema } from '../validators/cart.validator.js';

const router = express.Router();

router.get('/', authenticate, getUserCart);
router.post('/', authenticate, validate(addToCartSchema), addToCart);
router.put('/:productId', authenticate, updateCartItem);
router.delete('/:productId', authenticate, removeFromCart);
router.delete('/', authenticate, clearCart);

export default router;
