import express from 'express';
import {
  submitWriting,
  getWritingSubmissions,
  getWritingSubmission,
  getWritingStats
} from '../controllers/writing.controller.js';
import { protect } from '../middleware/auth.middleware.js';
import { aiLimiter } from '../middleware/rateLimiter.middleware.js';
import { validate } from '../middleware/validation.middleware.js';
import { submitWritingValidator } from '../utils/validators.js';

const router = express.Router();

router.use(protect);

router.post('/submit', aiLimiter, submitWritingValidator, validate, submitWriting);
router.get('/submissions', getWritingSubmissions);
router.get('/submissions/:id', getWritingSubmission);
router.get('/stats', getWritingStats);

export default router;