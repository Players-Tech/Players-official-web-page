import { Resend } from 'resend';
import { env } from '../config/env.js';

const resend = env.RESEND_API_KEY ? new Resend(env.RESEND_API_KEY) : null;

export const isEmailConfigured = Boolean(resend && env.RESEND_FROM_EMAIL && env.CONTACT_NOTIFICATION_EMAIL);

export async function sendEnquiryNotification(subject: string, text: string) {
  if (!resend || !env.RESEND_FROM_EMAIL || !env.CONTACT_NOTIFICATION_EMAIL) {
    return { delivered: false, reason: 'EMAIL_NOT_CONFIGURED' };
  }

  await resend.emails.send({
    from: env.RESEND_FROM_EMAIL,
    to: env.CONTACT_NOTIFICATION_EMAIL,
    subject,
    text,
  });

  return { delivered: true };
}
