import { beforeAll, describe, expect, it } from 'vitest';
import type { Question } from '../types';
import { _setContent, loadSubjects } from '../data/content';
import { getPool } from '../data/questionBank';
import { correctIndexes, indexesOf, isCorrectAnswer, isPicked, isSata, maskOf, shuffleChoices, singleAnswerOnly, toggleOption } from './sata';

const mcq: Question = {
  id: 'rn1-001', question: 'Q', options: ['a', 'b', 'c', 'd'], answer: 2, explanation: 'e', difficulty: 'easy', topic: 't', reference: 'r', category: 'theory',
};
const sata: Question = { ...mcq, id: 'rn1-002', options: ['a', 'b', 'c', 'd', 'e'], answer: 1, select: [1, 3, 4] };

describe('select-all-that-apply scoring', () => {
  it('tells SATA from multiple choice', () => {
    expect(isSata(sata)).toBe(true);
    expect(isSata(mcq)).toBe(false);
    expect(correctIndexes(sata)).toEqual([1, 3, 4]);
    expect(correctIndexes(mcq)).toEqual([2]);
  });

  it('is all-or-nothing', () => {
    expect(isCorrectAnswer(sata, maskOf([1, 3, 4]))).toBe(true);
    expect(isCorrectAnswer(sata, maskOf([1, 3]))).toBe(false); // missed one
    expect(isCorrectAnswer(sata, maskOf([1, 3, 4, 0]))).toBe(false); // one extra
    expect(isCorrectAnswer(sata, maskOf([0, 2]))).toBe(false);
    expect(isCorrectAnswer(sata, undefined)).toBe(false);
  });

  it('keeps multiple choice scoring by index', () => {
    expect(isCorrectAnswer(mcq, 2)).toBe(true);
    expect(isCorrectAnswer(mcq, 1)).toBe(false);
  });

  it('toggles options in a bitmask and reads them back', () => {
    let m = toggleOption(undefined, 3);
    m = toggleOption(m, 0);
    expect(indexesOf(m!)).toEqual([0, 3]);
    expect(isPicked(sata, m, 3)).toBe(true);
    expect(isPicked(sata, m, 1)).toBe(false);
    m = toggleOption(toggleOption(m, 0), 3);
    expect(m).toBeUndefined();
  });

  it('keeps select and answer in sync when choices are shuffled', () => {
    for (let n = 0; n < 50; n++) {
      const s = shuffleChoices(sata);
      expect(s.select).toEqual([...s.select!].sort((a, b) => a - b));
      expect(s.answer).toBe(s.select![0]);
      expect(s.select!.map((i) => s.options[i]).sort()).toEqual(['b', 'd', 'e']);
    }
    const m = shuffleChoices(mcq);
    expect(m.options[m.answer]).toBe('c');
    expect(m.select).toBeUndefined();
  });

  it('keeps Figure A-D options in order when shuffling', () => {
    const patternQ: Question = {
      ...mcq,
      id: 'anly-001',
      options: ['Figure A', 'Figure B', 'Figure C', 'Figure D'],
      answer: 2,
    };
    for (let n = 0; n < 20; n++) {
      const shuffled = shuffleChoices(patternQ);
      expect(shuffled.options).toEqual(['Figure A', 'Figure B', 'Figure C', 'Figure D']);
      expect(shuffled.answer).toBe(2);
    }
  });
});

it('keeps "No error" last when shuffling', () => {
  const q: Question = { ...mcq, options: ['have received', 'a certificate', 'from the council', 'No error'], answer: 0 };
  for (let n = 0; n < 20; n++) expect(shuffleChoices(q)).toEqual(q);
});

describe('single-answer pools exclude SATA', () => {
  beforeAll(async () => {
    await loadSubjects(['CAT'], ['quizzes']);
    _setContent('quizzes', 'RN1', [mcq, sata]);
  });

  it('filters SATA out of getPool unless asked', () => {
    expect(singleAnswerOnly([mcq, sata])).toEqual([mcq]);
    expect(getPool('RN1', 'all').map((q) => q.id)).toEqual(['rn1-001']);
    expect(getPool('ALL', 'all', null, ['RN1']).map((q) => q.id)).toEqual(['rn1-001']);
    expect(getPool('RN1', 'all', null, undefined, true).map((q) => q.id)).toEqual(['rn1-001', 'rn1-002']);
  });
});
