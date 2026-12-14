import type { NextFunction, Response } from 'express';
import type { AdminRequest } from '../middleware/requireAdmin.js';
import { supabaseAdmin } from '../services/supabaseService.js';
import { projectSchema } from '../validators/projectValidator.js';
import { toProjectApiRow } from '../services/projectService.js';
import { HttpError } from '../utils/httpError.js';

function toDatabaseRow(project: ReturnType<typeof projectSchema.parse>) {
  return {
    id: project.id,
    title: project.title,
    category: project.category,
    status: project.status,
    short_desc: project.shortDesc,
    full_desc: project.fullDesc,
    architecture: project.architecture,
    features: project.features,
    tech_stack: project.techStack,
    visual_type: project.visualType,
    demo_label: project.demoLabel || null,
    repo_url: project.repoUrl || null,
    live_url: project.liveUrl || null,
    is_featured: project.isFeatured,
    is_published: project.isPublished,
    sort_order: project.sortOrder,
  };
}

export async function listAdminProjects(_request: AdminRequest, response: Response, next: NextFunction) {
  try {
    if (!supabaseAdmin) throw new HttpError(503, 'Database is not configured', 'SUPABASE_NOT_CONFIGURED');
    const { data, error } = await supabaseAdmin.from('projects').select('*').order('sort_order').order('created_at', { ascending: false });
    if (error) throw new HttpError(502, 'Could not retrieve projects', 'SUPABASE_READ_FAILED');
    response.json({ success: true, data: (data || []).map(toProjectApiRow) });
  } catch (error) {
    next(error);
  }
}

export async function upsertAdminProject(request: AdminRequest, response: Response, next: NextFunction) {
  try {
    if (!supabaseAdmin) throw new HttpError(503, 'Database is not configured', 'SUPABASE_NOT_CONFIGURED');
    const project = projectSchema.parse(request.body);
    if (project.id !== request.params.id) {
      throw new HttpError(400, 'Project ID does not match the route', 'VALIDATION_ERROR');
    }
    const { data, error } = await supabaseAdmin.from('projects').upsert(toDatabaseRow(project)).select('*').single();
    if (error) throw new HttpError(502, 'Could not save project', 'SUPABASE_WRITE_FAILED');
    response.status(200).json({ success: true, data: toProjectApiRow(data) });
  } catch (error) {
    next(error);
  }
}

export async function deleteAdminProject(request: AdminRequest, response: Response, next: NextFunction) {
  try {
    const routeId = projectSchema.shape.id.safeParse(request.params.id);
    if (!routeId.success) throw new HttpError(400, 'Invalid project ID', 'VALIDATION_ERROR');
    if (!supabaseAdmin) throw new HttpError(503, 'Database is not configured', 'SUPABASE_NOT_CONFIGURED');
    const { error } = await supabaseAdmin.from('projects').delete().eq('id', request.params.id);
    if (error) throw new HttpError(502, 'Could not delete project', 'SUPABASE_WRITE_FAILED');
    response.status(204).send();
  } catch (error) {
    next(error);
  }
}
