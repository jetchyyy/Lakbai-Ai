import { EMAIL_RE } from '../../auth/styles';
import { ApiError } from '../../../lib/api';
import { EXAM_MONTH_RE, WAITLIST_EXAM_MONTHS, type WaitlistBody, type WaitlistLicense } from '../../../shared/waitlist';

export interface WaitlistFormValues {
  name: string;
  email: string;
  school: string;
  examMonth: string;
}

export type WaitlistField = keyof WaitlistFormValues;

export type WaitlistValidationResult =
  | { ok: true; body: WaitlistBody }
  | { ok: false; error: string; field: WaitlistField };

export const WAITLIST_LIMITS = {
  nameMin: 2,
  nameMax: 80,
  emailMax: 200,
  schoolMax: 120,
} as const;

/** Validates and normalizes a waitlist form into the POST /api/waitlist payload. */
export function validateWaitlistForm(
  values: WaitlistFormValues,
  license: WaitlistLicense = 'nursing',
): WaitlistValidationResult {
  const name = values.name.trim();
  const email = values.email.trim();
  const school = values.school.trim();
  const examMonth = values.examMonth.trim();

  if (name.length === 0) {
    return { ok: false, field: 'name', error: 'Enter your full name.' };
  }
  if (name.length < WAITLIST_LIMITS.nameMin) {
    return { ok: false, field: 'name', error: 'Enter your full name (at least 2 characters).' };
  }
  if (name.length > WAITLIST_LIMITS.nameMax) {
    return { ok: false, field: 'name', error: `Full name must be ${WAITLIST_LIMITS.nameMax} characters or fewer.` };
  }

  if (email.length === 0) {
    return { ok: false, field: 'email', error: 'Enter your email address.' };
  }
  if (email.length > WAITLIST_LIMITS.emailMax || !EMAIL_RE.test(email)) {
    return { ok: false, field: 'email', error: 'Enter a valid email address.' };
  }

  if (school.length > WAITLIST_LIMITS.schoolMax) {
    return { ok: false, field: 'school', error: `School name must be ${WAITLIST_LIMITS.schoolMax} characters or fewer.` };
  }

  if (examMonth.length > 0 && !EXAM_MONTH_RE.test(examMonth)) {
    return { ok: false, field: 'examMonth', error: 'Pick a valid exam month (YYYY-MM, for example 2027-05).' };
  }

  const sittings = WAITLIST_EXAM_MONTHS[license];
  if (sittings && examMonth && !sittings.some((m) => m.value === examMonth)) {
    return { ok: false, field: 'examMonth', error: `Pick ${sittings.map((m) => m.label).join(' or ')}.` };
  }

  const body: WaitlistBody = {
    license,
    name,
    email: email.toLowerCase(),
    ...(school ? { school } : {}),
    ...(examMonth ? { examMonth } : {}),
  };

  return { ok: true, body };
}

/** Converts an API or network failure into a readable message for the waitlist alert banner. */
export function formatWaitlistError(err: unknown): string {
  if (err instanceof ApiError) {
    if (err.status === 429) {
      return err.message || 'Too many requests. Please wait a moment and try again.';
    }
    return err.message || 'Could not join the waitlist. Please try again.';
  }
  return 'Could not reach the server. Check your connection and try again.';
}
