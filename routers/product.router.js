import express from 'express';
import { 
  getProducts, getProduct, createProduct, updateProduct, deleteProduct 
} from '../controllers/product.controller.js';
import { authenticate, authorizeAdmin } from '../middleware/auth.middleware.js';
import { validate } from '../middleware/validation.js';
import { productSchema, updateProductSchema } from '../validators/product.validator.js';

const router = express.Router();

// Public routes
router.get('/', getProducts);
router.get('/:id', getProduct);

// Admin routes
router.post('/', authenticate, authorizeAdmin, validate(productSchema), createProduct);
router.put('/:id', authenticate, authorizeAdmin, validate(updateProductSchema), updateProduct);
router.delete('/:id', authenticate, authorizeAdmin, deleteProduct);

export default router;
