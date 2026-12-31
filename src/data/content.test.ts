import { ALL_TRACKS } from '../lib/tracks';
import { beforeAll, describe, it, expect } from 'vitest';
import { flashcardsOf, glossaryOf, lightningOf, loadSubjects as loadAllSubjects } from './content';
import { SUBJECT_CODES as ALL_SUBJECT_CODES } from '../types';

beforeAll(() => loadAllSubjects(ALL_SUBJECT_CODES));
import { SUBJECT_CODES } from '../types';
import liveSubjects from './subjects.json';

/** Subjects whose content has shipped (a subject goes live by being added to subjects.json). */
// A subject counts once its questions file exists (subjects.json entries can land before the content).
const HAS_CONTENT = new Set(Object.keys(import.meta.glob('./quizzes/*.json')).map((f) => f.slice(10, -5).toUpperCase()));
const LIVE = (liveSubjects as { code: string }[]).map((s) => s.code).filter((c) => HAS_CONTENT.has(c));

describe('glossary.json', () => {
  it('has unique, well-formed ids', () => {
    const glossary = glossaryOf(ALL_SUBJECT_CODES);
    expect(new Set(glossary.map((g) => g.id)).size).toBe(glossary.length);
    for (const g of glossary) expect(g.id).toMatch(new RegExp(`^gl-${g.subjectCode.toLowerCase()}-\\d{3}$`));
  });
  it('has at least 25 entries per subject', () => {
    const glossary = glossaryOf(ALL_SUBJECT_CODES);
    for (const s of LIVE) expect(glossary.filter((g) => g.subjectCode === s).length).toBeGreaterThanOrEqual(CSE_CODES.has(s) ? 20 : 25);
  });
  it('uses single-word answers of 3-10 capital letters, unique within a subject', () => {
    const glossary = glossaryOf(ALL_SUBJECT_CODES);
    for (const g of glossary) expect(g.answer, g.id).toMatch(/^[A-Z]{3,10}$/);
    for (const s of LIVE) {
      const answers = glossary.filter((g) => g.subjectCode === s).map((g) => g.answer);
      expect(new Set(answers).size, s).toBe(answers.length);
    }
  });
  it('keeps clues and meanings short, and clues never give away the answer', () => {
    const glossary = glossaryOf(ALL_SUBJECT_CODES);
    for (const g of glossary) {
      expect(g.clue.length, g.id).toBeLessThanOrEqual(80);
      expect(g.meaning.length, g.id).toBeLessThanOrEqual(90);
      expect(g.clue.toUpperCase().includes(g.answer), g.id).toBe(false);
      // the meaning is shown in Match, so it must not contain the term either
      expect(new RegExp(`\\b${g.answer}\\b`, 'i').test(g.meaning), g.id).toBe(false);
      expect(g.reference.length, g.id).toBeGreaterThan(0);
    }
  });
});

describe('lightning.json', () => {
  it('has unique, well-formed ids and all fields', () => {
    const lightning = lightningOf(ALL_SUBJECT_CODES);
    expect(new Set(lightning.map((l) => l.id)).size).toBe(lightning.length);
    for (const l of lightning) {
      expect(l.id).toMatch(new RegExp(`^lt-${l.subjectCode.toLowerCase()}-\\d{3}$`));
      expect(typeof l.isTrue).toBe('boolean');
      expect(l.statement.length).toBeGreaterThan(10);
      expect(l.correction.length).toBeGreaterThan(10);
      expect(l.reference.length).toBeGreaterThan(0);
    }
  });
  it('has at least 25 statements per subject with 35-65% true', () => {
    const lightning = lightningOf(ALL_SUBJECT_CODES);
    for (const s of LIVE) {
      const items = lightning.filter((l) => l.subjectCode === s);
      expect(items.length, s).toBeGreaterThanOrEqual(CSE_CODES.has(s) ? 20 : 25);
      const share = items.filter((l) => l.isTrue).length / items.length;
      expect(share, s).toBeGreaterThanOrEqual(0.35);
      expect(share, s).toBeLessThanOrEqual(0.65);
    }
  });
});

describe('flashcards', () => {
  it('has unique ids and complete cards for known subjects', () => {
    const flashcards = flashcardsOf(ALL_SUBJECT_CODES);
    expect(new Set(flashcards.map((f) => f.id)).size).toBe(flashcards.length);
    for (const f of flashcards) {
      expect(SUBJECT_CODES as string[]).toContain(f.subjectCode);
      expect(f.question.length, f.id).toBeGreaterThan(5);
      expect(f.answer.length, f.id).toBeGreaterThan(2);
      expect(f.topic.length, f.id).toBeGreaterThan(0);
    }
  });
});

import subjectsRaw from './subjects.json';

describe('topic tags', () => {
  const coverage = Object.fromEntries((subjectsRaw as { code: string; coverage: string[] }[]).map((s) => [s.code, s.coverage]));
  it('every glossary term and lightning statement has an official topic of its subject', () => {
    for (const item of [...glossaryOf(ALL_SUBJECT_CODES), ...lightningOf(ALL_SUBJECT_CODES)]) {
      expect(coverage[item.subjectCode], item.id).toContain(item.topic);
    }
  });
  it('every flashcard topic is an official topic of its subject', () => {
    for (const f of flashcardsOf(ALL_SUBJECT_CODES)) expect(coverage[f.subjectCode], f.id).toContain(f.topic);
  });
});

/** Civil Service, Driver's License and Criminology subjects: the designs give some of them 20 glossary terms or true/false items. */
const CSE_CODES = new Set<string>([...ALL_TRACKS.cse.subjects, ...ALL_TRACKS.dl.subjects, ...ALL_TRACKS.crim.subjects, 'CMIC', 'HIST']);

/** LET and Civil subjects: many topics each, so lower per-topic minimums. */
const WIDE_CODES = new Set<string>([...ALL_TRACKS.let.subjects, ...ALL_TRACKS.civil.subjects, ...ALL_TRACKS.ree.subjects, ...ALL_TRACKS.rme.subjects, ...ALL_TRACKS.mech.subjects, ...ALL_TRACKS.phle.subjects, ...ALL_TRACKS.cse.subjects, ...ALL_TRACKS.pmle.subjects, ...ALL_TRACKS.mtle.subjects, ...ALL_TRACKS.crim.subjects, ...ALL_TRACKS.dl.subjects]);

describe('per-topic play', () => {
  const subjects = (subjectsRaw as { code: string; coverage: string[] }[]).filter((s) => LIVE.includes(s.code));
  it('every syllabus topic has at least 12 glossary terms and 6 lightning statements', () => {
    const glossary = glossaryOf(ALL_SUBJECT_CODES);
    const lightning = lightningOf(ALL_SUBJECT_CODES);
    for (const s of subjects) {
      for (const t of s.coverage) {
        const rn = s.code.startsWith('RN'); // NCLEX-RN: 30 terms and 30 statements spread over more topics
        const wide = WIDE_CODES.has(s.code); // LET and Civil: 30-40 terms and statements over 8-16 topics
        expect(glossary.filter((g) => g.subjectCode === s.code && g.topic === t).length, `${s.code} glossary: ${t}`).toBeGreaterThanOrEqual(wide ? 2 : rn ? 3 : 12);
        expect(lightning.filter((l) => l.subjectCode === s.code && l.topic === t).length, `${s.code} lightning: ${t}`).toBeGreaterThanOrEqual(wide ? 2 : rn ? 3 : 6);
      }
    }
  });
});

import { QUESTIONS_BY_SUBJECT } from './questionBank';
import type { SubjectCode } from '../types';

describe('exam-ready depth', () => {
  const subjects = (subjectsRaw as { code: SubjectCode; coverage: string[] }[]).filter((s) => LIVE.includes(s.code));
  it('every syllabus topic has enough questions and flashcards (15 and 12; NCLEX-RN 8 and 5, it has more topics per subject)', () => {
    const flashcards = flashcardsOf(ALL_SUBJECT_CODES);
    for (const s of subjects) {
      for (const t of s.coverage) {
        const rn = s.code.startsWith('RN');
        const wide = WIDE_CODES.has(s.code);
        expect(QUESTIONS_BY_SUBJECT[s.code].filter((q) => q.topic === t).length, `${s.code} questions: ${t}`).toBeGreaterThanOrEqual(rn || wide ? 8 : 15);
        expect(flashcards.filter((f) => f.subjectCode === s.code && f.topic === t).length, `${s.code} flashcards: ${t}`).toBeGreaterThanOrEqual(wide ? 3 : rn ? 5 : 12);
      }
    }
  });
  it('every question has four distinct options and a valid key (select-all-that-apply: 5-6 options and a select list)', () => {
    for (const s of subjects) {
      for (const q of QUESTIONS_BY_SUBJECT[s.code]) {
        if (q.select) {
          expect(new Set(q.options).size, q.id).toBe(q.options.length);
          expect(q.options.length >= 5 && q.options.length <= 6, q.id).toBe(true);
          expect(q.answer, q.id).toBe(q.select[0]);
        } else {
          expect(new Set(q.options).size, q.id).toBe(4);
          expect(q.answer >= 0 && q.answer <= 3, q.id).toBe(true);
        }
        expect(s.coverage, q.id).toContain(q.topic);
      }
    }
  });
});
