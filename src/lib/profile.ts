import { useLocalStorage } from '../hooks/useLocalStorage';
import type { SubjectCode } from '../types';
import type { CseLevel, DlLevel, TrackId } from '../shared/sync-keys';

export type ReviewerStatus = 'student' | 'first-taker' | 'retaker' | 'working';

/** Answers from the sign-up onboarding. TODO(db): store with the user record. */
export interface Profile {
  /** CPA board exam or a technician certification; missing means CPA (profiles saved before tracks). */
  track?: TrackId;
  status: ReviewerStatus;
  /** BSA year level, students only (1-5). */
  yearLevel?: number;
  /** Target exam sitting, e.g. "2027-05", or "later" / "unsure". Driver's License: a date, "2027-05-14". */
  targetExam?: string;
  focusSubjects: SubjectCode[];
  /** Secondary LET major (one of the 13 major subject codes), or null for Elementary / non-LET tracks. */
  letMajor?: SubjectCode | null;
  /** Civil Service level; missing means Professional. */
  cseLevel?: CseLevel;
  /** Driver's License level; missing means Non-Professional. */
  dlLevel?: DlLevel;
  /** Questions per day; drives the Home daily goal. */
  dailyQuestions: number;
  /** When the license last changed (ISO); switching is allowed again 30 days later. Read-only. */
  trackChangedAt?: string | null;
  /** The license the person came from when they opened Driver's License; they can go back to it for free. Read-only. */
  trackBeforeDl?: TrackId | null;
}

export const DEFAULT_DAILY_QUESTIONS = 30;
const PROFILE_KEY = 'cpa-profile';

export function useProfile() {
  const [profile, setProfile] = useLocalStorage<Profile | null>(PROFILE_KEY, null);
  return { profile, setProfile };
}

/** The next three months, for certifications that schedule exams through the year. */
export function nextMonths(now = new Date(), count = 3): { value: string; label: string }[] {
  return Array.from({ length: count }, (_, i) => {
    const d = new Date(now.getFullYear(), now.getMonth() + 1 + i, 1);
    return {
      value: `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`,
      label: d.toLocaleString('en-PH', { month: 'long', year: 'numeric' }),
    };
  });
}

/** The next two CPALE sittings (May and October) after `now`. */
export function nextSittings(now = new Date()): { value: string; label: string }[] {
  const out: { value: string; label: string }[] = [];
  for (let y = now.getFullYear(); out.length < 2; y++) {
    for (const m of [4, 9]) {
      if (new Date(y, m, 1) > now && out.length < 2) {
        out.push({
          value: `${y}-${String(m + 1).padStart(2, '0')}`,
          label: `${new Date(y, m).toLocaleString('en-PH', { month: 'long' })} ${y}`,
        });
      }
    }
  }
  return out;
}

/** The next two LET sittings (March and September) after `now`. */
export const nextLetSittings = (now = new Date()) => nextTwoSittings([2, 8], now);

/** The next two electrical sittings (April and September in 2026) after `now`. */
export const nextElectricalSittings = (now = new Date()) => nextTwoSittings([3, 8], now);

/** The next two Mechanical Engineer sittings (February and August) after `now`. */
export const nextMechanicalSittings = (now = new Date()) => nextTwoSittings([1, 7], now);

/** The next two Pharmacist Licensure Exam sittings (April and October) after `now`. */
export const nextPharmacySittings = (now = new Date()) => nextTwoSittings([3, 9], now);

/** The next two Psychometricians Licensure Exam sittings (held once a year, in August) after `now`. */
export const nextPsychometricianSittings = (now = new Date()) => nextTwoSittings([7], now);

/** The next two Medical Technologist Licensure Exam sittings (March and August) after `now`. */
export const nextMedtechSittings = (now = new Date()) => nextTwoSittings([2, 7], now);

/** The next two Criminologist Licensure Exam sittings (February and August) after `now`. */
export const nextCriminologySittings = (now = new Date()) => nextTwoSittings([1, 7], now);

/** The next two Civil Service Exam (paper and pencil) sittings, March and August, after `now`. */
export const nextCseSittings = (now = new Date()) => nextTwoSittings([2, 7], now);

/** The next two sittings after `now` for an exam held in these (0-based) months every year. */
function nextTwoSittings(months: readonly number[], now: Date): { value: string; label: string }[] {
  const out: { value: string; label: string }[] = [];
  for (let y = now.getFullYear(); out.length < 2; y++) {
    for (const m of months) {
      if (new Date(y, m, 1) > now && out.length < 2) {
        out.push({
          value: `${y}-${String(m + 1).padStart(2, '0')}`,
          label: `${new Date(y, m).toLocaleString('en-PH', { month: 'long' })} ${y}`,
        });
      }
    }
  }
  return out;
}

/** Announced exam days; other sittings show the month only. */
const CIVIL_EXAM_DAYS: Record<string, string> = { '2027-03': 'March 1-2, 2027', '2027-09': 'September 25-26, 2027' };

/** The next two Civil Engineering sittings (March and September, like the LET) after `now`. */
export function nextCivilSittings(now = new Date()): { value: string; label: string }[] {
  return nextLetSittings(now).map((s) => ({ ...s, label: CIVIL_EXAM_DAYS[s.value] ?? s.label }));
}

/** The next two sittings of an engineering license after `now`. */
export const nextEngineeringSittings = (track: string) =>
  track === 'civil' ? nextCivilSittings() : track === 'mech' ? nextMechanicalSittings() : nextElectricalSittings();
