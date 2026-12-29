import React from 'react';
import type { ChartFigure } from '../../types/figure';

type TableFigure = Extract<ChartFigure, { kind: 'table' }>;

/** Renders a data-interpretation table as real HTML <table> markup, scrollable at 320px. */
export const ChartTable: React.FC<{ figure: TableFigure }> = ({ figure }) => (
  <div className="w-full p-2 text-left">
    {figure.title && (
      <div className="mb-2 text-center text-xs font-semibold text-slate-700 dark:text-slate-200 sm:text-sm">
        {figure.title}
      </div>
    )}
    <div className="w-full overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-700">
      <table className="w-full min-w-max border-collapse text-xs text-slate-700 dark:text-slate-200 sm:text-sm">
        <thead>
          <tr className="bg-slate-100 dark:bg-slate-800">
            {figure.headers.map((header, i) => (
              <th
                key={i}
                scope="col"
                className="border-b border-slate-200 px-2.5 py-1.5 text-left font-semibold whitespace-nowrap dark:border-slate-700"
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
              className="border-b border-slate-100 last:border-b-0 even:bg-slate-50/60 dark:border-slate-800 dark:even:bg-slate-800/40"
            >
              {row.map((cell, cIdx) => (
                <td key={cIdx} className="px-2.5 py-1.5 whitespace-nowrap">
                  {String(cell)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);
