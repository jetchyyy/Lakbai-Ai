import type { BoardPaper } from '../lib/mockBoards';
import type { LetCorePaper } from '../lib/letBoards';
import { isEngineeringBoardId } from '../lib/engineeringBoards';
import { trackOfSubject } from '../lib/tracks';
import type { Question, SubjectCode } from '../types';
import { boardItems } from './boardItems';
import { loadPaper } from './mockBoards';
import { loadCseSubtest } from './mockBoards/cse';
import { loadEngineeringPaper } from './mockBoards/engineering';
import { loadLetPaper } from './mockBoards/let';
import { loadTwoDayPaper } from './mockBoards/twoDay';
import { isTwoDayBoardId } from '../lib/twoDayBoards';

const BOARD_ID = /^([a-z0-9]+)-b(\d+)-/;

function loadPaperOf(paper: SubjectCode, board: number): Promise<Question[]> {
  const track = trackOfSubject(paper).id;
  if (isEngineeringBoardId(track)) return loadEngineeringPaper(track, board, paper);
  if (isTwoDayBoardId(track)) return loadTwoDayPaper(track, board, paper);
  // Civil Service ids carry the subtest (verb-b01-001), whichever level sat it.
  if (track === 'cse') return loadCseSubtest(board, paper);
  if (track === 'let') return loadLetPaper(board, paper as LetCorePaper);
  return loadPaper(board, paper as BoardPaper).then((sits) => sits.flatMap((s) => s.questions.map((q) => ({ ...q, situation: s.text }))));
}

/** Loads the mock board papers these ids come from. Practice-bank ids are ignored; a paper that fails is skipped. */
export async function loadBoardQuestions(ids: readonly string[]): Promise<void> {
  const papers = new Map<string, [SubjectCode, number]>();
  for (const id of ids) {
    const m = BOARD_ID.exec(id);
    if (m && !boardItems.has(id)) papers.set(`${m[1]}-${m[2]}`, [m[1].toUpperCase() as SubjectCode, Number(m[2])]);
  }
  await Promise.all(
    [...papers.values()].map(async ([paper, board]) => {
      try {
        for (const q of await loadPaperOf(paper, board)) boardItems.set(q.id, q);
      } catch {
        // offline or a retired board: those items just don't show
      }
    }),
  );
}
