import { SITE_CERTS, SITE_STATS } from './siteStats';
import type { WaitlistLicense } from '../shared/waitlist';
import type { Features } from '../shared/sync-keys';

/**
 * Every license Lakbai AI reviews for, in display order. The general landing page lists
 * these; each one has its own page at `path`. To add a license: add an entry here,
 * then its page and route. A `waitlist` license shows a sign-up form instead of "Start free".
 */
export type LicenseStatus = 'live' | 'waitlist';

/** Fields the header menu groups licenses by, in display order. */
export const LICENSE_GROUPS = [
  { id: 'healthcare', label: 'Healthcare' },
  { id: 'engineering', label: 'Engineering' },
  { id: 'accounting', label: 'Accounting' },
  { id: 'teaching', label: 'Teaching' },
  { id: 'government', label: 'Government' },
  { id: 'public-safety', label: 'Public Safety' },
  { id: 'driving', label: 'Driving' },
] as const;
export type LicenseGroupId = (typeof LICENSE_GROUPS)[number]['id'];

export interface License {
  id: string;
  group: LicenseGroupId;
  /** Public page, e.g. /cpa. */
  path: string;
  /** What students call it on our side, e.g. CEEPA for the CPA track. */
  brand: string;
  /** Full exam name. */
  exam: string;
  /** Short exam name, e.g. CPALE. */
  short: string;
  /** Who it's for, one line. */
  audience: string;
  status: LicenseStatus;
  /** One line for cards. */
  blurb: string;
  /** Up to three short facts for cards (only facts that are true today). */
  facts: string[];
  /** Waitlist key, for `waitlist` licenses. */
  waitlist?: WaitlistLicense;
  /** Card copy once a waitlist license's admin flag is on (falls back to blurb/facts). */
  openBlurb?: string;
  openFacts?: string[];
  /** Feature flag that opens this license to everyone (GET /api/features). */
  flag?: keyof Features;
  /** Leave off the landing pages entirely until the flag is on (no waitlist for it). */
  hiddenUntilOpen?: boolean;
}

const fmt = (n: number) => `${(Math.floor(n / 100) * 100).toLocaleString('en-PH')}+`;

export const LICENSES: License[] = [
  {
    id: 'cpa',
    group: 'accounting',
    path: '/cpa',
    brand: 'CEEPA',
    exam: 'CPA Licensure Exam',
    short: 'CPALE',
    audience: 'Accountancy graduates and BSA students',
    status: 'live',
    blurb: 'Board-style questions, flashcards, mock boards and study games for all six CPALE subjects.',
    facts: [
      `${fmt(SITE_STATS.questions)} board-style questions`,
      `${SITE_STATS.subjects} subjects: FAR, AFAR, AUD, TAX, RFBT, MAS`,
      ...(SITE_CERTS.length ? [`Plus ${SITE_CERTS.length} technician certifications`] : []),
    ],
  },
  {
    id: 'nursing',
    group: 'healthcare',
    path: '/nursing',
    brand: 'Nursing',
    exam: 'Nursing Licensure Exam',
    short: 'NLE',
    audience: 'Nursing graduates and BSN students',
    status: 'waitlist',
    blurb: 'An NLE reviewer is on the way. Join the waitlist and be first in when it opens.',
    facts: ['Nursing Practice I to V', 'Board-style practice and study games', 'Coming soon'],
    waitlist: 'nursing',
    flag: 'nursing',
    openBlurb: 'Board-style situations, flashcards, mock boards and study games for all five NLE papers.',
    openFacts: ['Nursing Practice I to V', 'Mock boards built on the PRC table of specifications', 'Study games for nurses'],
  },
  {
    id: 'let',
    group: 'teaching',
    path: '/let',
    brand: 'LET',
    exam: 'Licensure Examination for Teachers',
    short: 'LET',
    audience: 'Education graduates and BEEd/BSEd students',
    status: 'waitlist',
    blurb: 'A LET reviewer for Elementary and Secondary takers is on the way. Join the waitlist and be first in when it opens.',
    facts: [
      'General Education & Professional Education',
      'All 13 Secondary majors, with Filipino items in Filipino',
      'Built on the PRC Enhanced TOS (2025)',
    ],
    waitlist: 'let',
    flag: 'let',
    openBlurb: 'Board-style practice, flashcards, mock boards, study plans and Ody for Elementary and Secondary LET takers.',
    openFacts: [
      'GenEd, ProfEd & all 13 Secondary majors',
      'Built on the PRC Enhanced TOS (2025)',
      'Mock boards scored by the LET passing rule',
    ],
  },
  {
    id: 'civil',
    group: 'engineering',
    path: '/civil',
    brand: 'Civil',
    exam: 'Civil Engineers Licensure Exam',
    short: 'CELE',
    audience: 'Civil engineering graduates and BSCE students',
    status: 'waitlist',
    blurb: 'A Civil Engineering reviewer is on the way. Join the waitlist and be first in when it opens.',
    facts: ['Structural, Math and Surveying, Hydraulics and Geotechnical', 'Formulas, drawings and worked solutions', 'Coming soon'],
    waitlist: 'civil',
    flag: 'civil',
    openBlurb: 'Practice with formulas, drawings and worked solutions for all three Civil Engineering papers.',
    openFacts: ['All three papers: CSTR, CMST and CHGE', 'Formulas, drawings and worked solutions', 'Weighted 35/35/30 mock board scoring'],
  },
  {
    id: 'electrical',
    group: 'engineering',
    path: '/electrical',
    brand: 'Electrical',
    exam: 'Electrical Engineer and Master Electrician Exams',
    short: 'REE & RME',
    audience: 'Electrical engineering graduates and working electricians',
    status: 'waitlist',
    blurb: 'Reviewers for both electrical licenses are on the way. Join the waitlist for the one you need.',
    facts: ['Registered Electrical Engineer', 'Registered Master Electrician', 'Coming soon'],
    waitlist: 'ree',
    flag: 'electrical',
    openBlurb: 'Practice with circuits, diagrams and worked solutions for either electrical license.',
    openFacts: ['Electrical Engineer: EMAT, ESAS and EEPS', 'Master Electrician: MTEC and MPEC', 'Mock boards that follow the official topic counts'],
  },
  {
    id: 'mechanical',
    group: 'engineering',
    path: '/mechanical',
    brand: 'Mechanical',
    exam: 'Mechanical Engineers Licensure Exam',
    short: 'MELE',
    audience: 'Mechanical engineering graduates and BSME students',
    status: 'waitlist',
    blurb: 'A Mechanical Engineer reviewer is on the way. Join the waitlist and be first in when it opens.',
    facts: ['Power plant, mathematics and machine design', 'Cycles, machine drawings and worked solutions', 'Coming soon'],
    waitlist: 'mech',
    flag: 'mechanical',
    openBlurb: 'Practice with cycles, machine drawings and worked solutions for all three Mechanical Engineer papers.',
    openFacts: ['All three papers: IPPE, MEMA and MDSP', 'Cycles, machine drawings and worked solutions', 'Weighted 35/35/30 mock board scoring'],
  },
  {
    id: 'nclex',
    group: 'healthcare',
    path: '/nclex',
    brand: 'NCLEX-RN',
    exam: 'NCLEX-RN Examination',
    short: 'NCLEX-RN',
    audience: 'Filipino nurses heading for US or Canada RN licensure',
    status: 'waitlist',
    flag: 'nclex',
    hiddenUntilOpen: true,
    blurb: 'An NCLEX-RN reviewer built on the NCSBN Client Needs categories.',
    facts: ['All four Client Needs categories', 'Select-all-that-apply and Next Gen case studies'],
    openBlurb: 'Select-all-that-apply items, Next Gen case studies, flashcards and an 85-item practice exam for the NCLEX-RN.',
    openFacts: ['All four NCSBN Client Needs categories', '400 practice items, 100 of them select-all-that-apply', '40 Next Gen case studies'],
  },
  {
    id: 'pharmacy',
    group: 'healthcare',
    path: '/pharmacy',
    brand: 'Pharmacy',
    exam: 'Pharmacist Licensure Exam',
    short: 'PhLE',
    audience: 'Pharmacy graduates and BS Pharmacy students',
    status: 'waitlist',
    blurb: 'A Pharmacist Licensure Exam reviewer is on the way. Join the waitlist and be first in when it opens.',
    facts: ['All six PhLE modules', 'Calculations, prescriptions and curves', 'Coming soon'],
    waitlist: 'phle',
    flag: 'pharmacy',
    openBlurb: 'Board-style practice, prescriptions, curves and 2-day mock boards for all six PhLE modules.',
    openFacts: ['All six modules: PCHEM, PCOG, PPRAC, PCOL, PCEUT, PQAQC', 'Prescriptions, PK/titration plots and worked solutions', 'Weighted 6-module mock boards (75% GWA, 50% floor)'],
  },
  {
    id: 'psychometrician',
    group: 'healthcare',
    path: '/psychometrician',
    brand: 'Psychometrician',
    exam: 'Psychometricians Licensure Exam',
    short: 'PmLE',
    audience: 'Psychology graduates and BS Psychology students',
    status: 'waitlist',
    blurb: 'A Psychometricians Licensure Exam reviewer is on the way. Join the waitlist and be first in when it opens.',
    facts: ['All four PmLE subjects', 'Built on the Board of Psychology table of specifications', 'Coming soon'],
    waitlist: 'pmle',
    flag: 'psychometrician',
    openBlurb: 'Board-style practice, flashcards, study games and 2-day mock boards for all four PmLE subjects.',
    openFacts: ['All four subjects: DEVP, ABNP, IOPS, PSAS', 'Built on the Board of Psychology table of specifications', 'Weighted mock boards (75% average, 60% floor)'],
  },
  {
    id: 'civil-service',
    group: 'government',
    path: '/civil-service',
    brand: 'Civil Service',
    exam: 'Civil Service Exam',
    short: 'CSE',
    audience: 'Professional and Subprofessional eligibility takers',
    status: 'waitlist',
    blurb: 'A Civil Service Exam reviewer for Professional and Subprofessional levels is on the way. Join the waitlist and be first in when it opens.',
    facts: ['Professional & Subprofessional levels', 'Verbal (English & Filipino), Numerical, Analytical, Clerical & GenInfo', 'Coming soon'],
    waitlist: 'cse',
    flag: 'civilService',
    openBlurb: 'Practice, hand-method numerical solutions, data interpretation and timed mock exams for Professional and Subprofessional levels.',
    openFacts: ['Professional & Subprofessional levels', 'Verbal (English & Filipino), Numerical, Analytical, Clerical & GenInfo', 'No-calculator hand methods & 80% readiness target'],
  },
  {
    id: 'criminology',
    group: 'public-safety',
    path: '/criminology',
    brand: 'Criminology',
    exam: 'Criminologist Licensure Exam',
    short: 'CLE',
    audience: 'Criminology graduates and BS Criminology students',
    status: 'waitlist',
    blurb: 'A Criminologist Licensure Exam reviewer is on the way. Join the waitlist and be first in when it opens.',
    facts: ['All six CLE subjects', 'Try the free "Will I pass?" calculator', 'Coming soon'],
    waitlist: 'crim',
    flag: 'criminology',
    openBlurb: 'Board-style practice, flashcards, study games and 3-day mock boards for all six CLE subjects.',
    openFacts: ['All six CLE subjects', 'Built on the Board of Criminology table of specifications', 'Mock boards scored by the RA 11131 rule'],
  },
  {
    id: 'medtech',
    group: 'healthcare',
    path: '/medtech',
    brand: 'MedTech',
    exam: 'Medical Technologist Licensure Exam',
    short: 'MTLE',
    audience: 'Medical Technology / MLS graduates and students',
    status: 'waitlist',
    blurb: 'A Medical Technologist Licensure Exam reviewer is on the way. Join the waitlist and be first in when it opens.',
    facts: ['All six MTLE subjects', 'Try the free "Will I pass?" calculator', 'Coming soon'],
    waitlist: 'mtle',
    flag: 'medtech',
    openBlurb: 'Board-style practice, flashcards, study games and 2-day mock boards for all six MTLE subjects.',
    openFacts: ['All six MTLE subjects', 'Built on the Board of Medical Technology Enhanced TOS', 'Mock boards scored by the RA 5527 rule'],
  },
  {
    id: 'drivers-license',
    group: 'driving',
    path: '/drivers-license',
    brand: "Driver's License",
    exam: "Driver's License Written Exam (LTO)",
    short: 'LTO exam',
    audience: 'Student drivers and first-time license applicants, Non-Professional and Professional',
    status: 'waitlist',
    blurb: "Free practice for the LTO written exam, in English and Filipino, with road signs. The full 60-item mock exam is coming.",
    facts: ['Try 20 free questions and a sign quiz, no account', 'Non-Professional and Professional levels', 'English and Filipino'],
    waitlist: 'dl',
    flag: 'driversLicense',
    openBlurb: 'Road signs, road rules and laws, with a 60-item mock exam, in English and Filipino.',
    openFacts: ['60-item mock exam, 80% to pass', 'Non-Professional and Professional levels', 'English and Filipino, with road sign drawings'],
  },
];

export const licenseById = (id: string) => LICENSES.find((l) => l.id === id);

/** Live for everyone: shipped, or a waitlist license whose admin flag is now on. */
export const isLicenseOpen = (l: License, features: Features): boolean =>
  l.status === 'live' || (l.flag !== undefined && Boolean(features[l.flag]));

/** Licenses to list on the landing pages, as of today's flags. */
export const visibleLicenses = (features: Features): License[] =>
  LICENSES.filter((l) => !l.hiddenUntilOpen || isLicenseOpen(l, features));

/** One group's licenses, open ones first. */
export const licensesByGroup = (group: LicenseGroupId, features: Features): License[] =>
  visibleLicenses(features)
    .filter((l) => l.group === group)
    .sort((a, b) => Number(isLicenseOpen(b, features)) - Number(isLicenseOpen(a, features)));

/** Card blurb and facts for a license, as of today's flags. */
export const licenseCopy = (l: License, open: boolean) => ({
  blurb: (open && l.openBlurb) || l.blurb,
  facts: (open && l.openFacts) || l.facts,
});

/** The five NLE papers (PRC exam program; 100 items each). */
export const NLE_PAPERS = [
  { code: 'NP I', name: 'Community Health Nursing' },
  { code: 'NP II', name: 'Care of Healthy and At-Risk Mother and Child' },
  { code: 'NP III', name: 'Care of Clients with Physiologic and Psychosocial Alterations (Part A)' },
  { code: 'NP IV', name: 'Care of Clients with Physiologic and Psychosocial Alterations (Part B)' },
  { code: 'NP V', name: 'Care of Clients with Physiologic and Psychosocial Alterations (Part C)' },
] as const;
