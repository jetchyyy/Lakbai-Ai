import React from 'react';
import type { BloodBankCell, BloodBankGridFigure } from '../../types/figure';
import { cn } from '../../lib/utils';

function cellTone(cell: BloodBankCell): string {
  switch (cell) {
    case '4+':
    case '3+':
      return 'bg-rose-50 font-bold text-rose-700 dark:bg-rose-950/50 dark:text-rose-300';
    case '2+':
    case '1+':
    case 'w+':
      return 'bg-amber-50/70 font-semibold text-amber-800 dark:bg-amber-950/40 dark:text-amber-300';
    case 'mf':
      return 'bg-orange-50/70 font-semibold text-orange-800 dark:bg-orange-950/40 dark:text-orange-300';
    case 'H':
      return 'bg-purple-50 font-bold text-purple-700 dark:bg-purple-950/50 dark:text-purple-300';
    case '+':
      return 'font-bold text-slate-800 dark:text-slate-100';
    case 'NT':
      return 'text-slate-400 italic dark:text-slate-500';
    case '0':
    default:
      return 'text-slate-500 dark:text-slate-400';
  }
}

/** Renders a blood bank reaction grid as a horizontally scrollable HTML table. */
export const BloodBankGrid: React.FC<{ figure: BloodBankGridFigure; ariaLabel?: string }> = ({ figure, ariaLabel }) => {
  const rowHeader = figure.rowHeader ?? 'Sample';
  const groupBounds = new Set<number>();
  if (figure.groups) {
    let acc = 0;
    for (let i = 0; i < figure.groups.length - 1; i++) {
      acc += figure.groups[i].span;
      groupBounds.add(acc);
    }
  }

  return (
    <div className="w-full p-2 text-left">
      {figure.title && (
        <div className="mb-2 text-center text-xs font-semibold text-slate-700 dark:text-slate-200 sm:text-sm">
          {figure.title}
        </div>
      )}
      <div className="w-full overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-700">
        <table
          aria-label={ariaLabel}
          className="w-full border-collapse text-center text-xs text-slate-700 dark:text-slate-200 sm:text-sm"
        >
          <thead>
            {figure.groups && figure.groups.length > 0 && (
              <tr className="bg-slate-200/70 dark:bg-slate-800/90">
                <th
                  scope="col"
                  className="sticky left-0 z-10 border-b border-r border-slate-200 bg-slate-200/90 px-2.5 py-1 text-left text-[11px] font-semibold uppercase tracking-wide text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                />
                {figure.groups.map((g, i) => (
                  <th
                    key={i}
                    colSpan={g.span}
                    scope="colgroup"
                    className={cn(
                      'border-b border-slate-200 px-2 py-1 text-center text-[11px] font-semibold uppercase tracking-wide text-slate-700 dark:border-slate-700 dark:text-slate-200',
                      i < figure.groups!.length - 1 && 'border-r border-slate-300 dark:border-slate-600',
                    )}
                  >
                    {g.label}
                  </th>
                ))}
              </tr>
            )}
            <tr className="bg-slate-100 dark:bg-slate-800">
              <th
                scope="col"
                className="sticky left-0 z-10 border-b border-r border-slate-200 bg-slate-100 px-2.5 py-1.5 text-left font-semibold whitespace-nowrap dark:border-slate-700 dark:bg-slate-800"
              >
                {rowHeader}
              </th>
              {figure.headers.map((header, i) => (
                <th
                  key={i}
                  scope="col"
                  className={cn(
                    'border-b border-slate-200 px-2 py-1.5 font-semibold whitespace-nowrap dark:border-slate-700',
                    groupBounds.has(i + 1) && 'border-r border-slate-300 dark:border-slate-600',
                  )}
                >
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {figure.rows.map((row, rIdx) => (
              <tr
                key={rIdx}
                className="border-b border-slate-100 last:border-b-0 dark:border-slate-800"
              >
                <th
                  scope="row"
                  className="sticky left-0 z-10 border-r border-slate-200 bg-white px-2.5 py-1.5 text-left font-medium whitespace-nowrap text-slate-800 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                >
                  {row.label}
                </th>
                {row.cells.map((cell, cIdx) => (
                  <td
                    key={cIdx}
                    className={cn(
                      'px-2 py-1.5 font-mono whitespace-nowrap',
                      cellTone(cell),
                      groupBounds.has(cIdx + 1) && 'border-r border-slate-300 dark:border-slate-600',
                    )}
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
