import type { Request, Response, NextFunction } from 'express';
import { createEnquirySchema } from '../validators/enquiryValidator.js';
import { supabaseAdmin } from '../services/supabaseService.js';
import { sendEnquiryNotification } from '../services/emailService.js';
import { verifyTurnstileToken } from '../services/turnstileService.js';
import { normalizeForStorage } from '../utils/sanitization.js';
import { createSubmissionFingerprint } from '../utils/fingerprint.js';
import { hashIp } from '../utils/ipHash.js';
import { HttpError } from '../utils/httpError.js';

export async function createEnquiry(request: Request, response: Response, next: NextFunction) {
  try {
    const input = createEnquirySchema.parse(request.body);

    const verification = await verifyTurnstileToken(input.turnstileToken, request.ip, 'contact');
    if (!verification.success) {
      throw new HttpError(400, 'Bot verification failed', 'TURNSTILE_FAILED');
    }

    if (!supabaseAdmin) {
      throw new HttpError(503, 'Enquiry storage is not configured', 'SUPABASE_NOT_CONFIGURED');
    }

    const normalized = {
      name: normalizeForStorage(input.name),
      email: normalizeForStorage(input.email).toLowerCase(),
      company: normalizeForStorage(input.company),
      projectType: normalizeForStorage(input.projectType),
      budget: normalizeForStorage(input.budget),
      timeline: normalizeForStorage(input.timeline),
      description: normalizeForStorage(input.description),
    };

    const fingerprint = createSubmissionFingerprint(normalized);

    const { data, error } = await supabaseAdmin
      .from('enquiries')
      .insert({
        name: normalized.name,
        email: normalized.email,
        company: normalized.company || null,
        project_type: normalized.projectType,
        budget: normalized.budget || null,
        timeline: normalized.timeline || null,
        description: normalized.description,
        status: 'new',
        source_ip_hash: hashIp(request.ip),
        duplicate_fingerprint: fingerprint,
      })
      .select('id, submitted_at')
      .single();

    if (error) {
      if (error.code === '23505') {
        throw new HttpError(409, 'This enquiry appears to have already been submitted', 'DUPLICATE_ENQUIRY');
      }
      console.error(error);
      throw new HttpError(502, 'Could not store the enquiry', 'SUPABASE_WRITE_FAILED');
    }

    const emailResult = await sendEnquiryNotification(
      `New PLAYERS enquiry: ${normalized.projectType}`,
      [
        `Name: ${normalized.name}`,
        `Email: ${normalized.email}`,
        `Company: ${normalized.company || 'Not specified'}`,
        `Project type: ${normalized.projectType}`,
        `Budget: ${normalized.budget || 'Not specified'}`,
        `Timeline: ${normalized.timeline || 'Not specified'}`,
        '',
        'Project description:',
        normalized.description,
        '',
        `Enquiry ID: ${data.id}`,
      ].join('\n'),
    );

    response.status(201).json({
      success: true,
      data: {
        id: data.id,
        submittedAt: data.submitted_at,
        emailNotification: emailResult.delivered,
      },
    });
  } catch (error) {
    next(error);
  }
}
