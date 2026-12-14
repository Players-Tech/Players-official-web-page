import type { NextFunction, Response } from 'express';
import type { AdminRequest } from '../middleware/requireAdmin.js';
import { supabaseAdmin } from '../services/supabaseService.js';
import { HttpError } from '../utils/httpError.js';
import { z } from 'zod';

const statusSchema = z.enum(['new', 'pending', 'in_progress', 'completed', 'archived']);

export async function getEnquiries(request: AdminRequest, response: Response, next: NextFunction) {
  try {
    if (!supabaseAdmin) throw new HttpError(503, 'Database is not configured', 'SUPABASE_NOT_CONFIGURED');

    const parsePositiveInteger = (value: unknown, fallback: number, maximum: number) => {
      if (typeof value !== 'string' || !/^\d+$/.test(value)) return fallback;
      const parsed = Number(value);
      return Number.isSafeInteger(parsed) ? Math.min(maximum, Math.max(1, parsed)) : fallback;
    };

    const page = parsePositiveInteger(request.query.page, 1, 100000);
    const pageSize = parsePositiveInteger(request.query.pageSize, 20, 100);
    const status = typeof request.query.status === 'string' ? request.query.status : '';
    const search = typeof request.query.search === 'string'
      ? request.query.search.trim().slice(0, 100).replace(/[\\(),]/g, '\\$&')
      : '';

    let query = supabaseAdmin
      .from('enquiries')
      .select('id,name,email,company,project_type,budget,timeline,status,submitted_at,updated_at', { count: 'exact' })
      .order('submitted_at', { ascending: false });

    if (status && status !== 'all') {
      const parsedStatus = statusSchema.safeParse(status);
      if (!parsedStatus.success) throw new HttpError(400, 'Invalid enquiry status', 'VALIDATION_ERROR');
      query = query.eq('status', parsedStatus.data);
    }
    if (search) {
      query = query.or(`name.ilike.%${search}%,email.ilike.%${search}%,company.ilike.%${search}%,project_type.ilike.%${search}%`);
    }

    const from = (page - 1) * pageSize;
    const to = from + pageSize - 1;
    const { data, count, error } = await query.range(from, to);

    if (error) throw new HttpError(502, 'Could not retrieve enquiries', 'SUPABASE_READ_FAILED');

    const statusCounts = await supabaseAdmin
      .from('enquiries')
      .select('status');

    const counts: Record<string, number> = { total: statusCounts.data?.length || 0, new: 0, pending: 0, in_progress: 0, completed: 0, archived: 0 };
    statusCounts.data?.forEach((item) => {
      counts[item.status] = (counts[item.status] || 0) + 1;
    });

    response.json({ success: true, data, counts, pagination: { page, pageSize, total: count || 0 } });
  } catch (error) {
    next(error);
  }
}

export async function getEnquiry(request: AdminRequest, response: Response, next: NextFunction) {
  try {
    if (!supabaseAdmin) throw new HttpError(503, 'Database is not configured', 'SUPABASE_NOT_CONFIGURED');
    const idResult = z.string().uuid().safeParse(request.params.id);
    if (!idResult.success) throw new HttpError(400, 'Invalid enquiry ID', 'VALIDATION_ERROR');

    const { data, error } = await supabaseAdmin
      .from('enquiries')
      .select('*')
      .eq('id', request.params.id)
      .single();

    if (error) throw new HttpError(404, 'Enquiry not found', 'NOT_FOUND');
    response.json({ success: true, data });
  } catch (error) {
    next(error);
  }
}

export async function updateEnquiryStatus(request: AdminRequest, response: Response, next: NextFunction) {
  try {
    if (!supabaseAdmin) throw new HttpError(503, 'Database is not configured', 'SUPABASE_NOT_CONFIGURED');
    const idResult = z.string().uuid().safeParse(request.params.id);
    if (!idResult.success) throw new HttpError(400, 'Invalid enquiry ID', 'VALIDATION_ERROR');

    const result = statusSchema.safeParse(request.body?.status);
    if (!result.success) throw new HttpError(400, 'Invalid enquiry status', 'VALIDATION_ERROR');

    const { data, error } = await supabaseAdmin
      .from('enquiries')
      .update({ status: result.data })
      .eq('id', request.params.id)
      .select('*')
      .single();

    if (error) throw new HttpError(404, 'Enquiry not found', 'NOT_FOUND');
    response.json({ success: true, data });
  } catch (error) {
    next(error);
  }
}
