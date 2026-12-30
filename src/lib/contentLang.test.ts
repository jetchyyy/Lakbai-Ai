import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { _setContent, flashcardsOf, getContentVersion, hasFilipino, lightningOf, questionsOf } from '../data/content';
import { findQuestion } from '../data/questionBank';
import type { Flashcard, LightningItem, Question } from '../types';
import { getContentLang, localizeQuestion, setContentLang, subscribeContentLang } from './contentLang';
import { isCorrectAnswer, shuffleChoices } from './sata';

const q = (id: string, fil = true): Question => ({
  id,
  question: `Question ${id}?`,
  options: ['one', 'two', 'three', 'four'],
  answer: 2,
  explanation: 'Because three.',
  difficulty: 'easy',
  topic: 'Signs',
  reference: 'RA 4136',
  category: 'theory',
  ...(fil ? { fil: { question: `Tanong ${id}?`, options: ['isa', 'dalawa', 'tatlo', 'apat'], explanation: 'Dahil tatlo.' } } : {}),
});
const card: Flashcard = { id: 'fc-dsgn-001', subjectCode: 'DSGN', question: 'Stop sign?', answer: 'Stop', topic: 'Signs', fil: { question: 'Stop sign?', answer: 'Huminto' } };
const tf: LightningItem = { id: 'lt-dsgn-001', subjectCode: 'DSGN', statement: 'True?', isTrue: true, correction: 'Yes', reference: 'x', fil: { statement: 'Totoo?', correction: 'Oo' } };

describe('content language', () => {
  const stored = new Map<string, string>();
  beforeEach(() => {
    vi.stubGlobal('localStorage', { getItem: (k: string) => stored.get(k) ?? null, setItem: (k: string, v: string) => void stored.set(k, v) });
    setContentLang('en');
    _setContent('quizzes', 'DSGN', [q('dsgn-001'), q('dsgn-002', false)]);
    _setContent('flashcards', 'DSGN', [card]);
    _setContent('lightning', 'DSGN', [tf]);
  });
  afterEach(() => {
    setContentLang('en');
    vi.unstubAllGlobals();
  });

  it('swaps in Filipino in the store: same ids and answer index, items without fil stay English', () => {
    const en = questionsOf(['DSGN']);
    setContentLang('fil');
    const fil = questionsOf(['DSGN']);
    expect(fil.map((x) => x.id)).toEqual(en.map((x) => x.id));
    expect(fil[0].question).toBe('Tanong dsgn-001?');
    expect(fil[0].options[fil[0].answer]).toBe('tatlo');
    expect(fil[0].explanation).toBe('Dahil tatlo.');
    expect(fil[1].question).toBe('Question dsgn-002?');
    expect(flashcardsOf(['DSGN'])[0].answer).toBe('Huminto');
    expect(lightningOf(['DSGN'])[0].statement).toBe('Totoo?');
    expect(findQuestion('dsgn-001')?.question).toBe('Tanong dsgn-001?');
    setContentLang('en');
    expect(questionsOf(['DSGN'])[0].question).toBe('Question dsgn-001?');
  });

  it('gives the same array while nothing changes (stable for React deps)', () => {
    setContentLang('fil');
    expect(questionsOf(['DSGN'])).toBe(questionsOf(['DSGN']));
  });

  it('notifies subscribers and bumps the content version, and remembers the choice', () => {
    const seen = vi.fn();
    const off = subscribeContentLang(seen);
    const v = getContentVersion();
    setContentLang('fil');
    expect(seen).toHaveBeenCalledTimes(1);
    expect(getContentVersion()).toBeGreaterThan(v);
    expect(stored.get('cplace-content-lang')).toBe('fil');
    setContentLang('fil');
    expect(seen).toHaveBeenCalledTimes(1);
    off();
    expect(getContentLang()).toBe('fil');
  });

  it('works when storage throws', () => {
    vi.stubGlobal('localStorage', { getItem: () => { throw new Error('blocked'); }, setItem: () => { throw new Error('blocked'); } });
    expect(() => setContentLang('fil')).not.toThrow();
    expect(getContentLang()).toBe('fil');
  });

  it('shows the toggle only when items have fil', () => {
    expect(hasFilipino()).toBe(true);
    _setContent('quizzes', 'DSGN', [q('dsgn-002', false)]);
    _setContent('flashcards', 'DSGN', []);
    _setContent('lightning', 'DSGN', []);
    expect(hasFilipino()).toBe(false);
  });

  it('switching mid-quiz keeps the answer and the shuffled option order', () => {
    for (let n = 0; n < 40; n++) {
      const shuffled = shuffleChoices(q('dsgn-001'));
      const pick = shuffled.answer;
      const filCopy = localizeQuestion(shuffled, 'fil');
      expect(filCopy.id).toBe(shuffled.id);
      expect(filCopy.answer).toBe(shuffled.answer);
      expect(filCopy.options[filCopy.answer]).toBe('tatlo');
      // The same position holds the same choice in both languages.
      const en = ['one', 'two', 'three', 'four'];
      const fil = ['isa', 'dalawa', 'tatlo', 'apat'];
      shuffled.options.forEach((o, i) => expect(filCopy.options[i]).toBe(fil[en.indexOf(o)]));
      expect(isCorrectAnswer(filCopy, pick)).toBe(true);
      // And back to English, again in the same order, even from a copy that was handed out in Filipino.
      expect(localizeQuestion(filCopy, 'en').options).toEqual(shuffled.options);
      expect(localizeQuestion(localizeQuestion(filCopy, 'fil'), 'fil')).toBe(filCopy);
      // Survives being saved and reloaded.
      expect(localizeQuestion(JSON.parse(JSON.stringify(filCopy)), 'en').options).toEqual(shuffled.options);
    }
  });

  it('a Filipino copy from the store, shuffled, still maps to English', () => {
    setContentLang('fil');
    const shuffled = shuffleChoices(questionsOf(['DSGN'])[0]);
    const back = localizeQuestion(shuffled, 'en');
    expect(back.options[back.answer]).toBe('three');
    expect(back.answer).toBe(shuffled.answer);
  });
});
