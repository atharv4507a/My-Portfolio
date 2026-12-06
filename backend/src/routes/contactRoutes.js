import express from 'express';
import rateLimit from 'express-rate-limit';
import { submitMessage } from '../controllers/contactController.js';

const router = express.Router();

const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 15,
  message: { message: 'Too many messages submitted. Please try again later.' },
});

router.post('/', contactLimiter, submitMessage);

export default router;
