import { ALL_TRACKS } from '../../../lib/tracks';
import type { TrackId } from '../../../shared/sync-keys';
import type { SubjectCode } from '../../../types';

export interface PaperFact { code: string; name: string; when: string; items: number; hours: number; weight: number }

/** The papers of a license with their official items, hours and weights (from ALL_TRACKS). */
export function paperFacts(track: TrackId, papers: { code: SubjectCode; name: string; when: string }[]): PaperFact[] {
  const { mock } = ALL_TRACKS[track];
  return papers.map((p) => ({ ...p, items: mock.papers![p.code]!, hours: mock.paperMinutes![p.code]! / 60, weight: mock.weights![p.code]! }));
}

export type SampleResult = ReturnType<typeof sampleResult>;

/** A worked example of the weighted average from sample scores (correct answers per paper). */
export function sampleResult(facts: PaperFact[], correct: number[]) {
  const papers = facts.map((p, i) => {
    const score = (correct[i] / p.items) * 100;
    return { ...p, correct: correct[i], score, points: (score * p.weight) / 100 };
  });
  return { papers, average: papers.reduce((sum, p) => sum + p.points, 0) };
}
