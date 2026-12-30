import type { Question, SubjectCode } from '../types';
import { SUBJECT_CODES } from '../types';
import { filterByQuestionType, type QuestionTypeFilter } from '../lib/questionCategory';
import { singleAnswerOnly } from '../lib/sata';
import { trackOfSubject } from '../lib/tracks';
import { isEngineeringTrack } from '../shared/sync-keys';
import { boardItems } from './boardItems';
import { questionsOf, situationsOf } from './content';

/**
 * Questions per subject, read from the content store (see ./content.ts). A subject that
 * hasn't been loaded yet reads as []. Getters keep `Object.entries(QUESTIONS_BY_SUBJECT)`
 * and `QUESTIONS_BY_SUBJECT[code]` working at existing call sites.
 */
export const QUESTIONS_BY_SUBJECT = Object.defineProperties(
  {} as Record<SubjectCode, Question[]>,
  Object.fromEntries(SUBJECT_CODES.map((c) => [c, { enumerable: true, get: () => questionsOf([c]) }])),
);

/** Longest Civil Service question a quick game shows (reading passages are longer). */
const QUICK_GAME_MAX_CHARS = 280;

/** Driver's license subjects. In games a sign or signal drawing is the point of the item, but a road scene is too big to read in a game card. */
const DRIVING = new Set<string>(['DSGN', 'DRUL', 'DLAW', 'DSAF', 'DPRO']);

/**
 * Quick games ask only concept items from engineering tracks: no computations to work out, no drawings.
 * Civil Service also skips drawings, long passages and computations.
 * Driver's license keeps sign pictures and signals (every game card draws the question's figure) and skips road scenes.
 */
export const quickGameItems = (qs: Question[]): Question[] =>
  qs.filter((q) => {
    if (DRIVING.has(subjectOf(q.id))) return !q.figure || q.figure.type === 'picture' || q.figure.type === 'signal';
    const track = trackOfSubject(subjectOf(q.id)).id;
    if (track === 'cse') return !q.figure && q.question.length <= QUICK_GAME_MAX_CHARS && q.category !== 'problem';
    return !isEngineeringTrack(track) || (q.category === 'theory' && !q.figure);
  });

/**
 * Questions for a subject (or all of `scope`, the user's track subjects), question type
 * and, optionally, one syllabus topic.
 *
 * Select-all-that-apply items are left out unless `withSata`: the games, daily challenge and
 * live rooms can only ask single-answer questions, so they all go through here. Quiz,
 * Practice, Mock exam and Mistakes read SATA items (they render checkboxes).
 * Without `withSata` (the quick games), quickGameItems also applies. A Civil Service subject or topic
 * that is all passages, drawings or computations keeps its items, so picking it is never a dead end.
 */
export function getPool(
  subject: SubjectCode | 'ALL',
  type: QuestionTypeFilter,
  topic: string | null = null,
  scope: SubjectCode[] = SUBJECT_CODES,
  withSata = false,
): Question[] {
  const base = subject === 'ALL' ? scope.flatMap((s) => QUESTIONS_BY_SUBJECT[s]) : QUESTIONS_BY_SUBJECT[subject] ?? [];
  const pick = (qs: Question[]) => {
    const typed = filterByQuestionType(qs, type);
    return topic ? typed.filter((q) => q.topic === topic) : typed;
  };
  if (withSata) return pick(base);
  const single = singleAnswerOnly(base);
  const quick = pick(quickGameItems(single));
  return quick.length === 0 && subject !== 'ALL' && trackOfSubject(subject).id === 'cse' ? pick(single) : quick;
}

export function subjectOf(questionId: string): SubjectCode {
  return questionId.split('-')[0].toUpperCase() as SubjectCode;
}

/** Situation items flattened, each carrying its situation's text. */
export function situationQuestionsOf(subject: SubjectCode): Question[] {
  return situationsOf([subject]).flatMap((s) => s.questions.map((q) => ({ ...q, situation: s.text })));
}

const indexes = new WeakMap<object, Map<string, Question>>();
/** Id lookup for a loaded content array, built once per array. */
function indexOf<T extends object>(source: T, items: () => Question[]): Map<string, Question> {
  let index = indexes.get(source);
  if (!index) indexes.set(source, (index = new Map(items().map((q) => [q.id, q]))));
  return index;
}

export function findQuestion(questionId: string): Question | undefined {
  const subject = subjectOf(questionId);
  const bank = questionsOf([subject]);
  return (
    (bank.length ? indexOf(bank, () => bank).get(questionId) : undefined) ??
    (situationsOf([subject]).length ? indexOf(situationsOf([subject]), () => situationQuestionsOf(subject)).get(questionId) : undefined) ??
    boardItems.get(questionId)
  );
}
