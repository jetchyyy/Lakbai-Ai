import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, it, expect } from 'vitest';
import { ContentGate, isLoaded, loadSubjects, questionsOf, flashcardsOf } from './content';
import { getPool, QUESTIONS_BY_SUBJECT } from './questionBank';
import type { SubjectCode } from '../types';

describe('content loader', () => {
  it('reads nothing until a subject is loaded, then caches it', async () => {
    expect(isLoaded(['AUD'], ['quizzes'])).toBe(false);
    expect(questionsOf(['AUD'])).toEqual([]);
    await loadSubjects(['AUD'], ['quizzes']);
    expect(isLoaded(['AUD'], ['quizzes'])).toBe(true);
    expect(questionsOf(['AUD']).length).toBeGreaterThan(0);
    // Same array every read, so React memo deps stay stable.
    expect(QUESTIONS_BY_SUBJECT.AUD).toBe(questionsOf(['AUD']));
    expect(getPool('AUD', 'all').every((q) => q.id.startsWith('aud-'))).toBe(true);
    // Only what was asked for is loaded.
    expect(isLoaded(['AUD'], ['flashcards'])).toBe(false);
    expect(flashcardsOf(['AUD'])).toEqual([]);
  });

  it('loads a subject without files as empty instead of failing', async () => {
    // A code with no data files (cast: every real subject has files now).
    const none = 'ZZZ' as SubjectCode;
    await loadSubjects([none]);
    expect(isLoaded([none])).toBe(true);
    expect(questionsOf([none])).toEqual([]);
  });

  it('shares one download between parallel callers', async () => {
    await Promise.all([loadSubjects(['TAX'], ['quizzes']), loadSubjects(['TAX'], ['quizzes'])]);
    expect(questionsOf(['TAX']).length).toBeGreaterThan(0);
  });

  it('gates children behind ContentGate until the requested kind is loaded', async () => {
    const gate = (label: string) =>
      renderToStaticMarkup(
        React.createElement(ContentGate, {
          subjects: ['CB'],
          kinds: ['glossary'],
          fallback: React.createElement('span', null, 'loading'),
          children: React.createElement('span', null, label),
        }),
      );
    expect(gate('ready')).toBe('<span>loading</span>');
    await loadSubjects(['CB'], ['glossary']);
    expect(gate('ready')).toBe('<span>ready</span>');
  });
});
