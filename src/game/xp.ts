import type { QuestionCategory } from '../types';
import { isCriminologyTrack, isDrivingTrack, isEngineeringTrack, isGovernmentTrack, isMedtechTrack, isNursingTrack, isPharmacyTrack, isPsychologyTrack, type TrackId } from '../shared/sync-keys';

export type RankId = 'reviewee' | 'staff' | 'senior' | 'manager' | 'partner' | 'cpa';

export interface Rank {
  id: RankId;
  name: string;
  minXp: number;
}

export const RANKS: Rank[] = [
  { id: 'reviewee', name: 'Reviewee', minXp: 0 },
  { id: 'staff', name: 'Audit Staff', minXp: 500 },
  { id: 'senior', name: 'Senior Associate', minXp: 1500 },
  { id: 'manager', name: 'Manager', minXp: 3500 },
  { id: 'partner', name: 'Partner', minXp: 7000 },
  { id: 'cpa', name: 'Board-Ready CPA', minXp: 12000 },
];

export const NLE_RANKS: Rank[] = [
  { id: 'reviewee', name: 'Reviewee', minXp: 0 },
  { id: 'staff', name: 'Student Nurse', minXp: 500 },
  { id: 'senior', name: 'Staff Nurse', minXp: 1500 },
  { id: 'manager', name: 'Charge Nurse', minXp: 3500 },
  { id: 'partner', name: 'Head Nurse', minXp: 7000 },
  { id: 'cpa', name: 'Board-Ready RN', minXp: 12000 },
];

export const CIVIL_RANKS: Rank[] = [
  { id: 'reviewee', name: 'Reviewee', minXp: 0 },
  { id: 'staff', name: 'Site Trainee', minXp: 500 },
  { id: 'senior', name: 'Junior Engineer', minXp: 1500 },
  { id: 'manager', name: 'Project Engineer', minXp: 3500 },
  { id: 'partner', name: 'Senior Engineer', minXp: 7000 },
  { id: 'cpa', name: 'Board-Ready CE', minXp: 12000 },
];

export const ELECTRICAL_RANKS: Rank[] = [
  { id: 'reviewee', name: 'Reviewee', minXp: 0 },
  { id: 'staff', name: 'Apprentice', minXp: 500 },
  { id: 'senior', name: 'Wireman', minXp: 1500 },
  { id: 'manager', name: 'Lead Electrician', minXp: 3500 },
  { id: 'partner', name: 'Supervisor', minXp: 7000 },
  { id: 'cpa', name: 'Board-Ready REE', minXp: 12000 },
];

export const MECHANICAL_RANKS: Rank[] = [
  { id: 'reviewee', name: 'Reviewee', minXp: 0 },
  { id: 'staff', name: 'Shop Trainee', minXp: 500 },
  { id: 'senior', name: 'Junior Engineer', minXp: 1500 },
  { id: 'manager', name: 'Plant Engineer', minXp: 3500 },
  { id: 'partner', name: 'Chief Engineer', minXp: 7000 },
  { id: 'cpa', name: 'Board-Ready ME', minXp: 12000 },
];

const RME_RANKS: Rank[] = ELECTRICAL_RANKS.map((r) => (r.id === 'cpa' ? { ...r, name: 'Board-Ready RME' } : r));

export const PHARMACY_RANKS: Rank[] = [
  { id: 'reviewee', name: 'Reviewee', minXp: 0 },
  { id: 'staff', name: 'Pharmacy Intern', minXp: 500 },
  { id: 'senior', name: 'Junior Pharmacist', minXp: 1500 },
  { id: 'manager', name: 'Clinical Pharmacist', minXp: 3500 },
  { id: 'partner', name: 'Chief Pharmacist', minXp: 7000 },
  { id: 'cpa', name: 'Board-Ready RPh', minXp: 12000 },
];

export const PSYCHOMETRICIAN_RANKS: Rank[] = [
  { id: 'reviewee', name: 'Reviewee', minXp: 0 },
  { id: 'staff', name: 'Psychology Intern', minXp: 500 },
  { id: 'senior', name: 'Junior Psychometrician', minXp: 1500 },
  { id: 'manager', name: 'Senior Psychometrician', minXp: 3500 },
  { id: 'partner', name: 'Assessment Lead', minXp: 7000 },
  { id: 'cpa', name: 'Board-Ready RPm', minXp: 12000 },
];

/** Criminology: career steps (game ranks, not real PNP or agency ranks). */
export const CRIMINOLOGY_RANKS: Rank[] = [
  { id: 'reviewee', name: 'Reviewee', minXp: 0 },
  { id: 'staff', name: 'Criminology Intern', minXp: 500 },
  { id: 'senior', name: 'Junior Investigator', minXp: 1500 },
  { id: 'manager', name: 'Case Officer', minXp: 3500 },
  { id: 'partner', name: 'Lead Investigator', minXp: 7000 },
  { id: 'cpa', name: 'Board-Ready RCrim', minXp: 12000 },
];

/** Medical Technology: clinical laboratory career steps (game ranks, not real hospital/PRC titles). */
export const MEDTECH_RANKS: Rank[] = [
  { id: 'reviewee', name: 'Reviewee', minXp: 0 },
  { id: 'staff', name: 'MedTech Intern', minXp: 500 },
  { id: 'senior', name: 'Junior Analyst', minXp: 1500 },
  { id: 'manager', name: 'Section Lead', minXp: 3500 },
  { id: 'partner', name: 'Chief MedTech', minXp: 7000 },
  { id: 'cpa', name: 'Board-Ready RMT', minXp: 12000 },
];

/** Driver's License: licence-to-road steps (game ranks, not real LTO classifications). */
export const DRIVING_RANKS: Rank[] = [
  { id: 'reviewee', name: 'Reviewee', minXp: 0 },
  { id: 'staff', name: 'Student Driver', minXp: 500 },
  { id: 'senior', name: 'Careful Driver', minXp: 1500 },
  { id: 'manager', name: 'Road-Savvy Driver', minXp: 3500 },
  { id: 'partner', name: 'Safety Champion', minXp: 7000 },
  { id: 'cpa', name: 'Exam-Ready Driver', minXp: 12000 },
];

/** Civil Service: government-service steps (game ranks, not real plantilla positions or salary grades). */
export const CIVIL_SERVICE_RANKS: Rank[] = [
  { id: 'reviewee', name: 'Reviewee', minXp: 0 },
  { id: 'staff', name: 'Administrative Aide', minXp: 500 },
  { id: 'senior', name: 'Administrative Assistant', minXp: 1500 },
  { id: 'manager', name: 'Administrative Officer', minXp: 3500 },
  { id: 'partner', name: 'Division Chief', minXp: 7000 },
  { id: 'cpa', name: 'Exam-Ready Civil Servant', minXp: 12000 },
];

export function ranksFor(trackId?: TrackId): Rank[] {
  if (isGovernmentTrack(trackId)) return CIVIL_SERVICE_RANKS;
  if (isDrivingTrack(trackId)) return DRIVING_RANKS;
  if (isCriminologyTrack(trackId)) return CRIMINOLOGY_RANKS;
  if (isMedtechTrack(trackId)) return MEDTECH_RANKS;
  if (trackId === 'ree') return ELECTRICAL_RANKS;
  if (trackId === 'rme') return RME_RANKS;
  if (trackId === 'mech') return MECHANICAL_RANKS;
  if (isPharmacyTrack(trackId)) return PHARMACY_RANKS;
  if (isPsychologyTrack(trackId)) return PSYCHOMETRICIAN_RANKS;
  if (isEngineeringTrack(trackId)) return CIVIL_RANKS;
  return isNursingTrack(trackId) ? NLE_RANKS : RANKS;
}

export const XP_LIGHTNING_CORRECT = 5;
export const XP_MATCH_COMPLETE = 30;
export const XP_CROSSWORD_BASE = 60;
export const XP_SNL_WIN = 50;
export const XP_BOSS_WIN = 80;
export const XP_DAILY_COMPLETE = 30;
/** Per correct item in a puzzle game round. */
export const XP_PUZZLE_CORRECT = 10;
/** Per "Got it" in Swipe Cards (self-graded, so less than a quiz answer). */
export const XP_SWIPE_GOT_IT = 5;
/** Per matched pair when leaving a Match round early (a full round of 6 pays XP_MATCH_COMPLETE). */
export const XP_MATCH_PAIR = 5;
/** Per solved word when leaving a Crossword early. */
export const XP_CROSSWORD_WORD = 10;

/** XP for a correct answer. `combo` counts consecutive correct answers including this one. */
export function xpForAnswer(category: QuestionCategory, combo: number): number {
  const base = category === 'problem' ? 15 : 10;
  return base + Math.min(2 * Math.max(0, combo - 1), 10);
}

export function rankForXp(xp: number, trackId?: TrackId): { rank: Rank; next: Rank | null; progress: number } {
  const ranks = ranksFor(trackId);
  let idx = 0;
  for (let i = 0; i < ranks.length; i++) if (xp >= ranks[i].minXp) idx = i;
  const rank = ranks[idx];
  const next = ranks[idx + 1] ?? null;
  const progress = next ? (xp - rank.minXp) / (next.minXp - rank.minXp) : 1;
  return { rank, next, progress: Math.min(1, Math.max(0, progress)) };
}

export function crosswordReward(_hints = 0): number {
  return XP_CROSSWORD_BASE;
}
