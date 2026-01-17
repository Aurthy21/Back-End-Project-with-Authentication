import express from 'express';
import { 
  getUsers, getUser, updateUser, deleteUser 
} from '../controllers/user.controller.js';
import { authenticate, authorizeAdmin } from '../middleware/auth.middleware.js';
import { validate } from '../middleware/validation.js';
import { userUpdateSchema } from '../validators/user.validator.js';

const router = express.Router();

// Admin Only Route
router.get('/', authenticate, authorizeAdmin, getUsers);

// Public/User Routes
router.get('/:id', authenticate, getUser);
router.put('/:id', authenticate, validate(userUpdateSchema), updateUser);
router.delete('/:id', authenticate, authorizeAdmin, deleteUser);

export default router;