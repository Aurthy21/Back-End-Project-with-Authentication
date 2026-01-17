import express from 'express';
import { 
  getCategories, getCategory, createCategory, updateCategory, deleteCategory 
} from '../controllers/category.controller.js';
import { authenticate, authorizeAdmin } from '../middleware/auth.middleware.js';
import { validate } from '../middleware/validation.js';
import { categorySchema, updateCategorySchema } from '../validators/category.validator.js';

const router = express.Router();

router.get('/', getCategories);
router.get('/:id', getCategory);
router.post('/', authenticate, authorizeAdmin, validate(categorySchema), createCategory);
router.put('/:id', authenticate, authorizeAdmin, validate(updateCategorySchema), updateCategory);
router.delete('/:id', authenticate, authorizeAdmin, deleteCategory);

export default router;
