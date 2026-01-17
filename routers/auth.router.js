import express from 'express';
import { register, login, getProfile, logout } from '../controllers/auth.controller.js';
import { validate } from '../middleware/validation.js';
import { authenticate } from '../middleware/auth.middleware.js';
import { registerSchema, loginSchema } from '../validators/auth.validator.js';

const router = express.Router();

// validation is called here to return the middleware function
router.post('/register', validate(registerSchema), register);
router.post('/login', validate(loginSchema), login);
router.get('/profile', authenticate, getProfile);
router.post('/logout', logout);

export default router;