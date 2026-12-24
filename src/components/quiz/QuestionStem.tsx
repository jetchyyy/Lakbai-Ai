import { splitNumberedStem } from '../../lib/stem';
import type { Figure } from '../../types/figure';
import { RichText } from '../common/RichText';
import { FigureView } from '../figures/LazyFigure';

/**
 * Shows a question stem and its figure, if any. Inline numbered statements ("1) ... 2) ...") become a
 * numbered list under the lead sentence, so Select All That Apply items are easy to read.
 */
export function QuestionStem({ text, math, figure, className = '' }: { text: string; math?: boolean; figure?: Figure; className?: string }) {
  const parts = splitNumberedStem(text);
  const stem = !parts ? (
    <p className={`whitespace-pre-line ${className}`}>
      <RichText text={text} math={math} />
    </p>
  ) : (
    <div className={className}>
      {parts.lead && (
        <p className="whitespace-pre-line">
          <RichText text={parts.lead} math={math} />
        </p>
      )}
      <ol className="mt-3 space-y-1.5 font-medium">
        {parts.items.map((item, i) => (
          <li key={i} className="flex gap-2">
            <span className="shrink-0 tabular-nums">{i + 1}.)</span>
            <span className={math ? 'min-w-0' : undefined}>
              <RichText text={item} math={math} />
            </span>
          </li>
        ))}
      </ol>
      {parts.trail && <p className="mt-3 text-sm italic opacity-80">{parts.trail}</p>}
    </div>
  );
  if (!figure) return stem;
  return (
    <>
      {stem}
      <FigureView figure={figure} className="mb-4" />
    </>
  );
}
