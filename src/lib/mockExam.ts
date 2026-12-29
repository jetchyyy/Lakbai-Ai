import type { Question, Situation, SubjectCode } from '../types';
import type { Track } from './tracks';
import { shuffleArray } from './utils';
import { shuffleChoices } from './sata';

/** Time limit in minutes for a mock paper, preferring per-paper minutes when configured. */
export function paperMinutesFor(
  mock: Pick<Track['mock'], 'minutes' | 'paperMinutes'>,
  subject?: SubjectCode,
): number {
  return (subject ? mock.paperMinutes?.[subject] : undefined) ?? mock.minutes;
}

/** Board-style papers filtered to the track's active subjects (e.g. LET Elementary vs Secondary major). */
export function papersFor(track: Pick<Track, 'subjects' | 'mock'>): Partial<Record<SubjectCode, number>> | undefined {
  if (!track.mock.papers) return undefined;
  return Object.fromEntries(
    track.subjects
      .filter((s) => track.mock.papers![s] !== undefined)
      .map((s) => [s, track.mock.papers![s]!]),
  ) as Partial<Record<SubjectCode, number>>;
}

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

/**
 * A mixed paper with a set number of items per subtest (Civil Service): subtests in the given
 * order, items shuffled inside each. A short bank gives a short paper.
 */
export function buildSectionPaper(sections: readonly { pool: Question[]; items: number }[]): Question[] {
  return sections.flatMap((s) => buildMockPaper(s.pool, s.items));
}

/** A board-style paper item: the question plus which situation it sits under (1-based). */
export type SituationItem = Question & { situation: string; situationNo: number };

/**
 * A board-style situational paper (NLE): `count` situations, each keeping its items together and in
 * order (items 1-5 under situation 1, 6-10 under situation 2, ...). Choices are reshuffled per item.
 * With `weights` (items per topic out of 100, from the PRC Table of Specifications), situations are
 * picked per topic in those proportions; topics short of situations are filled from the rest.
 */
export function buildSituationPaper(situations: Situation[], count: number, weights?: Record<string, number>): SituationItem[] {
  return pickSituations(situations, count, weights)
    .flatMap((s, i) => s.questions.map((q) => ({ ...shuffleChoices(q), situation: s.text, situationNo: i + 1 })));
}

/** How many situations each topic gets: largest remainder, ties and leftovers drawn at random. */
export function situationQuotas(weights: Record<string, number>, count: number): Record<string, number> {
  const total = Object.values(weights).reduce((a, b) => a + b, 0) || 1;
  const exact = Object.entries(weights).map(([t, w]) => ({ t, x: (w / total) * count }));
  const quota: Record<string, number> = Object.fromEntries(exact.map(({ t, x }) => [t, Math.floor(x)]));
  let left = count - Object.values(quota).reduce((a, b) => a + b, 0);
  // Remaining slots go to the largest remainders; equal remainders are broken at random.
  const order = shuffleArray(exact).sort((a, b) => (b.x - Math.floor(b.x)) - (a.x - Math.floor(a.x)));
  for (const { t } of order) {
    if (left <= 0) break;
    quota[t]++;
    left--;
  }
  return quota;
}

function pickSituations(situations: Situation[], count: number, weights?: Record<string, number>): Situation[] {
  if (!weights) return shuffleArray(situations).slice(0, count);
  const quota = situationQuotas(weights, count);
  const byTopic = new Map<string, Situation[]>();
  for (const s of shuffleArray(situations)) byTopic.set(s.topic, [...(byTopic.get(s.topic) ?? []), s]);
  const picked: Situation[] = [];
  for (const [t, n] of Object.entries(quota)) picked.push(...(byTopic.get(t) ?? []).slice(0, n));
  const used = new Set(picked.map((s) => s.id));
  picked.push(...shuffleArray(situations).filter((s) => !used.has(s.id)).slice(0, count - picked.length));
  return shuffleArray(picked);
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
