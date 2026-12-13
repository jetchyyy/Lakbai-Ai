import type { BirGuide } from '../data/resources/birGuides';

/** One box the player fills in: every line of the guide that holds a peso amount. */
export interface FormField {
  key: string;
  part: number;
  line: number;
  expected: number;
}

export const fieldKey = (part: number, line: number) => `${part}:${line}`;

export function practiceFields(guide: BirGuide): FormField[] {
  return guide.parts.flatMap((p, pi) =>
    p.lines.flatMap((l, li) => (l.amount === undefined ? [] : [{ key: fieldKey(pi, li), part: pi, line: li, expected: l.amount }])),
  );
}

/** "₱1,200,000.00", "1200000", " 56,000 " → number; blank or junk → null. */
export function parseAmount(raw: string): number | null {
  const t = raw.replace(/[₱,\s]/g, '').replace(/^P(?=\d)/i, '');
  if (!/^-?\d*\.?\d+$/.test(t) && !/^-?\d+\.$/.test(t)) return null;
  const n = Number(t);
  return Number.isFinite(n) ? n : null;
}

/** Within 50 centavos, so rounding to the peso still counts. A blank box is wrong. */
export const isCorrect = (raw: string, expected: number) => {
  const n = parseAmount(raw);
  return n !== null && Math.abs(n - expected) < 0.5;
};

export interface FormCheck {
  results: Record<string, boolean>;
  correct: number;
  total: number;
}

export function checkForm(guide: BirGuide, answers: Record<string, string>): FormCheck {
  const fields = practiceFields(guide);
  const results: Record<string, boolean> = {};
  for (const f of fields) results[f.key] = isCorrect(answers[f.key] ?? '', f.expected);
  return { results, correct: Object.values(results).filter(Boolean).length, total: fields.length };
}
