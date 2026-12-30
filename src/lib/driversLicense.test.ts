import { describe, expect, it } from 'vitest';
import { DL_EXAM, DEFAULT_DL_LEVEL, DL_DATE_MAX_DAYS, dlDateRange, dlItems, dlLevelOf, dlSubjects, isValidDlDate } from './driversLicense';
import { toApiProfile } from './sync';

describe('DL_EXAM', () => {
  it('has 80% to pass and 60 minutes and 60 items at both levels', () => {
    expect(DL_EXAM.passing).toBe(80);
    for (const level of ['nonpro', 'pro'] as const) {
      expect(DL_EXAM.levels[level].minutes).toBe(60);
      expect(dlItems(level)).toBe(60);
    }
  });

  it('splits the items as designed, with Professional Driving only for Professional', () => {
    expect(DL_EXAM.levels.nonpro.sections).toEqual({ DSGN: 18, DRUL: 18, DLAW: 10, DSAF: 14 });
    expect(DL_EXAM.levels.pro.sections).toEqual({ DSGN: 14, DRUL: 14, DLAW: 10, DSAF: 10, DPRO: 12 });
    expect(dlSubjects('nonpro')).toEqual(['DSGN', 'DRUL', 'DLAW', 'DSAF']);
    expect(dlSubjects('pro')).toContain('DPRO');
  });

  it('falls back to Non-Professional', () => {
    expect(DEFAULT_DL_LEVEL).toBe('nonpro');
    expect(dlLevelOf(undefined)).toBe('nonpro');
    expect(dlLevelOf('junk')).toBe('nonpro');
    expect(dlLevelOf('pro')).toBe('pro');
  });
});

describe('exam date', () => {
  const now = new Date(2026, 11, 30, 15, 0); // Dec 30, 2026, local time

  it('runs from today to one year ahead', () => {
    expect(DL_DATE_MAX_DAYS).toBe(365);
    expect(dlDateRange(now)).toEqual({ min: '2026-12-30', max: '2027-12-30' });
  });

  it('accepts any date in range and rejects the rest', () => {
    for (const ok of ['2026-12-30', '2026-12-31', '2027-01-29', '2027-06-15', '2027-12-30']) expect(isValidDlDate(ok, now), ok).toBe(true);
    for (const bad of ['2026-12-29', '2027-12-31', '2027-02-30', '2027-1-5', '2027-05', 'later', 'unsure', '', null, undefined]) expect(isValidDlDate(bad, now), String(bad)).toBe(false);
  });
});

describe('profile for the API', () => {
  const base = { status: 'first-taker' as const, focusSubjects: [], dailyQuestions: 20 };

  it('sends the level and a picked date for dl only', () => {
    expect(toApiProfile({ ...base, track: 'dl', dlLevel: 'pro', targetExam: '2027-03-14' })).toMatchObject({ track: 'dl', dlLevel: 'pro', cseLevel: null, targetExam: '2027-03-14' });
    expect(toApiProfile({ ...base, track: 'dl' }).dlLevel).toBe('nonpro');
    expect(toApiProfile({ ...base, track: 'cse', dlLevel: 'pro' }).dlLevel).toBeNull();
  });
});
