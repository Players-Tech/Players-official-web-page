import { Router } from 'express';
import { getPublishedProjects } from '../services/projectService.js';

export const projectRoutes = Router();

projectRoutes.get('/', async (_request, response, next) => {
  try {
    const projects = await getPublishedProjects();
    response.json({ success: true, data: projects });
  } catch (error) {
    next(error);
  }
});
