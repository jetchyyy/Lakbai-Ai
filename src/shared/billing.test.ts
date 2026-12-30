import { describe, expect, test, it } from 'vitest';
import { isSchoolEmail, isSeasonPlan, SCHOOL_EMAIL_RE } from './billing';

test('accepts school emails only', () => {
  for (const e of ['juan@up.edu.ph', 'j.cruz@iskolarngbayan.pup.edu.ph', 'juan@student.ateneo.edu']) expect(e).toMatch(SCHOOL_EMAIL_RE);
  for (const e of ['juan@gmail.com', 'juan@edu.ph', 'juan@up.edu.ph.evil.com', 'juan@fakeedu.ph', 'juan+2@up.edu.ph', 'a@gmail.com,b@up.edu.ph', 'juan@evil.com\n@up.edu.ph'])
    expect(e).not.toMatch(SCHOOL_EMAIL_RE);
});

test('isSchoolEmail accepts .edu.ph, .edu, and allowlisted school domains like phinmaed.com', () => {
  for (const e of [
    'juan@up.edu.ph',
    'juan@student.ateneo.edu',
    'jese.madaya.swu@phinmaed.com',
    'student@sub.phinmaed.com',
    '  Jese.Madaya.SWU@PHINMAED.COM  ',
  ]) {
    expect(isSchoolEmail(e)).toBe(true);
  }
  for (const e of [
    'juan@gmail.com',
    'jese.madaya.swu+1@phinmaed.com',
    'user@evilphinmaed.com',
    'user@phinmaed.com.evil.com',
    'user@phinmaed.ph',
  ]) {
    expect(isSchoolEmail(e)).toBe(false);
  }
});

describe('isSeasonPlan', () => {
  it('finds the 6-month Season Pass, so Driver\'s License can hide it, and no other plan', () => {
    expect(isSeasonPlan({ id: 'season', kind: 'paid', durationDays: 180 })).toBe(true);
    expect(isSeasonPlan({ id: 'half-year', kind: 'paid', durationDays: 180 })).toBe(true);
    for (const p of [{ id: 'free', kind: 'free' as const, durationDays: null }, { id: 'monthly', kind: 'paid' as const, durationDays: 30 }, { id: 'quarter', kind: 'paid' as const, durationDays: 90 }, { id: 'ody-500', kind: 'topup' as const, durationDays: 0 }]) {
      expect(isSeasonPlan(p), p.id).toBe(false);
    }
  });
});
