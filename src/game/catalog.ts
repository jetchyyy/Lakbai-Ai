import {
  Activity,
  CalendarCheck,
  Dices,
  Egg,
  FileText,
  FlaskConical,
  Layers,
  NotebookPen,
  PenLine,
  Puzzle,
  ScanSearch,
  SpellCheck,
  Stethoscope,
  Swords,
  Timer,
  Users,
  Zap,
  type LucideIcon,
} from 'lucide-react';
import type { TrackId } from '../shared/sync-keys';

export const ACCOUNTING_TRACKS: TrackId[] = ['cpa', 'ctt', 'ctb', 'cb', 'cat'];
const NURSING_GAME_TRACKS: TrackId[] = ['nle', 'nclex'];

export function isAccountingTrack(trackId: TrackId): boolean {
  return ACCOUNTING_TRACKS.includes(trackId);
}

export interface GameEntry {
  id: string;
  name: string;
  blurb: string;
  path: string;
  icon: LucideIcon;
  tracks: 'all' | TrackId[];
  comingSoon?: boolean;
}

export const GAME_CATALOG: GameEntry[] = [
  { id: 'daily', path: 'daily', name: 'Daily Challenge', blurb: 'Same 5 questions for everyone today', icon: CalendarCheck, tracks: 'all' },
  { id: 'boss', path: 'boss', name: 'Boss Battle', blurb: 'Answer right to defeat the subject boss', icon: Swords, tracks: 'all' },
  { id: 'run', path: 'run', name: 'Quick Run', blurb: '5-10 questions, build combos', icon: Zap, tracks: 'all' },
  { id: 'swipe', path: 'swipe', name: 'Swipe Cards', blurb: 'Got it or not yet', icon: Layers, tracks: 'all' },
  { id: 'match', path: 'match', name: 'Match', blurb: 'Pair terms with meanings', icon: Puzzle, tracks: 'all' },
  { id: 'lightning', path: 'lightning', name: 'Lightning', blurb: '60 seconds of true or false', icon: Timer, tracks: 'all' },
  { id: 'crossword', path: 'crossword', name: 'Crossword', blurb: 'Terms, concepts and clues', icon: PenLine, tracks: 'all' },
  { id: 'snakes-ladders', path: 'snakes-ladders', name: 'Snakes & Ladders', blurb: 'vs Ody or friends', icon: Dices, tracks: 'all' },
  { id: 'pet', path: 'pet', name: 'Study Buddy', blurb: 'Raise a pet by answering questions', icon: Egg, tracks: 'all' },
  { id: 'journal', path: 'journal', name: 'Journal Entries', blurb: 'Build the debit and credit entry', icon: NotebookPen, tracks: ACCOUNTING_TRACKS },
  { id: 'term-guess', path: 'term-guess', name: 'Term Guess', blurb: 'Guess the term letter by letter', icon: SpellCheck, tracks: 'all' },
  { id: 'spot-the-error', path: 'spot-the-error', name: 'Spot the Error', blurb: 'Find the wrong line in a statement', icon: ScanSearch, tracks: ACCOUNTING_TRACKS },
  { id: 'bir-forms', path: 'bir-forms', name: 'Fill the BIR Form', blurb: 'Fill out a real-style return, then check it', icon: FileText, tracks: ACCOUNTING_TRACKS },
  // Reserved Nursing (NLE) games
  { id: 'dosage-drill', path: 'dosage-drill', name: 'Dosage Drill', blurb: 'Drug calculations, mL and IV drip rates', icon: Activity, tracks: NURSING_GAME_TRACKS, comingSoon: false },
  { id: 'lab-values', path: 'lab-values', name: 'Lab Values', blurb: 'Match lab tests to adult normal ranges', icon: FlaskConical, tracks: NURSING_GAME_TRACKS, comingSoon: false },
  { id: 'priority-call', path: 'priority-call', name: 'Priority Call', blurb: 'Decide who to see first using ABC and ADPIE', icon: Stethoscope, tracks: NURSING_GAME_TRACKS, comingSoon: false },
  { id: 'delegation-desk', path: 'delegation-desk', name: 'Delegation Desk', blurb: 'Assign tasks to RN, LPN/LVN, or UAP', icon: Users, tracks: ['nclex'], comingSoon: false },
];

/** Games available for the given license track (including coming-soon games for that track). */
export function gamesFor(trackId: TrackId): GameEntry[] {
  return GAME_CATALOG.filter((g) => g.tracks === 'all' || g.tracks.includes(trackId));
}
