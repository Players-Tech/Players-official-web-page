import type { NextFunction, Request, Response } from 'express';
import { supabaseAdmin } from '../services/supabaseService.js';
import { HttpError } from '../utils/httpError.js';

export interface AdminRequest extends Request {
  admin?: { id: string; email: string; role: 'admin' | 'staff' };
}

export async function requireAdmin(request: AdminRequest, _response: Response, next: NextFunction) {
  try {
    if (!supabaseAdmin) throw new HttpError(503, 'Authentication is not configured', 'AUTH_NOT_CONFIGURED');

    const authorization = request.header('authorization');
    if (!authorization?.startsWith('Bearer ')) {
      throw new HttpError(401, 'Authentication required', 'UNAUTHORIZED');
    }

    const accessToken = authorization.slice('Bearer '.length);
    const { data: authData, error: authError } = await supabaseAdmin.auth.getUser(accessToken);

    if (authError || !authData.user) {
      throw new HttpError(401, 'Invalid or expired session', 'UNAUTHORIZED');
    }

    const { data: profile, error: profileError } = await supabaseAdmin
      .from('profiles')
      .select('role')
      .eq('id', authData.user.id)
      .maybeSingle();

    if (profileError) throw new HttpError(500, 'Could not verify administrator role', 'PROFILE_LOOKUP_FAILED');
    if (!profile || profile.role !== 'admin') {
      throw new HttpError(403, 'Administrator access required', 'FORBIDDEN');
    }

    request.admin = {
      id: authData.user.id,
      email: authData.user.email || '',
      role: 'admin',
    };
    next();
  } catch (error) {
    next(error);
  }
}
