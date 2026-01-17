import express from 'express';
import { 
  getFeedbacks, getFeedback, createFeedback, updateFeedback, deleteFeedback 
} from '../controllers/feedback.controller.js';
import { authenticate } from '../middleware/auth.middleware.js';
import { validate } from '../middleware/validation.js';
import { feedbackSchema } from '../validators/feedback.validator.js';

const router = express.Router();

router.get('/', getFeedbacks);
router.get('/:id', getFeedback);
router.post('/', authenticate, validate(feedbackSchema), createFeedback);
router.put('/:id', authenticate, validate(feedbackSchema), updateFeedback);
router.delete('/:id', authenticate, deleteFeedback);

export default router;
