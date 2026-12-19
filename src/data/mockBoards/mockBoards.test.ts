import { describe, expect, it } from 'vitest';
import { BOARD_PAPERS, boardItemId } from '../../lib/mockBoards';
import type { Situation } from '../../types';

const paperFiles = import.meta.glob<{ default: Situation[] }>('./board-*/np*.json', { eager: true });
const bankFiles = import.meta.glob<{ default: { id: string; questions?: { id: string }[] }[] }>(
  ['../quizzes/np*.json', '../situations/np*.json'],
  { eager: true },
);
const bankIds = new Set<string>();
for (const m of Object.values(bankFiles)) for (const x of m.default) for (const q of x.questions ?? [x]) bankIds.add(q.id);

const boardNos = [...new Set(Object.keys(paperFiles).map((p) => Number(p.match(/board-(\d+)\//)![1])))].sort((a, b) => a - b);
const paperOf = (b: number, p: string) => paperFiles[`./board-${String(b).padStart(2, '0')}/${p.toLowerCase()}.json`]?.default;
const allIds = new Map<string, number>();

describe.each(boardNos.map((b) => [b]))('mock board %i', (n) => {
  it('has five papers of 20 situations x 5 items', () => {
    for (const paper of BOARD_PAPERS) {
      const sits = paperOf(n, paper);
      expect(sits, paper).toBeDefined();
      expect(sits).toHaveLength(20);
      for (const s of sits) expect(s.questions).toHaveLength(5);
    }
  });

  it('uses board ids that never clash with the practice bank or other boards', () => {
    const ids = BOARD_PAPERS.flatMap((p) => paperOf(n, p).flatMap((s) => s.questions.map((q) => q.id)));
    expect(new Set(ids).size).toBe(500);
    for (const paper of BOARD_PAPERS) {
      for (const s of paperOf(n, paper)) {
        expect(s.id.startsWith(`${paper.toLowerCase()}-b${String(n).padStart(2, '0')}-`)).toBe(true);
        s.questions.forEach((q, k) => expect(q.id).toBe(`${s.id}-${k + 1}`));
      }
    }
    expect(ids.filter((id) => bankIds.has(id))).toEqual([]);
    for (const id of ids) {
      expect(allIds.get(id), id).toBeUndefined();
      allIds.set(id, n);
    }
    expect(boardItemId(n, 'np1-s01-1')).toBe(paperOf(n, 'NP1')[0].questions[0].id);
  });

  it('has four distinct options and a valid key on every item', () => {
    for (const paper of BOARD_PAPERS) {
      for (const s of paperOf(n, paper)) {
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
