import { Resend } from 'resend';

// Lazily instantiate so missing key doesn't crash build
let _resend: Resend | null = null;

export function getResend(): Resend {
  if (!_resend) {
    _resend = new Resend(process.env.RESEND_API_KEY);
  }
  return _resend;
}

export const FROM_EMAIL = process.env.RESEND_FROM_EMAIL || 'noreply@evjobs.ai';
export const FROM_NAME = 'evjobs.ai';
export const FROM = `${FROM_NAME} <${FROM_EMAIL}>`;

export const REPLY_TO = 'mason@evjobs.ai';
