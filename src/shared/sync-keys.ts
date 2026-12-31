import type { Offer } from './billing';
import type { SubjectCode } from '../types';

/**
 * localStorage keys mirrored to the account (shared by the app and the Worker,
 * which rejects anything else). The theme stays per device and is not synced.
 */
export const SYNCED_KEYS = [
  'cpa-user-stats',
  'cpa-mistakes',
  'cpa-quiz-history',
  'cpa-bookmarks',
  'cpa-daily-activity',
  'cpa-game-progress',
  'cpa-srs',
  'cpa-review',
  'cpa-snl-save',
  'cpa-pet',
  'cpa-rank-seen',
  'cpa-question-type',
  'cpa-settings-daily-goal',
  'cpa-settings-difficulty',
  'cpa-settings-timer-preset',
  'cpa-mock-boards',
  'cpa-let-mock-boards',
  'cpa-civil-mock-boards',
  'cpa-ree-mock-boards',
  'cpa-rme-mock-boards',
  'cpa-mech-mock-boards',
  'cpa-phle-mock-boards',
  'cpa-cse-mock-boards',
  'cpa-pmle-mock-boards',
  'cpa-crim-mock-boards',
  'cpa-mtle-mock-boards',
  'cpa-study-plan',
  'cpa-study-plan-others',
  'cpa-study-plan-done',
] as const;

export type SyncedKey = (typeof SYNCED_KEYS)[number];

export const isSyncedKey = (k: unknown): k is SyncedKey => typeof k === 'string' && (SYNCED_KEYS as readonly string[]).includes(k);

export const SUBJECTS = [
  'FAR', 'AFAR', 'AUD', 'TAX', 'RFBT', 'MAS',
  'CTT', 'CTB', 'CB', 'CAT',
  'NP1', 'NP2', 'NP3', 'NP4', 'NP5',
  'RN1', 'RN2', 'RN3', 'RN4',
  'LGE', 'LPE', 'LENG', 'LFIL', 'LMAT', 'LSCI', 'LSOC', 'LVAL', 'LPED', 'LCAR', 'LAFA', 'LHE', 'LIA', 'LICT', 'LTVT',
  'CSTR', 'CMST', 'CHGE',
  'EMAT', 'ESAS', 'EEPS', 'MTEC', 'MPEC',
  'IPPE', 'MEMA', 'MDSP',
  'PCHEM', 'PCOG', 'PPRAC', 'PCOL', 'PCEUT', 'PQAQC',
  'VERB', 'NUMA', 'ANLY', 'CLER', 'GINF',
  'DEVP', 'ABNP', 'IOPS', 'PSAS',
  'DSGN', 'DRUL', 'DLAW', 'DSAF', 'DPRO',
  'CLAJ', 'LEAD', 'CDIN', 'FSCI', 'CRIM', 'CORA',
] as const;
/** Civil Service Exam levels: Professional or Subprofessional. */
export const CSE_LEVELS = ['prof', 'sub'] as const;
export type CseLevel = (typeof CSE_LEVELS)[number];
/** Driver's License levels: Non-Professional or Professional. */
export const DL_LEVELS = ['nonpro', 'pro'] as const;
export type DlLevel = (typeof DL_LEVELS)[number];
/** LET Secondary majors (8 specialization codes). Elementary takers have `letMajor: null`. */
export const LET_MAJORS = ['LENG', 'LFIL', 'LMAT', 'LSCI', 'LSOC', 'LVAL', 'LPED', 'LCAR', 'LAFA', 'LHE', 'LIA', 'LICT', 'LTVT'] as const;
/** What the user reviews for: the CPA board exam, a technician certification, the Nursing board exam (NLE), the US NCLEX-RN, the Pharmacist Licensure Exam (PhLE), the Psychometricians exam (PmLE), the Medical Technologist exam (MTLE), the LET, or an engineering exam (Civil, Electrical, Master Electrician, Mechanical), the Civil Service Exam, the Criminologist exam (CLE), or the LTO Driver's License exam. */
export const TRACKS = ['cpa', 'ctt', 'ctb', 'cb', 'cat', 'nle', 'nclex', 'phle', 'pmle', 'mtle', 'let', 'civil', 'ree', 'rme', 'mech', 'cse', 'crim', 'dl'] as const;
export type TrackId = (typeof TRACKS)[number];
/** Nursing licenses (NLE in the Philippines, NCLEX-RN in the US): no legacy CPA XP, nursing ranks and games. */
export const NURSING_TRACKS: readonly TrackId[] = ['nle', 'nclex'];
export const isNursingTrack = (id: string | null | undefined): boolean => (NURSING_TRACKS as readonly string[]).includes(id ?? '');
/** Pharmacy license (PhLE): no legacy CPA XP, pharmacy ranks. */
export const PHARMACY_TRACKS: readonly TrackId[] = ['phle'];
export const isPharmacyTrack = (id: string | null | undefined): boolean => (PHARMACY_TRACKS as readonly string[]).includes(id ?? '');
/** Psychology license (PmLE): no legacy CPA XP, psychometrician ranks. */
export const PSYCHOLOGY_TRACKS: readonly TrackId[] = ['pmle'];
export const isPsychologyTrack = (id: string | null | undefined): boolean => (PSYCHOLOGY_TRACKS as readonly string[]).includes(id ?? '');
/** Medical Technology license (MTLE): no legacy CPA XP, medtech ranks. */
export const MEDTECH_TRACKS: readonly TrackId[] = ['mtle'];
export const isMedtechTrack = (id: string | null | undefined): boolean => (MEDTECH_TRACKS as readonly string[]).includes(id ?? '');
/** Healthcare licenses (Nursing, Pharmacy, Psychology and Medical Technology). */
export const isHealthcareTrack = (id: string | null | undefined): boolean => isNursingTrack(id) || isPharmacyTrack(id) || isPsychologyTrack(id) || isMedtechTrack(id);
/** Teaching licenses (LET): no legacy CPA XP. */
export const TEACHING_TRACKS: readonly TrackId[] = ['let'];
export const isTeachingTrack = (id: string | null | undefined): boolean => (TEACHING_TRACKS as readonly string[]).includes(id ?? '');
/** Engineering licenses (Civil, Electrical Engineer, Master Electrician, Mechanical Engineer): no legacy CPA XP. */
export const ENGINEERING_TRACKS: readonly TrackId[] = ['civil', 'ree', 'rme', 'mech'];
export const isEngineeringTrack = (id: string | null | undefined): boolean => (ENGINEERING_TRACKS as readonly string[]).includes(id ?? '');
/** Government exams (Civil Service): no legacy CPA XP, government-service ranks. */
export const GOVERNMENT_TRACKS: readonly TrackId[] = ['cse'];
export const isGovernmentTrack = (id: string | null | undefined): boolean => (GOVERNMENT_TRACKS as readonly string[]).includes(id ?? '');
/** Criminology license (CLE): no legacy CPA XP, criminologist ranks. */
export const CRIMINOLOGY_TRACKS: readonly TrackId[] = ['crim'];
export const isCriminologyTrack = (id: string | null | undefined): boolean => (CRIMINOLOGY_TRACKS as readonly string[]).includes(id ?? '');
/** Driving license (LTO Driver's License exam): no legacy CPA XP, driving ranks. */
export const DRIVING_TRACKS: readonly TrackId[] = ['dl'];
export const isDrivingTrack = (id: string | null | undefined): boolean => (DRIVING_TRACKS as readonly string[]).includes(id ?? '');
/** Licenses that came after per-license XP, so they start clean (no legacy CPA XP or badges). */
export const isNonAccountingTrack = (id: string | null | undefined): boolean =>
  isHealthcareTrack(id) || isTeachingTrack(id) || isEngineeringTrack(id) || isGovernmentTrack(id) || isCriminologyTrack(id) || isDrivingTrack(id);
export const STATUSES = ['student', 'first-taker', 'retaker', 'working'] as const;

/** Profile as the app sends and receives it over /api. */
export interface ApiProfile {
  firstName: string;
  track: TrackId;
  status: (typeof STATUSES)[number] | null;
  yearLevel: number | null;
  targetExam: string | null;
  focusSubjects: string[];
  dailyQuestions: number;
  /** Secondary LET major (one of the 8 major subject codes), or null for Elementary / non-LET tracks. */
  letMajor?: SubjectCode | null;
  /** Civil Service level; null for other tracks. */
  cseLevel?: CseLevel | null;
  /** Driver's License level; null for other tracks. */
  dlLevel?: DlLevel | null;
  /** When the license last changed (ISO); switching is allowed again 30 days later. Read-only. */
  trackChangedAt?: string | null;
  /** The license the person came from when they opened Driver's License (free to go back to). Read-only, set by the database. */
  trackBeforeDl?: TrackId | null;
}

/** Features this user (or, signed out, any visitor) can use. */
export interface Features {
  /** The Nursing (NLE) track: flag on, early access, or staff. */
  nursing: boolean;
  /** The NCLEX-RN track: flag on, early access, or staff. */
  nclex?: boolean;
  /** The LET (teachers) track: flag on, early access, or staff. */
  let?: boolean;
  /** The Civil Engineering track: flag on, early access, or staff. */
  civil?: boolean;
  /** The Electrical Engineer and Master Electrician tracks: flag on, early access, or staff. */
  electrical?: boolean;
  /** The Mechanical Engineer track: flag on, early access, or staff. */
  mechanical?: boolean;
  /** The Pharmacist (PhLE) track: flag on, early access, or staff. */
  pharmacy?: boolean;
  /** The Civil Service Exam track: flag on, early access, or staff. */
  civilService?: boolean;
  /** The Psychometricians (PmLE) track: flag on, early access, or staff. */
  psychometrician?: boolean;
  /** The Driver's License (LTO exam) track: flag on, early access, or staff. */
  driversLicense?: boolean;
  /** The Criminology (CLE) track: flag on, early access, or staff. */
  criminology?: boolean;
  /** The Medical Technology (MTLE) track: flag on, early access, or staff. */
  medtech?: boolean;
  /** Ask Ody is switched on (it still needs Pro; see /api/ai/status). */
  aiTutor?: boolean;
  /** Chat with Ody is switched on (it still needs Pro). */
  odyChat?: boolean;
}

/** Days between license switches. */
export const TRACK_SWITCH_DAYS = 30;

export type Role = 'user' | 'viewer' | 'admin';

export interface Announcement {
  id: number;
  message: string;
  linkUrl: string | null;
  linkLabel: string | null;
  tone: 'info' | 'success' | 'warning';
}

/** GET /api/me */
export interface MeResponse {
  /** proUntil: end of free or paid Pro time (ISO), null if never had Pro. */
  user: { id: string; email: string; name: string; role: Role; proUntil?: string | null } | null;
  profile?: ApiProfile | null;
  state?: { key: string; data: unknown }[];
  announcement?: Announcement | null;
  offer?: Offer | null;
  /** The account was suspended by an admin (the session has been ended). */
  suspended?: boolean;
  features?: Features;
}

/** GET /api/referrals */
export interface ReferralsResponse {
  code: string;
  proUntil: string | null;
  invitedBy: string | null;
  /** New account (first 7 days) that hasn't used a code yet. */
  canClaim: boolean;
  myReferral: { status: ReferralStatus; days: number } | null;
  settings: {
    refereeDays: number;
    referrerDays: number;
    minQuestions: number;
    monthlyCap: number;
    milestones: { at: number; days: number }[];
  };
  qualified: number;
  daysEarned: number;
  friends: { name: string; status: ReferralStatus; days: number; joinedAt: string }[];
}

export type ReferralStatus = 'pending' | 'qualified' | 'capped' | 'rejected';

/** GET /api/admin/flags */
export interface AdminFlag {
  key: string;
  enabled: boolean;
  updatedAt: string;
}

export interface AdminFlagsResponse {
  items: AdminFlag[];
}

/** License & early access slice on GET /api/admin/users/:id */
export interface AdminUserLicense {
  track: TrackId | string;
  earlyAccess: string[];
  trackChangedAt: string | null;
}

/** POST /api/admin/users/:id/early-access */
export interface AdminEarlyAccessBody {
  nursing: boolean;
  switchToNursing?: boolean;
}

/** POST /api/admin/users/:id/early-access-nclex */
export interface AdminNclexAccessBody {
  nclex: boolean;
  switchToNclex?: boolean;
}

/** POST /api/admin/users/:id/let-access */
export interface AdminLetAccessBody {
  let: boolean;
  switchToLet?: boolean;
}

/** POST /api/admin/users/:id/civil-access */
export interface AdminCivilAccessBody {
  civil: boolean;
  switchToCivil?: boolean;
}

/** POST /api/admin/users/:id/electrical-access */
export interface AdminElectricalAccessBody {
  electrical: boolean;
  /** Also move the user onto one of the two electrical licenses. */
  switchTo?: 'ree' | 'rme';
}

/** POST /api/admin/users/:id/mechanical-access */
export interface AdminMechanicalAccessBody {
  mechanical: boolean;
  switchToMechanical?: boolean;
}

/** POST /api/admin/users/:id/pharmacy-access */
export interface AdminPharmacyAccessBody {
  pharmacy: boolean;
  switchToPharmacy?: boolean;
}

/** POST /api/admin/users/:id/civil-service-access */
export interface AdminCivilServiceAccessBody {
  civilService: boolean;
  switchToCivilService?: boolean;
}

/** POST /api/admin/users/:id/psychometrician-access */
export interface AdminPsychometricianAccessBody {
  psychometrician: boolean;
  switchToPsychometrician?: boolean;
}

/** POST /api/admin/users/:id/drivers-license-access */
export interface AdminDriversLicenseAccessBody {
  driversLicense: boolean;
  switchToDriversLicense?: boolean;
}

/** POST /api/admin/users/:id/criminology-access */
export interface AdminCriminologyAccessBody {
  criminology: boolean;
  switchToCriminology?: boolean;
}

/** POST /api/admin/users/:id/medtech-access */
export interface AdminMedtechAccessBody {
  medtech: boolean;
  switchToMedtech?: boolean;
}
