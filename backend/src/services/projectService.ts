import { supabaseAdmin } from './supabaseService.js';
import { HttpError } from '../utils/httpError.js';

export function toProjectApiRow(row: Record<string, unknown>) {
  return {
    id: row.id,
    title: row.title,
    category: row.category,
    status: row.status,
    isFeatured: row.is_featured,
    isPublished: row.is_published,
    shortDesc: row.short_desc,
    fullDesc: row.full_desc,
    architecture: row.architecture || [],
    features: row.features || [],
    techStack: row.tech_stack || [],
    visualType: row.visual_type,
    demoLabel: row.demo_label,
    repoUrl: row.repo_url,
    liveUrl: row.live_url,
    sortOrder: row.sort_order,
  };
}

export async function getPublishedProjects() {
  if (!supabaseAdmin) throw new HttpError(503, 'Database is not configured', 'SUPABASE_NOT_CONFIGURED');

  const { data, error } = await supabaseAdmin
    .from('projects')
    .select('*')
    .eq('is_published', true)
    .order('sort_order', { ascending: true })
    .order('created_at', { ascending: false });

  if (error) throw new HttpError(502, 'Could not retrieve projects', 'SUPABASE_READ_FAILED');
  return (data || []).map(toProjectApiRow);
}
