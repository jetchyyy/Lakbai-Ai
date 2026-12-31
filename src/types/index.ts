import type { Figure } from './figure';
/** CPA board subjects, one subject per technician certification, then the five NLE papers, four NCLEX-RN subjects, the LET subjects, three Civil Engineering papers, the Electrical Engineer and Master Electrician papers, the Mechanical Engineer papers, the six Pharmacist Licensure Exam modules, the five Civil Service subtests, and the four Psychometricians exam subjects (see lib/tracks.ts). */
export type SubjectCode =
  | 'FAR' | 'AFAR' | 'AUD' | 'TAX' | 'RFBT' | 'MAS'
  | 'CTT' | 'CTB' | 'CB' | 'CAT'
  | 'NP1' | 'NP2' | 'NP3' | 'NP4' | 'NP5'
  | 'RN1' | 'RN2' | 'RN3' | 'RN4'
  | 'LGE' | 'LPE' | 'LENG' | 'LFIL' | 'LMAT' | 'LSCI' | 'LSOC' | 'LVAL' | 'LPED' | 'LCAR' | 'LAFA' | 'LHE' | 'LIA' | 'LICT' | 'LTVT'
  | 'CSTR' | 'CMST' | 'CHGE'
  | 'EMAT' | 'ESAS' | 'EEPS' | 'MTEC' | 'MPEC'
  | 'IPPE' | 'MEMA' | 'MDSP'
  | 'PCHEM' | 'PCOG' | 'PPRAC' | 'PCOL' | 'PCEUT' | 'PQAQC'
  | 'VERB' | 'NUMA' | 'ANLY' | 'CLER' | 'GINF'
  | 'DEVP' | 'ABNP' | 'IOPS' | 'PSAS'
  | 'DSGN' | 'DRUL' | 'DLAW' | 'DSAF' | 'DPRO'
  | 'CLAJ' | 'LEAD' | 'CDIN' | 'FSCI' | 'CRIM' | 'CORA'
  | 'CCHE' | 'MICP' | 'CMIC' | 'HEMA' | 'BBSR' | 'HIST';
export const SUBJECT_CODES: SubjectCode[] = [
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
  'CCHE', 'MICP', 'CMIC', 'HEMA', 'BBSR', 'HIST',
];

/** Theory = concepts and rules; problem = computations, entries and adjustments. */
export type QuestionCategory = 'theory' | 'problem';

export interface Question {
  id: string;
  question: string;
  options: string[];
  answer: number; // Index 0-3 (A, B, C, D)
  /**
   * Select-all-that-apply (NCLEX-RN): sorted indexes of every correct option (2+), with 5-6 options.
   * `answer` is always `select[0]` so code that only knows single-answer items keeps working.
   */
  select?: number[];
  /** 'fil' for LET items written in Filipino (LFIL, and Filipino topics of LGE). */
  lang?: 'fil';
  explanation: string;
  difficulty: 'easy' | 'medium' | 'hard';
  topic: string;
  reference: string; // E.g., "PFRS 15", "NIRC Sec. 24"
  category: QuestionCategory;
  /** Board-style situation (case) this item belongs to; shared by the situation's 5 items. */
  situation?: string;
  /** Text fields contain $...$ formulas (engineering). Without this flag, "$" is an ordinary character. */
  math?: boolean;
  /** Drawing shown under the question text. */
  figure?: Figure;
  /** Filipino version (driver's license items); options in the same order. */
  fil?: { question: string; options: string[]; explanation: string };
  /** Bloom's level from the PRC Table of Specifications (NLE situation items). */
  bloom?: 'remembering' | 'understanding' | 'applying' | 'analyzing' | 'evaluating' | 'creating';
}

/**
 * A board-exam "situation": one case followed by its items (NLE papers: 5 items each,
 * 20 situations per 100-item paper; NCLEX-RN case studies: 6 items each). Lives in src/data/situations/<subject>.json.
 */
export interface Situation {
  id: string; // e.g. "np1-s01"
  topic: string;
  text: string;
  questions: Question[]; // ids like "np1-s01-1"
}

export interface Subject {
  id: string;
  name: string;
  code: string; // E.g., "FAR", "AFAR", "AUD", "TAX", "RFBT", "MAS"
  difficulty: 'Medium' | 'Hard';
  studyTime: string; // E.g., "120 Hours"
  coverage: string[];
  description: string;
  iconName: string;
}

/** The part of a question kept in quiz history (see lib/history.ts). */
export type SessionQuestion = Pick<Question, 'id' | 'topic' | 'answer' | 'select'>;

export interface QuizSession {
  id: string;
  subjectId: string;
  /** Optional display label (e.g., for custom quizzes). */
  label?: string;
  isMock: boolean;
  questions: SessionQuestion[];
  userAnswers: Record<number, number>; // questionIndex -> selectedOptionIndex
  score: number;
  timeSpent: number; // in seconds
  totalTime: number; // in seconds (for mock/timed)
  timestamp: number;
  isCompleted: boolean;
}

export interface Bookmark {
  questionId: string;
  subjectCode: string;
  timestamp: number;
}

export interface Mistake {
  questionId: string;
  subjectCode: string;
  userAnswer: number;
  timestamp: number;
}

export interface Flashcard {
  /** Text fields contain $...$ formulas (see Question.math). */
  math?: boolean;
  id: string;
  subjectCode: string;
  question: string;
  answer: string;
  topic: string;
  /** Sign or road drawing on the question side (driver's license). */
  figure?: Figure;
  /** Filipino version (driver's license). */
  fil?: { question: string; answer: string };
}

export interface Formula {
  id: string;
  subjectCode: string;
  name: string;
  equation: string;
  variables: string[];
  explanation: string;
  example: string;
}

export interface StudySettings {
  theme: 'light' | 'dark';
  dailyGoalMinutes: number;
  defaultTimer: number; // in minutes (0 means untimed)
  questionDifficulty: 'all' | 'easy' | 'medium' | 'hard';
}

export interface DailyActivity {
  date: string; // YYYY-MM-DD
  minutes: number;
  questionsSolved: number;
}
export interface UserStats {
  streak: number;
  lastActiveDate: string | null; // YYYY-MM-DD
  totalStudyTime: number; // in minutes
  totalQuestionsAttempted: number;
  totalCorrectQuestions: number;
}
export interface MockExamResult {
  id: string;
  subjectCode: string; // or "ALL" for full board
  score: number;
  totalQuestions: number;
  passingPercentage: number;
  timeSpent: number;
  timestamp: number;
}

export interface GlossaryEntry {
  /** Text fields contain $...$ formulas (see Question.math). */
  math?: boolean;
  id: string; // gl-far-001
  subjectCode: SubjectCode;
  answer: string; // one word, A-Z, 3-10 letters
  clue: string;
  meaning: string;
  reference: string;
  /** Official syllabus topic (one of the subject's coverage strings). */
  topic?: string;
}

export interface LightningItem {
  /** Text fields contain $...$ formulas (see Question.math). */
  math?: boolean;
  id: string; // lt-tax-001
  subjectCode: SubjectCode;
  statement: string;
  isTrue: boolean;
  correction: string;
  reference: string;
  /** Official syllabus topic (one of the subject's coverage strings). */
  topic?: string;
  /** Filipino version (driver's license). */
  fil?: { statement: string; correction: string };
}
