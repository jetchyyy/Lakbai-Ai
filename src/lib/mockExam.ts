import type { Question, Situation } from '../types';
import { shuffleArray } from './utils';
import { shuffleChoices } from './sata';

/**
 * One mock exam paper: `items` questions drawn at random from `pool` (all of it if smaller),
 * with each question's choices shuffled too. A new paper every time it's called.
 * Ids stay the bank's ids, so mistakes, bookmarks and stats map back to the question.
 */
export function buildMockPaper(pool: Question[], items: number | 'all'): Question[] {
  return shuffleArray(pool)
    .slice(0, items === 'all' ? undefined : items)
    .map(shuffleChoices);
}

/** A board-style paper item: the question plus which situation it sits under (1-based). */
export type SituationItem = Question & { situation: string; situationNo: number };

/**
 * A board-style situational paper (NLE): `count` situations picked at random, each keeping its
 * items together and in order (items 1-5 under situation 1, 6-10 under situation 2, ...).
 * Choices are reshuffled per item.
 */
export function buildSituationPaper(situations: Situation[], count: number): SituationItem[] {
  return shuffleArray(situations)
    .slice(0, count)
    .flatMap((s, i) => s.questions.map((q) => ({ ...shuffleChoices(q), situation: s.text, situationNo: i + 1 })));
}

/** An item of a mixed paper: standalone, or part of a numbered case study. */
export type MixedItem = Question & { situationNo?: number };

/** Case studies are 6 items each (the NCSBN Next Gen unit). */
export const CASE_STUDY_ITEMS = 6;

/** Items grouped by the subject prefix of their id (np1-s01 -> np1). */
function bySubject<T extends { id: string }>(items: T[]): T[][] {
  const groups = new Map<string, T[]>();
  for (const it of items) {
    const key = it.id.split('-')[0];
    groups.set(key, [...(groups.get(key) ?? []), it]);
  }
  return [...groups.values()];
}

/** Shuffles the groups and each group, then deals one from every group in turn so none dominates. */
function interleave<T>(groups: T[][]): T[] {
  const queues = shuffleArray(groups).map((g) => shuffleArray(g));
  const out: T[] = [];
  for (let i = 0; queues.some((q) => i < q.length); i++) for (const q of queues) if (i < q.length) out.push(q[i]);
  return out;
}

/**
 * An NCLEX-RN style paper of `items` items: `caseStudies` case studies (6 items each, kept
 * together and in order, numbered 1..n) plus standalone items (SATA included) drawn evenly across
 * the subjects in `pool`. The case studies sit at evenly spread positions, not in a block, and
 * come from different subjects where possible. If the bank has fewer cases than asked, standalone
 * items fill the rest; a short pool gives a short paper.
 */
export function buildCasePaper(situations: Situation[], pool: Question[], items: number, caseStudies: number): MixedItem[] {
  const cases = interleave(bySubject(situations)).slice(0, caseStudies);
  const standaloneCount = Math.max(0, items - cases.length * CASE_STUDY_ITEMS);
  const standalone = shuffleArray(interleave(bySubject(pool)).slice(0, standaloneCount)).map(shuffleChoices);

  const blocks: MixedItem[][] = cases.map((s, i) =>
    s.questions.map((q) => ({ ...shuffleChoices(q), situation: s.text, situationNo: i + 1 })),
  );
  // Case i goes after the i-th evenly spaced standalone item (1/(n+1), 2/(n+1), ...).
  const out: MixedItem[] = [];
  let next = 0;
  blocks.forEach((block, i) => {
    const upTo = Math.round(((i + 1) * standalone.length) / (blocks.length + 1));
    out.push(...standalone.slice(next, upTo), ...block);
    next = upTo;
  });
  out.push(...standalone.slice(next));
  return out;
}
