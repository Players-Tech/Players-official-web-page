import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import { requireAdmin } from '../middleware/requireAdmin.js';
import { getEnquiries, getEnquiry, updateEnquiryStatus } from '../controllers/adminEnquiryController.js';
import { deleteAdminProject, listAdminProjects, upsertAdminProject } from '../controllers/adminProjectController.js';

export const adminRoutes = Router();

const adminLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 60,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: {
    success: false,
    error: { code: 'RATE_LIMITED', message: 'Too many admin requests. Please try again later.' },
  },
});

adminRoutes.use(adminLimiter, requireAdmin);
adminRoutes.get('/enquiries', getEnquiries);
adminRoutes.get('/enquiries/:id', getEnquiry);
adminRoutes.patch('/enquiries/:id/status', updateEnquiryStatus);
adminRoutes.get('/projects', listAdminProjects);
adminRoutes.put('/projects/:id', upsertAdminProject);
adminRoutes.delete('/projects/:id', deleteAdminProject);
