import { Router } from 'express';
import { requireAdmin } from '../middleware/requireAdmin.js';
import { getEnquiries, getEnquiry, updateEnquiryStatus } from '../controllers/adminEnquiryController.js';

export const adminRoutes = Router();

adminRoutes.use(requireAdmin);
adminRoutes.get('/enquiries', getEnquiries);
adminRoutes.get('/enquiries/:id', getEnquiry);
adminRoutes.patch('/enquiries/:id/status', updateEnquiryStatus);
