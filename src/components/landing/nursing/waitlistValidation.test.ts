import { describe, expect, it } from 'vitest';
import { ApiError } from '../../../lib/api';
import { formatWaitlistError, validateWaitlistForm, type WaitlistFormValues } from './waitlistValidation';

const base: WaitlistFormValues = {
  name: 'Maria Clara Santos',
  email: 'Maria.Santos@Example.com',
  school: '',
  examMonth: '',
};

describe('validateWaitlistForm', () => {
  it('accepts required fields only and normalizes name and email', () => {
    const res = validateWaitlistForm({
      name: '  Maria Clara Santos  ',
      email: '  Maria.Santos@Example.com  ',
      school: '   ',
      examMonth: '',
    });

    expect(res).toEqual({
      ok: true,
      body: {
        license: 'nursing',
        name: 'Maria Clara Santos',
        email: 'maria.santos@example.com',
      },
    });
  });

  it('includes optional school and examMonth when provided', () => {
    const res = validateWaitlistForm({
      ...base,
      school: '  University of Santo Tomas  ',
      examMonth: '2027-05',
    });

    expect(res).toEqual({
      ok: true,
      body: {
        license: 'nursing',
        name: 'Maria Clara Santos',
        email: 'maria.santos@example.com',
        school: 'University of Santo Tomas',
        examMonth: '2027-05',
      },
    });
  });

  it('supports specifying license="let"', () => {
    const res = validateWaitlistForm(base, 'let');
    expect(res).toEqual({
      ok: true,
      body: {
        license: 'let',
        name: 'Maria Clara Santos',
        email: 'maria.santos@example.com',
      },
    });
  });

  it('offers only the 2027 sittings for civil', () => {
    expect(validateWaitlistForm({ ...base, examMonth: '2027-09' }, 'civil')).toMatchObject({
      ok: true,
      body: { license: 'civil', examMonth: '2027-09' },
    });
    expect(validateWaitlistForm(base, 'civil').ok).toBe(true);
    expect(validateWaitlistForm({ ...base, examMonth: '2028-03' }, 'civil')).toMatchObject({ ok: false, field: 'examMonth' });
  });

  it('offers only March and August 2027 sittings for cse', () => {
    expect(validateWaitlistForm({ ...base, examMonth: '2027-03' }, 'cse')).toMatchObject({
      ok: true,
      body: { license: 'cse', examMonth: '2027-03' },
    });
    expect(validateWaitlistForm({ ...base, examMonth: '2027-08' }, 'cse')).toMatchObject({
      ok: true,
      body: { license: 'cse', examMonth: '2027-08' },
    });
    expect(validateWaitlistForm(base, 'cse').ok).toBe(true);
    expect(validateWaitlistForm({ ...base, examMonth: '2027-09' }, 'cse')).toMatchObject({ ok: false, field: 'examMonth' });
  });

  it('rejects empty, too-short, or too-long names', () => {
    expect(validateWaitlistForm({ ...base, name: '   ' })).toMatchObject({ ok: false, field: 'name' });
    expect(validateWaitlistForm({ ...base, name: 'A' })).toMatchObject({ ok: false, field: 'name' });
    expect(validateWaitlistForm({ ...base, name: 'A'.repeat(81) })).toMatchObject({ ok: false, field: 'name' });
  });

  it('accepts boundary name lengths (2 and 80 characters)', () => {
    expect(validateWaitlistForm({ ...base, name: 'Jo' }).ok).toBe(true);
    expect(validateWaitlistForm({ ...base, name: 'A'.repeat(80) }).ok).toBe(true);
  });

  it('rejects missing or invalid email addresses', () => {
    expect(validateWaitlistForm({ ...base, email: '' })).toMatchObject({ ok: false, field: 'email' });
    expect(validateWaitlistForm({ ...base, email: 'not-an-email' })).toMatchObject({ ok: false, field: 'email' });
    expect(validateWaitlistForm({ ...base, email: 'a@b' })).toMatchObject({ ok: false, field: 'email' });
    expect(validateWaitlistForm({ ...base, email: `${'a'.repeat(196)}@b.co` })).toMatchObject({ ok: false, field: 'email' });
  });

  it('rejects school names over 120 characters', () => {
    expect(validateWaitlistForm({ ...base, school: 'S'.repeat(121) })).toMatchObject({ ok: false, field: 'school' });
    expect(validateWaitlistForm({ ...base, school: 'S'.repeat(120) }).ok).toBe(true);
  });

  it('validates optional examMonth against EXAM_MONTH_RE', () => {
    expect(validateWaitlistForm({ ...base, examMonth: '2026-11' }).ok).toBe(true);
    expect(validateWaitlistForm({ ...base, examMonth: '2030-01' }).ok).toBe(true);

    expect(validateWaitlistForm({ ...base, examMonth: 'May 2027' })).toMatchObject({ ok: false, field: 'examMonth' });
    expect(validateWaitlistForm({ ...base, examMonth: '2027-13' })).toMatchObject({ ok: false, field: 'examMonth' });
    expect(validateWaitlistForm({ ...base, examMonth: '2027-00' })).toMatchObject({ ok: false, field: 'examMonth' });
    expect(validateWaitlistForm({ ...base, examMonth: '1999-05' })).toMatchObject({ ok: false, field: 'examMonth' });
  });
});

describe('formatWaitlistError', () => {
  it('returns the server message for ApiError responses', () => {
    expect(formatWaitlistError(new ApiError(400, 'Enter a valid email address.'))).toBe('Enter a valid email address.');
    expect(formatWaitlistError(new ApiError(429, 'Slow down and try again in a minute.'))).toBe(
      'Slow down and try again in a minute.',
    );
  });

  it('falls back to a clear message on unexpected errors', () => {
    expect(formatWaitlistError(new TypeError('Failed to fetch'))).toMatch(/connection/i);
  });

  it('takes the August 2027 sitting for the psychometrician waitlist', () => {
    expect(validateWaitlistForm({ ...base, examMonth: '2027-08' }, 'pmle')).toMatchObject({ ok: true, body: { license: 'pmle' } });
    expect(validateWaitlistForm({ ...base, examMonth: '2027-02' }, 'pmle')).toMatchObject({ ok: false, field: 'examMonth' });
  });

  it('offers August 2027 and February 2028 for the criminology waitlist', () => {
    expect(validateWaitlistForm({ ...base, examMonth: '2027-08' }, 'crim')).toMatchObject({ ok: true, body: { license: 'crim' } });
    expect(validateWaitlistForm({ ...base, examMonth: '2028-02' }, 'crim').ok).toBe(true);
    expect(validateWaitlistForm({ ...base, examMonth: '2027-02' }, 'crim')).toMatchObject({ ok: false, field: 'examMonth' });
  });

  it('offers August 2027 and March 2028 for the medtech waitlist', () => {
    expect(validateWaitlistForm({ ...base, examMonth: '2027-08' }, 'mtle')).toMatchObject({ ok: true, body: { license: 'mtle' } });
    expect(validateWaitlistForm({ ...base, examMonth: '2028-03' }, 'mtle').ok).toBe(true);
    expect(validateWaitlistForm({ ...base, examMonth: '2027-03' }, 'mtle')).toMatchObject({ ok: false, field: 'examMonth' });
  });

  it('takes any month for the driver\'s license waitlist', () => {
    expect(validateWaitlistForm({ ...base, examMonth: '2027-02' }, 'dl')).toMatchObject({ ok: true, body: { license: 'dl' } });
    expect(validateWaitlistForm(base, 'dl').ok).toBe(true);
  });
});
