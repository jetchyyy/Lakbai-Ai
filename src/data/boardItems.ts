import type { Question } from '../types';

/** Mock board items loaded so far, by id, so Mistakes and Today's Review can show them (see boardQuestions.ts). */
export const boardItems = new Map<string, Question>();
