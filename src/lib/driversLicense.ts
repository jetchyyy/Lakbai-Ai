import type { DlLevel } from '../shared/sync-keys';
import type { SubjectCode } from '../types';

/**
 * The LTO Driver's License written exam's numbers, in one place (mock exam and the level picker).
 * 60 items and 80% to pass are well sourced; the time limit and the items per subject are our estimate.
 * Source: docs/superpowers/specs/2026-12-30-drivers-license-track-design.md.
 */
export const DL_EXAM = {
  passing: 80,
  levels: {
    nonpro: { name: 'Non-Professional', minutes: 60, sections: { DSGN: 18, DRUL: 18, DLAW: 10, DSAF: 14 } },
    pro: { name: 'Professional', minutes: 60, sections: { DSGN: 14, DRUL: 14, DLAW: 10, DSAF: 10, DPRO: 12 } },
  },
} as const satisfies { passing: number; levels: Record<DlLevel, { name: string; minutes: number; sections: Partial<Record<SubjectCode, number>> }> };

export const DL_ESTIMATE_NOTE = 'The split by subject and the 60 minutes are our estimate, the LTO does not publish them.';

export const DEFAULT_DL_LEVEL: DlLevel = 'nonpro';

export const dlLevelOf = (level?: string | null): DlLevel => (level === 'pro' ? 'pro' : DEFAULT_DL_LEVEL);

/** A level's subjects, in exam order. */
export const dlSubjects = (level?: DlLevel | null): SubjectCode[] => Object.keys(DL_EXAM.levels[dlLevelOf(level)].sections) as SubjectCode[];

export const dlItems = (level?: DlLevel | null): number => Object.values(DL_EXAM.levels[dlLevelOf(level)].sections).reduce((a, b) => a + b, 0);

/** The exam is taken on any working day: people pick their own date, up to a year ahead, as YYYY-MM-DD. */
export const DL_DATE_MAX_DAYS = 365;

const ymd = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

/** The first and last date the picker allows (today to one year ahead), local time. */
export function dlDateRange(now = new Date()): { min: string; max: string } {
  const max = new Date(now.getFullYear(), now.getMonth(), now.getDate() + DL_DATE_MAX_DAYS);
  return { min: ymd(now), max: ymd(max) };
}

/** Whether `value` is a real date from today to one year ahead. */
export function isValidDlDate(value: string | null | undefined, now = new Date()): boolean {
  if (!value || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [y, m, d] = value.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  if (dt.getFullYear() !== y || dt.getMonth() !== m - 1 || dt.getDate() !== d) return false;
  const { min, max } = dlDateRange(now);
  return value >= min && value <= max;
}
