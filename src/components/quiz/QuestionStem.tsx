import { splitNumberedStem } from '../../lib/stem';

/**
 * Shows a question stem. Inline numbered statements ("1) ... 2) ...") become a numbered list
 * under the lead sentence, so Select All That Apply items are easy to read.
 */
export function QuestionStem({ text, className = '' }: { text: string; className?: string }) {
  const parts = splitNumberedStem(text);
  if (!parts) return <p className={`whitespace-pre-line ${className}`}>{text}</p>;
  return (
    <div className={className}>
      {parts.lead && <p className="whitespace-pre-line">{parts.lead}</p>}
      <ol className="mt-3 space-y-1.5 font-medium">
        {parts.items.map((item, i) => (
          <li key={i} className="flex gap-2">
            <span className="shrink-0 tabular-nums">{i + 1}.)</span>
            <span>{item}</span>
          </li>
        ))}
      </ol>
      {parts.trail && <p className="mt-3 text-sm italic opacity-80">{parts.trail}</p>}
    </div>
  );
}
