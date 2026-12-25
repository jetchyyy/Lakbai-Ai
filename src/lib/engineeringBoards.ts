import type { SubjectCode } from '../types';
import { boardResult, paperDone, secondsLeft, type BoardResult, type PaperProgress } from './mockBoards';
import { ALL_TRACKS } from './tracks';

/**
 * Engineering mock boards: 3 fixed boards per license (Civil, Electrical Engineer, Master
 * Electrician, Mechanical Engineer). A board opens once the board before it is finished; board 1 is free, the rest
 * need Pro. Items, timers, weights and the pass rule live in ALL_TRACKS[id].mock.
 */
export const ENGINEERING_BOARD_IDS = ['civil', 'ree', 'rme', 'mech'] as const;
export type EngineeringBoardId = (typeof ENGINEERING_BOARD_IDS)[number];
export const isEngineeringBoardId = (id: string): id is EngineeringBoardId => (ENGINEERING_BOARD_IDS as readonly string[]).includes(id);

export const ENGINEERING_BOARD_COUNT = 3;
export const ENGINEERING_FREE_BOARDS = 1;

/** Saved progress: board number → paper code → progress. Synced to the account. */
export type EngineeringProgress = Record<string, Partial<Record<string, PaperProgress>>>;

interface Copy {
  /** e.g. "civil engineering": used in "3 full … mock boards". */
  kind: string;
  /** Exam days in order, with the papers sat on each. */
  days: { title: string; papers: SubjectCode[] }[];
  /** How the days run, one sentence. */
  schedule: string;
  paperNames: Partial<Record<SubjectCode, string>>;
}

const COPY: Record<EngineeringBoardId, Copy> = {
  civil: {
    kind: 'civil engineering',
    days: [
      { title: 'Day 1: Structural', papers: ['CSTR'] },
      { title: 'Day 2: CMST and CHGE', papers: ['CMST', 'CHGE'] },
    ],
    schedule: 'Day 1 is Structural (CSTR). Day 2 is CMST, then CHGE.',
    paperNames: {
      CSTR: 'Structural Analysis and Design',
      CMST: 'Math, Surveying, Transportation and Construction',
      CHGE: 'Hydraulics and Geotechnical',
    },
  },
  ree: {
    kind: 'electrical engineering',
    days: [
      { title: 'Day 1: Mathematics and ESAS', papers: ['EMAT', 'ESAS'] },
      { title: 'Day 2: Electrical Engineering', papers: ['EEPS'] },
    ],
    schedule: 'Day 1 is Mathematics (EMAT), then Engineering Sciences (ESAS). Day 2 is Electrical Engineering (EEPS).',
    paperNames: {
      EMAT: 'Mathematics',
      ESAS: 'Engineering Sciences and Allied Subjects',
      EEPS: 'Electrical Engineering Professional Subjects',
    },
  },
  rme: {
    kind: 'master electrician',
    days: [{ title: 'Technical and Electrical Code', papers: ['MTEC', 'MPEC'] }],
    schedule: 'Technical Subjects (MTEC) comes first, then the Philippine Electrical Code (MPEC), on the same day.',
    paperNames: { MTEC: 'Technical Subjects', MPEC: 'Philippine Electrical Code' },
  },
  mech: {
    kind: 'mechanical engineering',
    days: [
      { title: 'Day 1: Power Plant', papers: ['IPPE'] },
      { title: 'Day 2: Mathematics', papers: ['MEMA'] },
      { title: 'Day 3: Machine Design', papers: ['MDSP'] },
    ],
    schedule: 'One paper a day: Industrial and Power Plant Engineering (IPPE), then Mathematics (MEMA), then Machine Design (MDSP).',
    paperNames: {
      IPPE: 'Industrial and Power Plant Engineering',
      MEMA: 'Mathematics, Economics and Basic Engineering Sciences',
      MDSP: 'Machine Design, Materials and Shop Practice',
    },
  },
};

export type EngineeringBoards = ReturnType<typeof engineeringBoards>;

/** Everything the mock board pages need for one engineering license. */
export function engineeringBoards(id: EngineeringBoardId) {
  const { mock } = ALL_TRACKS[id];
  const copy = COPY[id];
  const papers = copy.days.flatMap((d) => d.papers);
  const items = (p: SubjectCode) => mock.papers![p]!;
  const seconds = (p: SubjectCode) => mock.paperMinutes![p]! * 60;
  const weights = Object.fromEntries(papers.map((p) => [p, mock.weights![p]!])) as Record<string, number>;
  const done = (progress: EngineeringProgress, board: number) => papers.every((p) => paperDone(progress[board]?.[p]));
  return {
    id,
    ...copy,
    storageKey: `cpa-${id}-mock-boards`,
    papers,
    items,
    seconds,
    totalItems: papers.reduce((sum, p) => sum + items(p), 0),
    weights,
    /** Weighted average needed to pass, and the floor for each paper. */
    passAverage: mock.passing,
    passMinimum: mock.minPaper!,
    /** Difficulty tier: each of the three boards is its own tier. */
    tier: (board: number): 1 | 2 | 3 => (board <= 1 ? 1 : board === 2 ? 2 : 3),
    done,
    /** Why a board can't be opened yet, or null when it can. */
    lock(progress: EngineeringProgress, board: number, opts: { isPro: boolean; available: readonly number[] }): 'soon' | 'pro' | 'previous' | null {
      if (!opts.available.includes(board)) return 'soon';
      if (board > ENGINEERING_FREE_BOARDS && !opts.isPro) return 'pro';
      if (board > 1 && !done(progress, board - 1)) return 'previous';
      return null;
    },
    /** Next unfinished paper in exam order, or null when all are done. */
    nextPaper: (progress: EngineeringProgress, board: number): SubjectCode | null => papers.find((p) => !paperDone(progress[board]?.[p])) ?? null,
    /** Seconds left on a started paper (0 when its time is up). */
    secondsLeft: (p: Pick<PaperProgress, 'startedAt'>, paper: SubjectCode, now = Date.now()): number => secondsLeft(p, now, seconds(paper)),
    /** Weighted result: pass at the average with no paper under the floor. */
    result: (saved: EngineeringProgress[string] | undefined): BoardResult<string> =>
      boardResult(saved, papers, { passing: mock.passing, minPaper: mock.minPaper!, weights }),
  };
}
