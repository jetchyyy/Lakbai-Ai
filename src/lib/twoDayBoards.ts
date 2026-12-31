import type { SubjectCode } from '../types';
import { boardResult, paperDone, secondsLeft, type BoardResult, type PaperProgress } from './mockBoards';
import { ALL_TRACKS } from './tracks';

/**
 * Mock boards sat over several days (PhLE and PmLE two, CLE three): 3 fixed boards. Board 1 is free, Boards 2-3 need Pro;
 * each board opens once the board before it is finished.
 * Items, timers, weights and the pass rule live in ALL_TRACKS[id].mock.
 */
export const TWO_DAY_BOARD_COUNT = 3;
export const TWO_DAY_FREE_BOARDS = 1;

export type TwoDayBoardId = 'phle' | 'pmle' | 'crim' | 'mtle';

interface TwoDayConfig {
  storageKey: string;
  /** Full exam name. */
  exam: string;
  /** What the exam calls a paper. */
  unit: 'module' | 'subject';
  /** Later boards are harder; false when every board has the official difficulty mix. */
  tiered: boolean;
  days: { title: string; papers: SubjectCode[] }[];
  paperNames: Partial<Record<SubjectCode, string>>;
  /** Extra line under a result that isn't a pass. */
  resultNote?: (result: BoardResult<string>) => string | null;
}

/** RA 10029 Sec. 18: a high enough average with a low subject means retaking only that subject. */
function pmleRetakeNote({ average, below }: BoardResult<string>): string | null {
  const { passing, minPaper } = ALL_TRACKS.pmle.mock;
  if (average === null || average < passing || below.length === 0) return null;
  return `Under RA 10029 (Sec. 18), you don't repeat the whole exam in this case. You retake only ${below.join(' and ')} within two years, and need at least ${passing}% in ${below.length > 1 ? 'each of them' : 'it'}, not just ${minPaper}%.`;
}

/** IRR of RA 11131 Sec. 17: a high enough average with one or two low subjects is deferred, not failed. */
function crimDeferredNote({ average, below }: BoardResult<string>): string | null {
  const { passing, minPaper } = ALL_TRACKS.crim.mock;
  if (average === null || average < passing || below.length === 0) return null;
  if (below.length >= 3) return `Your average is enough, but failing three or more subjects counts as failing the whole exam (rules of RA 11131, Sec. 17).`;
  return `On the real exam this result is deferred (rules of RA 11131, Sec. 17). You retake only ${below.join(' and ')}, once, within two years, and need at least 80% in ${below.length > 1 ? 'each of them' : 'it'}, not just ${minPaper}%.`;
}

/** RA 5527 Sec. 19 60%-by-weight caution and Sec. 21 70% MLT eligibility note. */
function mtleResultNote({ average, passed, percents }: BoardResult<string>): string | null {
  if (average === null || passed === null) return null;
  if (!passed) {
    return average >= 70
      ? 'With a general rating of 70% or higher on a failed exam, RA 5527 Sec. 21 allows registration without examination as a Medical Laboratory Technician.'
      : null;
  }
  const { passing, weights = {} } = ALL_TRACKS.mtle.mock;
  const below75Weight = Object.entries(weights).reduce(
    (sum, [code, w]) => ((percents[code] ?? 100) < passing ? sum + w : sum),
    0,
  );
  if (below75Weight >= 60) {
    return 'Caution: 60% or more of the exam weight is below 75%. RA 5527 Sec. 19 bars candidates who failed in 60% or more of the subjects by relative weight, without defining "failed" there — check PRC\'s official rating.';
  }
  return null;
}

export const TWO_DAY_BOARDS: Record<TwoDayBoardId, TwoDayConfig> = {
  phle: {
    storageKey: 'cpa-phle-mock-boards',
    exam: 'Pharmacist Licensure Exam',
    unit: 'module',
    tiered: true,
    days: [
      { title: 'Day 1: PCHEM, PCOG and PPRAC', papers: ['PCHEM', 'PCOG', 'PPRAC'] },
      { title: 'Day 2: PCOL, PCEUT and PQAQC', papers: ['PCOL', 'PCEUT', 'PQAQC'] },
    ],
    paperNames: {
      PCHEM: 'Pharmaceutical Chemistry',
      PCOG: 'Pharmacognosy & Biochemistry',
      PPRAC: 'Practice of Pharmacy',
      PCOL: 'Pharmacology & Pharmacokinetics',
      PCEUT: 'Pharmaceutics',
      PQAQC: 'Quality Assurance / Quality Control',
    },
  },
  pmle: {
    storageKey: 'cpa-pmle-mock-boards',
    exam: 'Psychometricians Licensure Exam',
    unit: 'subject',
    tiered: false,
    days: [
      { title: 'Day 1: DEVP and ABNP', papers: ['DEVP', 'ABNP'] },
      { title: 'Day 2: IOPS and PSAS', papers: ['IOPS', 'PSAS'] },
    ],
    paperNames: {
      DEVP: 'Developmental Psychology',
      ABNP: 'Abnormal Psychology',
      IOPS: 'Industrial-Organizational Psychology',
      PSAS: 'Psychological Assessment',
    },
    resultNote: pmleRetakeNote,
  },
  crim: {
    storageKey: 'cpa-crim-mock-boards',
    exam: 'Criminologist Licensure Exam',
    unit: 'subject',
    tiered: false,
    days: [
      { title: 'Day 1: CLAJ and LEAD', papers: ['CLAJ', 'LEAD'] },
      { title: 'Day 2: CDIN and FSCI', papers: ['CDIN', 'FSCI'] },
      { title: 'Day 3: CRIM and CORA', papers: ['CRIM', 'CORA'] },
    ],
    paperNames: {
      CLAJ: 'Criminal Law and Jurisprudence',
      LEAD: 'Law Enforcement Administration',
      CDIN: 'Crime Detection and Investigation',
      FSCI: 'Forensic Science',
      CRIM: 'Criminology',
      CORA: 'Correctional Administration',
    },
    resultNote: crimDeferredNote,
  },
  mtle: {
    storageKey: 'cpa-mtle-mock-boards',
    exam: 'Medical Technologist Licensure Exam',
    unit: 'subject',
    tiered: false,
    days: [
      { title: 'Day 1: CCHE, MICP and CMIC', papers: ['CCHE', 'MICP', 'CMIC'] },
      { title: 'Day 2: HEMA, BBSR and HIST', papers: ['HEMA', 'BBSR', 'HIST'] },
    ],
    paperNames: {
      CCHE: 'Clinical Chemistry',
      MICP: 'Microbiology and Parasitology',
      CMIC: 'Clinical Microscopy',
      HEMA: 'Hematology',
      BBSR: 'Blood Banking and Serology',
      HIST: 'Histopathologic Techniques, MT Laws and Ethics',
    },
    resultNote: mtleResultNote,
  },
};

export const isTwoDayBoardId = (id: string): id is TwoDayBoardId => id === 'phle' || id === 'pmle' || id === 'crim' || id === 'mtle';

export const twoDayPapers = (id: TwoDayBoardId): SubjectCode[] => TWO_DAY_BOARDS[id].days.flatMap((d) => d.papers);

/** Saved progress: board number -> paper code -> progress. Synced to the account. */
export type TwoDayProgress = Record<string, Partial<Record<string, PaperProgress>>>;

/** Everything the mock board pages need for one two-day track. */
export function twoDayBoards(id: TwoDayBoardId) {
  const { mock } = ALL_TRACKS[id];
  const papers = twoDayPapers(id);
  const items = (p: SubjectCode) => mock.papers![p]!;
  const seconds = (p: SubjectCode) => (mock.paperMinutes?.[p] ?? mock.minutes) * 60;
  const weights = Object.fromEntries(papers.map((p) => [p, mock.weights![p]!])) as Record<string, number>;
  const done = (progress: TwoDayProgress, board: number) => papers.every((p) => paperDone(progress[board]?.[p]));
  return {
    ...TWO_DAY_BOARDS[id],
    id,
    papers,
    items,
    seconds,
    totalItems: papers.reduce((sum, p) => sum + items(p), 0),
    weights,
    /** Weighted average needed to pass, and the floor for each paper. */
    passAverage: mock.passing,
    passMinimum: mock.minPaper!,
    /** Difficulty tier (tiered tracks only): each of the three boards is its own tier. */
    tier: (board: number): 1 | 2 | 3 => (board <= 1 ? 1 : board === 2 ? 2 : 3),
    done,
    /** Why a board can't be opened yet, or null when it can. */
    lock(progress: TwoDayProgress, board: number, opts: { isPro: boolean; available: readonly number[] }): 'soon' | 'pro' | 'previous' | null {
      if (!opts.available.includes(board)) return 'soon';
      if (board > TWO_DAY_FREE_BOARDS && !opts.isPro) return 'pro';
      if (board > 1 && !done(progress, board - 1)) return 'previous';
      return null;
    },
    /** Next unfinished paper in exam order, or null when all are done. */
    nextPaper: (progress: TwoDayProgress, board: number): SubjectCode | null => papers.find((p) => !paperDone(progress[board]?.[p])) ?? null,
    /** Seconds left on a started paper (0 when its time is up). */
    secondsLeft: (p: Pick<PaperProgress, 'startedAt'>, paper: SubjectCode, now = Date.now()): number => secondsLeft(p, now, seconds(paper)),
    /** Weighted result: the track's average with no paper under its floor. */
    result: (saved: TwoDayProgress[string] | undefined): BoardResult<string> =>
      boardResult(saved, papers, { passing: mock.passing, minPaper: mock.minPaper!, weights }),
  };
}
