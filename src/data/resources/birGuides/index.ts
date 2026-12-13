import type { BirGuide } from './types';
import { INCOME_GUIDES } from './income';
import { BUSINESS_GUIDES } from './business';

export type { BirGuide, BirGuidePart, BirGuideLine } from './types';

/** Every "how to fill it out" guide, by form number. */
export const BIR_GUIDES: Record<string, BirGuide> = Object.fromEntries([...INCOME_GUIDES, ...BUSINESS_GUIDES].map((g) => [g.form, g]));
