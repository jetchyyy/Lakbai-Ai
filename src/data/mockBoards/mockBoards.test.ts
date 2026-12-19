import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { BOARD_PAPERS, boardItemId, type BoardData } from '../../lib/mockBoards';

const dir = __dirname;
const boards = readdirSync(dir).filter((f) => /^board-\d+\.json$/.test(f));
const bankIds = new Set<string>();
for (const paper of BOARD_PAPERS) {
  const low = paper.toLowerCase();
  for (const kind of ['quizzes', 'situations']) {
    const data = JSON.parse(readFileSync(join(dir, '..', kind, `${low}.json`), 'utf8'));
    for (const x of data) for (const q of x.questions ?? [x]) bankIds.add(q.id);
  }
}

describe.each(boards)('%s', (file) => {
  const board: BoardData = JSON.parse(readFileSync(join(dir, file), 'utf8'));
  const n = Number(file.match(/\d+/)![0]);

  it('has five papers of 20 situations x 5 items', () => {
    expect(board.board).toBe(n);
    expect(Object.keys(board.papers).sort()).toEqual([...BOARD_PAPERS]);
    for (const paper of BOARD_PAPERS) {
      expect(board.papers[paper]).toHaveLength(20);
      for (const s of board.papers[paper]) expect(s.questions).toHaveLength(5);
    }
  });

  it('uses board ids that never clash with the practice bank', () => {
    const ids = BOARD_PAPERS.flatMap((p) => board.papers[p].flatMap((s) => s.questions.map((q) => q.id)));
    expect(new Set(ids).size).toBe(500);
    for (const paper of BOARD_PAPERS) {
      for (const s of board.papers[paper]) {
        expect(s.id.startsWith(`${paper.toLowerCase()}-b${String(n).padStart(2, '0')}-`)).toBe(true);
        s.questions.forEach((q, k) => expect(q.id).toBe(`${s.id}-${k + 1}`));
      }
    }
    expect(ids.filter((id) => bankIds.has(id))).toEqual([]);
    expect(boardItemId(n, 'np1-s01-1')).toBe(board.papers.NP1[0].questions[0].id);
  });

  it('has four distinct options and a valid key on every item', () => {
    for (const paper of BOARD_PAPERS) {
      for (const s of board.papers[paper]) {
        for (const q of s.questions) {
          expect(new Set(q.options).size).toBe(4);
          expect(q.answer).toBeGreaterThanOrEqual(0);
          expect(q.answer).toBeLessThan(4);
          expect(q.explanation.length).toBeGreaterThan(40);
        }
      }
    }
  });
});
