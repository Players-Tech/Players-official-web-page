import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import { createEnquiry } from '../controllers/enquiryController.js';

export const enquiryRoutes = Router();

const enquiryLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: {
    success: false,
    error: { code: 'RATE_LIMITED', message: 'Too many enquiries. Please try again later.' },
  },
});

enquiryRoutes.post('/', enquiryLimiter, createEnquiry);
