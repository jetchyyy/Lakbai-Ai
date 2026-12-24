import type { AiKbQuestion } from '../shared/aiTutor.ts';
import type { Figure } from '../types/figure.ts';
import { figureAlt } from './figures.ts';
import { plainMath } from './plainMath.ts';

export interface AiKbSource extends AiKbQuestion {
  math?: boolean;
  figure?: Figure;
}

/**
 * One bank question as Ask Ody reads it. Formulas are written out as plain text, so Ody answers
 * in plain text too, and a drawing is described in words because the model can't see it.
 */
export function aiKbQuestion(q: AiKbSource): AiKbQuestion {
  const text = (s: string) => (q.math ? plainMath(s) : s);
  return {
    id: q.id,
    question: text(q.question) + (q.figure ? `\n\nDrawing shown with the question: ${figureAlt(q.figure)}` : ''),
    options: q.options.map(text),
    answer: q.answer,
    explanation: text(q.explanation),
    topic: q.topic,
    reference: q.reference,
  };
}
