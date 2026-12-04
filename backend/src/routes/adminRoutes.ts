import { Router } from 'express';
import { requireAdmin } from '../middleware/requireAdmin.js';
import { getEnquiries, getEnquiry, updateEnquiryStatus } from '../controllers/adminEnquiryController.js';
import { deleteAdminProject, listAdminProjects, upsertAdminProject } from '../controllers/adminProjectController.js';

export const adminRoutes = Router();

adminRoutes.use(requireAdmin);
adminRoutes.get('/enquiries', getEnquiries);
adminRoutes.get('/enquiries/:id', getEnquiry);
adminRoutes.patch('/enquiries/:id/status', updateEnquiryStatus);
adminRoutes.get('/projects', listAdminProjects);
adminRoutes.put('/projects/:id', upsertAdminProject);
adminRoutes.delete('/projects/:id', deleteAdminProject);
