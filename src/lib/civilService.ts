import type { CseLevel } from '../shared/sync-keys';
import type { SubjectCode } from '../types';

/**
 * The Civil Service Exam's numbers, in one place (mock exam, mock boards and the level picker).
 * Items per subtest are our estimate: the CSC does not publish the split.
 * Source: docs/superpowers/specs/2026-12-29-civil-service-track-design.md.
 */
export const CSE_EXAM = {
  passing: 80,
  levels: {
    prof: { name: 'Professional', paper: 'CSPRO', minutes: 190, sections: { VERB: 45, NUMA: 30, ANLY: 45, GINF: 30 } },
    sub: { name: 'Subprofessional', paper: 'CSSUB', minutes: 160, sections: { VERB: 45, NUMA: 30, CLER: 40, GINF: 30 } },
  },
} as const satisfies { passing: number; levels: Record<CseLevel, { name: string; paper: string; minutes: number; sections: Partial<Record<SubjectCode, number>> }> };

export const CSE_ESTIMATE_NOTE = 'The items per subtest are our estimate, the CSC does not publish the split.';

export const DEFAULT_CSE_LEVEL: CseLevel = 'prof';

export const cseLevelOf = (level?: string | null): CseLevel => (level === 'sub' ? 'sub' : DEFAULT_CSE_LEVEL);

/** A level's subtests, in exam order. */
export const cseSubjects = (level?: CseLevel | null): SubjectCode[] => Object.keys(CSE_EXAM.levels[cseLevelOf(level)].sections) as SubjectCode[];

export const cseItems = (level?: CseLevel | null): number => Object.values(CSE_EXAM.levels[cseLevelOf(level)].sections).reduce((a, b) => a + b, 0);
