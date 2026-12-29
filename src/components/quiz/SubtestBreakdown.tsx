import React from 'react';
import subjectsData from '../../data/subjects.json';
import { Card } from '../common/Card';

const NAMES = Object.fromEntries((subjectsData as { code: string; name: string }[]).map((s) => [s.code, s.name]));

/** Score per subtest of a mixed paper (Civil Service). */
export const SubtestBreakdown: React.FC<{ parts: Record<string, { score: number; total: number }>; note?: string }> = ({ parts, note }) => (
  <Card className="max-w-md w-full mx-auto mt-4 p-5">
    <h2 className="text-xs font-extrabold uppercase tracking-wider text-slate-400 mb-3">Score per subtest</h2>
    <ul className="space-y-1.5 text-sm text-slate-700 dark:text-slate-200">
      {Object.entries(parts).map(([code, { score, total }]) => (
        <li key={code} className="flex justify-between gap-3">
          <span className="font-semibold">{NAMES[code] ?? code}</span>
          <span className="tabular-nums">
            {score}/{total} · {Math.round((score / total) * 100)}%
          </span>
        </li>
      ))}
    </ul>
    {note && <p className="mt-3 text-[11px] text-slate-400">{note}</p>}
  </Card>
);
