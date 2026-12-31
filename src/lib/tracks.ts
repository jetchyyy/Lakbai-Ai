import { useMemo } from 'react';
import { CSE_EXAM, cseItems, cseLevelOf, cseSubjects } from './civilService';
import { DL_EXAM, dlItems, dlLevelOf, dlSubjects } from './driversLicense';
import subjectsData from '../data/subjects.json';
import { LET_MAJORS, TRACKS as TRACK_IDS, type CseLevel, type DlLevel, type TrackId } from '../shared/sync-keys';
import type { Subject, SubjectCode } from '../types';
import { useProfile } from './profile';
import { useSession } from './auth';
import type { Features } from '../shared/sync-keys';

export type { TrackId };

/** What a user reviews for: the CPA board exam, one technician certification, or the Nursing board exam. */
export interface Track {
  /** In-app calculator; default 'basic' (the desk type PRC allows for CPALE). */
  /** 'none': no calculator button (Civil Service, Criminology, Driver's License). */
  calculator?: 'basic' | 'scientific' | 'none';
  /** False when Theory / Problem Solving doesn't fit the exam: every topic is one kind, so the filter would only empty topics (Civil Service, Driver's License). */
  splitsQuestionTypes?: false;
  /** Adds complex numbers (j, ∠) to the scientific calculator. */
  complexNumbers?: boolean;
  id: TrackId;
  /** Full name, e.g. "Certified Tax Technician". */
  name: string;
  /** Short label for chips and headings, e.g. "CTT". */
  short: string;
  /** Who runs the exam, shown under the name in onboarding. */
  issuer: string;
  subjects: SubjectCode[];
  /**
   * The mock exam: items drawn from the track's pool, time limit, passing mark.
   * With `papers`, it's board style: the person picks one subject paper with that many items
   * (and `minutes` is per paper), freshly reshuffled from the bank every time.
   * With `situations`, a paper is that many situations (a case + its items, 5 each) instead of
   * standalone items, when the subject has enough situations in src/data/situations.
   */
  mock: {
    items: number | 'all';
    minutes: number;
    paperMinutes?: Partial<Record<SubjectCode, number>>;
    passing: number;
    minPaper?: number;
    papers?: Partial<Record<SubjectCode, number>>;
    /** Each paper's share of the general average (mock boards); absent = plain average. */
    weights?: Partial<Record<SubjectCode, number>>;
    situations?: number;
    /**
     * Next Gen case studies (6 items each, kept together) mixed into the `items` total with
     * standalone items drawn across all the track's subjects (NCLEX-RN).
     */
    caseStudies?: number;
    /** One mixed paper: this many items from each subtest, in this order (Civil Service, Driver's License). */
    sections?: Partial<Record<SubjectCode, number>>;
  };
}

/** Every track definition, including ones still hidden for lack of content (trackOf hides those). */
export const ALL_TRACKS: Record<TrackId, Track> = {
  cpa: {
    id: 'cpa',
    name: 'CPA Licensure Exam',
    short: 'CPALE',
    issuer: 'PRC Board of Accountancy · 6 subjects',
    subjects: ['FAR', 'AFAR', 'AUD', 'TAX', 'RFBT', 'MAS'],
    // CPALE: one 3-hour paper per subject, 70 items each, RFBT 100.
    mock: { items: 70, minutes: 180, passing: 75, papers: { FAR: 70, AFAR: 70, AUD: 70, TAX: 70, MAS: 70, RFBT: 100 } },
  },
  ctt: {
    id: 'ctt',
    name: 'Certified Tax Technician',
    short: 'CTT',
    issuer: 'Philippine Association of Certified Tax Technicians (PACTT)',
    subjects: ['CTT'],
    // PACTT doesn't publish the format: a 3-hour exam, Part 1 MCQ (50 items per a 2023 candidate), 65% to pass (inferred)
    mock: { items: 50, minutes: 90, passing: 65 },
  },
  ctb: {
    id: 'ctb',
    name: 'Certified Tax Bookkeeper',
    short: 'CTB',
    issuer: 'National Institute of Taxation (NIT)',
    subjects: ['CTB'],
    // Part 1: 50 MCQs in 2 hours (NIT); 70% combined per one training provider
    mock: { items: 50, minutes: 120, passing: 70 },
  },
  cb: {
    id: 'cb',
    name: 'Certified Bookkeeper',
    short: 'CB',
    issuer: 'NIAT Level 1 · ICB (UK)-accredited',
    subjects: ['CB'],
    // One ~3-hour paper; item count and passing mark are not published
    mock: { items: 50, minutes: 90, passing: 70 },
  },
  cat: {
    id: 'cat',
    name: 'Certified Accounting Technician',
    short: 'CAT',
    issuer: 'National Institute of Accounting Technicians (NIAT)',
    subjects: ['CAT'],
    // NIAT doesn't publish item counts or a passing mark; a 3-hour sitting is the only evidence
    mock: { items: 50, minutes: 90, passing: 70 },
  },
  nclex: {
    id: 'nclex',
    name: 'NCLEX-RN',
    short: 'NCLEX-RN',
    issuer: 'NCSBN · US & Canada RN licensure',
    subjects: ['RN1', 'RN2', 'RN3', 'RN4'],
    // docs/research/nclex/overview.md: 85 items is the NCLEX-RN minimum length; 150 min and a 65% readiness target (not an NCSBN number; real NCLEX is CAT),
    // 3 Next Gen case studies (6 items each) plus standalone items across RN1-RN4.
    mock: { items: 85, minutes: 150, passing: 65, caseStudies: 3 },
  },
  nle: {
    id: 'nle',
    name: 'Nursing Licensure Exam',
    short: 'NLE',
    issuer: 'PRC Board of Nursing · 5 papers',
    subjects: ['NP1', 'NP2', 'NP3', 'NP4', 'NP5'],
    // RA 9173: 75% general average, no paper below 60%. 100 items per paper (PRC exam program).
    // Two hours per paper over two days (PRC exam program, Feb 2026; docs/research/nle/overview.md).
    // Each paper is 20 situations x 5 items (PRC NLE format; e.g. NP1 simulated exams).
    mock: { items: 100, minutes: 120, passing: 75, minPaper: 60, papers: { NP1: 100, NP2: 100, NP3: 100, NP4: 100, NP5: 100 }, situations: 20 },
  },
  let: {
    id: 'let',
    name: 'Licensure Examination for Teachers',
    short: 'LET',
    issuer: 'PRC Board for Professional Teachers',
    subjects: ['LGE', 'LPE', 'LENG', 'LFIL', 'LMAT', 'LSCI', 'LSOC', 'LVAL', 'LPED', 'LCAR', 'LAFA', 'LHE', 'LIA', 'LICT', 'LTVT'],
    // BPT Res. No. 228 s. 1996: 75% general average, no test below 50%. GenEd 2h, ProfEd 3h, majors 3.5h; LMAT 120, LTVT 100.
    mock: {
      items: 150,
      minutes: 180,
      paperMinutes: { LGE: 120, LPE: 180, LENG: 210, LFIL: 210, LMAT: 210, LSCI: 210, LSOC: 210, LVAL: 210, LPED: 210, LCAR: 210, LAFA: 210, LHE: 210, LIA: 210, LICT: 210, LTVT: 210 },
      passing: 75,
      minPaper: 50,
      papers: { LGE: 150, LPE: 150, LENG: 150, LFIL: 150, LMAT: 120, LSCI: 150, LSOC: 150, LVAL: 150, LPED: 150, LCAR: 150, LAFA: 150, LHE: 150, LIA: 150, LICT: 150, LTVT: 100 },
    },
  },
  civil: {
    id: 'civil',
    name: 'Civil Engineers Licensure Exam',
    short: 'CELE',
    issuer: 'PRC Board of Civil Engineering',
    subjects: ['CSTR', 'CMST', 'CHGE'],
    calculator: 'scientific',
    // docs/superpowers/specs/2026-12-23-civil-track-design.md: weighted 35/35/30 average of 70%, no paper below 50%.
    mock: {
      items: 75,
      minutes: 360,
      paperMinutes: { CSTR: 360, CMST: 300, CHGE: 240 },
      passing: 70,
      minPaper: 50,
      papers: { CSTR: 75, CMST: 75, CHGE: 50 },
      weights: { CSTR: 35, CMST: 35, CHGE: 30 },
    },
  },
  // Items, hours and weights: docs/research/electrical/overview.md (Board Res. No. 40 s. 2024, Sept 2026 program).
  ree: {
    id: 'ree',
    name: 'Registered Electrical Engineers Licensure Exam',
    short: 'REELE',
    issuer: 'PRC Board of Electrical Engineering',
    subjects: ['EMAT', 'ESAS', 'EEPS'],
    calculator: 'scientific',
    complexNumbers: true,
    mock: {
      items: 100,
      minutes: 300,
      paperMinutes: { EMAT: 300, ESAS: 240, EEPS: 360 },
      passing: 70,
      minPaper: 50,
      papers: { EMAT: 100, ESAS: 100, EEPS: 100 },
      weights: { EMAT: 25, ESAS: 30, EEPS: 45 },
    },
  },
  rme: {
    id: 'rme',
    name: 'Registered Master Electricians Licensure Exam',
    short: 'RMELE',
    issuer: 'PRC Board of Electrical Engineering',
    subjects: ['MTEC', 'MPEC'],
    calculator: 'scientific',
    complexNumbers: true,
    mock: {
      items: 50,
      minutes: 240,
      paperMinutes: { MTEC: 240, MPEC: 240 },
      passing: 70,
      minPaper: 50,
      papers: { MTEC: 50, MPEC: 50 },
      weights: { MTEC: 50, MPEC: 50 },
    },
  },
  // Hours, weights and pass rule: docs/research/mechanical/overview.md (Aug 2026 program, RA 8495).
  mech: {
    id: 'mech',
    name: 'Mechanical Engineers Licensure Exam',
    short: 'MELE',
    issuer: 'PRC Board of Mechanical Engineering',
    subjects: ['IPPE', 'MEMA', 'MDSP'],
    calculator: 'scientific',
    mock: {
      items: 100,
      minutes: 360,
      paperMinutes: { IPPE: 360, MEMA: 360, MDSP: 360 },
      passing: 70,
      minPaper: 50,
      papers: { IPPE: 100, MEMA: 100, MDSP: 100 },
      weights: { IPPE: 35, MEMA: 35, MDSP: 30 },
    },
  },
  // Hours, weights and pass rule: docs/research/pharmacy/overview.md (RA 10918 Sec. 17).
  phle: {
    id: 'phle',
    name: 'Pharmacist Licensure Exam',
    short: 'PhLE',
    issuer: 'PRC Board of Pharmacy',
    subjects: ['PCHEM', 'PCOG', 'PPRAC', 'PCOL', 'PCEUT', 'PQAQC'],
    calculator: 'scientific',
    mock: {
      items: 100,
      minutes: 120,
      paperMinutes: { PCHEM: 120, PCOG: 90, PPRAC: 120, PCOL: 90, PCEUT: 120, PQAQC: 120 },
      passing: 75,
      minPaper: 50,
      papers: { PCHEM: 100, PCOG: 100, PPRAC: 100, PCOL: 100, PCEUT: 100, PQAQC: 100 },
      weights: { PCHEM: 20, PCOG: 15, PPRAC: 17.5, PCOL: 15, PCEUT: 17.5, PQAQC: 15 },
    },
  },
  // Items, hours, weights and pass rule: docs/research/psychometrician/overview.md (RA 10029 Sec. 18).
  pmle: {
    id: 'pmle',
    name: 'Psychometricians Licensure Exam',
    short: 'PmLE',
    issuer: 'PRC Board of Psychology',
    subjects: ['DEVP', 'ABNP', 'IOPS', 'PSAS'],
    calculator: 'scientific',
    splitsQuestionTypes: false,
    mock: {
      items: 100,
      minutes: 180,
      paperMinutes: { DEVP: 180, ABNP: 180, IOPS: 180, PSAS: 180 },
      passing: 75,
      minPaper: 60,
      papers: { DEVP: 100, ABNP: 100, IOPS: 100, PSAS: 130 },
      weights: { DEVP: 20, ABNP: 20, IOPS: 20, PSAS: 40 },
    },
  },
  // Items, times, weights and pass rule: docs/research/medtech/overview.md (RA 5527 Sec. 19; PRC Res. No. 1809-2024 allows non-programmable scientific calculators).
  mtle: {
    id: 'mtle',
    name: 'Medical Technologist Licensure Exam',
    short: 'MTLE',
    issuer: 'PRC Board of Medical Technology',
    subjects: ['CCHE', 'MICP', 'CMIC', 'HEMA', 'BBSR', 'HIST'],
    calculator: 'scientific',
    splitsQuestionTypes: false,
    mock: {
      items: 100,
      minutes: 120,
      paperMinutes: { CCHE: 120, MICP: 120, CMIC: 120, HEMA: 120, BBSR: 120, HIST: 120 },
      passing: 75,
      minPaper: 50,
      papers: { CCHE: 100, MICP: 100, CMIC: 100, HEMA: 100, BBSR: 100, HIST: 100 },
      weights: { CCHE: 20, MICP: 20, CMIC: 10, HEMA: 20, BBSR: 20, HIST: 10 },
    },
  },
  // Items, times, weights and pass rule: docs/research/criminology/overview.md (IRR of RA 11131, Sec. 17). No calculators on exam day.
  crim: {
    id: 'crim',
    name: 'Criminologist Licensure Exam',
    short: 'CLE',
    issuer: 'PRC Board of Criminology',
    subjects: ['CLAJ', 'LEAD', 'CDIN', 'FSCI', 'CRIM', 'CORA'],
    calculator: 'none',
    splitsQuestionTypes: false,
    mock: {
      items: 100,
      minutes: 210,
      paperMinutes: { CLAJ: 210, LEAD: 150, CDIN: 210, FSCI: 150, CRIM: 210, CORA: 150 },
      passing: 75,
      minPaper: 60,
      papers: { CLAJ: 100, LEAD: 100, CDIN: 100, FSCI: 100, CRIM: 100, CORA: 100 },
      weights: { CLAJ: 20, LEAD: 15, CDIN: 20, FSCI: 15, CRIM: 20, CORA: 10 },
    },
  },
  // Lists all five subtests; trackForProfile narrows them (and the mock numbers) to the person's level.
  cse: {
    id: 'cse',
    name: 'Civil Service Exam',
    short: 'CSE',
    issuer: 'Civil Service Commission',
    subjects: ['VERB', 'NUMA', 'ANLY', 'CLER', 'GINF'],
    calculator: 'none',
    splitsQuestionTypes: false,
    mock: { items: cseItems('prof'), minutes: CSE_EXAM.levels.prof.minutes, passing: CSE_EXAM.passing, sections: CSE_EXAM.levels.prof.sections },
  },
  // The LTO written exam: 60 items, 80%. Time and split are our estimate (see lib/driversLicense.ts).
  // No Mock Boards: the mixed mock exam is its mock. Lists all five subjects; trackForProfile narrows to the level.
  dl: {
    id: 'dl',
    name: "Driver's License",
    short: 'LTO Exam',
    issuer: 'Land Transportation Office',
    subjects: ['DSGN', 'DRUL', 'DLAW', 'DSAF', 'DPRO'],
    calculator: 'none',
    splitsQuestionTypes: false,
    mock: { items: dlItems('nonpro'), minutes: DL_EXAM.levels.nonpro.minutes, passing: DL_EXAM.passing, sections: DL_EXAM.levels.nonpro.sections },
  },
};

/** Tracks behind a feature flag: shown only to users whose `features` allow them. */
const GATED: Partial<Record<TrackId, keyof Features>> = { nle: 'nursing', nclex: 'nclex', let: 'let', civil: 'civil', ree: 'electrical', rme: 'electrical', mech: 'mechanical', phle: 'pharmacy', cse: 'civilService', pmle: 'psychometrician', mtle: 'medtech', crim: 'criminology', dl: 'driversLicense' };

const SUBJECTS = subjectsData as Subject[];
const LIVE_CODES = new Set(SUBJECTS.map((s) => s.code));

// A subject's questions file; a track stays hidden until every subject has one (subjects.json
// entries can land before the content does).
const QUIZ_FILES = new Set(Object.keys(import.meta.glob('../data/quizzes/*.json')));
export const contentReady = (subjects: readonly string[], live: ReadonlySet<string>, files: ReadonlySet<string>) =>
  subjects.every((s) => live.has(s) && files.has(`../data/quizzes/${s.toLowerCase()}.json`));
const hasContent = (t: Track) => contentReady(t.subjects, LIVE_CODES, QUIZ_FILES);

/** Tracks whose content has shipped and that aren't behind a flag, in display order (signed-out pages). */
export const TRACKS: Track[] = TRACK_IDS.map((id) => ALL_TRACKS[id]).filter((t) => hasContent(t) && !GATED[t.id]);

/** Tracks this user may pick: shipped content, and any flagged track their features allow. */
export function tracksFor(features?: Features | null): Track[] {
  return TRACK_IDS.map((id) => ALL_TRACKS[id]).filter((t) => hasContent(t) && (!GATED[t.id] || Boolean(features?.[GATED[t.id]!])));
}

/** Tracks the signed-in user may pick (see tracksFor). */
export function useTracks(): Track[] {
  const { session } = useSession();
  return tracksFor(session?.features);
}

export const DEFAULT_TRACK: TrackId = 'cpa';

/**
 * The track for an id, falling back to CPA for unknown tracks or ones without content yet.
 * Flags are not checked here: the database only lets allowed users onto a gated track.
 */
export function trackOf(id?: string | null): Track {
  const t = ALL_TRACKS[id as TrackId];
  return t && hasContent(t) ? t : ALL_TRACKS[DEFAULT_TRACK];
}

/** The track a subject belongs to (each subject is in exactly one). */
export function trackOfSubject(code: string): Track {
  return Object.values(ALL_TRACKS).find((t) => (t.subjects as string[]).includes(code)) ?? ALL_TRACKS[DEFAULT_TRACK];
}

/** subjects.json entries for a track, in the track's order. */
export function subjectsOf(track: Track): Subject[] {
  return track.subjects.map((c) => SUBJECTS.find((s) => s.code === c)).filter((s): s is Subject => Boolean(s));
}

/** subjects.json entries for the 13 Secondary LET majors, in display order. */
export function letMajors(): Subject[] {
  return LET_MAJORS.map((c) => SUBJECTS.find((s) => s.code === c)).filter((s): s is Subject => Boolean(s));
}

const LET_CORE: readonly SubjectCode[] = ['LGE', 'LPE'];

/**
 * Returns the track tailored to the user's profile. For LET, narrows `subjects`
 * to `['LGE', 'LPE']` plus the chosen Secondary major (if any). For Civil Service,
 * narrows the subtests and the mock numbers to the level (Professional by default). For Driver's License, the same for Non-Professional (default) or Professional.
 */
export function trackForProfile(track: Track, letMajor?: SubjectCode | null, cseLevel?: CseLevel | null, dlLevel?: DlLevel | null): Track {
  if (track.id === 'dl') {
    const level = dlLevelOf(dlLevel);
    const { minutes, sections } = DL_EXAM.levels[level];
    return { ...track, subjects: dlSubjects(level), mock: { ...track.mock, items: dlItems(level), minutes, sections } };
  }
  if (track.id === 'cse') {
    const level = cseLevelOf(cseLevel);
    const { minutes, sections } = CSE_EXAM.levels[level];
    return { ...track, subjects: cseSubjects(level), mock: { ...track.mock, items: cseItems(level), minutes, sections } };
  }
  if (track.id !== 'let') return track;
  const validMajor = letMajor && (LET_MAJORS as readonly string[]).includes(letMajor) ? letMajor : null;
  return {
    ...track,
    subjects: validMajor ? [...LET_CORE, validMajor] : [...LET_CORE],
  };
}

/** The signed-in user's track (CPA until they pick another). */
export function useTrack(): Track {
  const { profile } = useProfile();
  // Stable between renders: LET, Civil Service and Driver's License build a new object for the major or level, and effects depend on the track.
  return useMemo(
    () => trackForProfile(trackOf(profile?.track), profile?.letMajor, profile?.cseLevel, profile?.dlLevel),
    [profile?.track, profile?.letMajor, profile?.cseLevel, profile?.dlLevel],
  );
}
