import React, { useMemo } from 'react';
import { CalendarCheck, HelpCircle } from 'lucide-react';
import { inputClass } from '../auth/styles';
import { dlDateRange, isValidDlDate } from '../../lib/driversLicense';
import { cn } from '../../lib/utils';

/**
 * Exam date for the Driver's License track. The LTO exam has no sittings, so the person picks
 * any date from today to one year ahead, or "Not booked yet" (stored as "unsure").
 * The value is a YYYY-MM-DD date, "unsure", or empty.
 */
export const DlExamDate: React.FC<{
  value?: string;
  onChange: (value: string) => void;
  /** Called when someone taps "Not booked yet" (sign-up moves on). */
  onSkip?: () => void;
  id?: string;
}> = ({ value, onChange, onSkip, id = 'dl-exam-date' }) => {
  const { min, max } = useMemo(() => dlDateRange(), []);
  const date = isValidDlDate(value) ? value : '';
  const unsure = value === 'unsure';
  return (
    <div className="space-y-3">
      <div>
        <label htmlFor={id} className="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-1.5">
          Pick your exam date
        </label>
        <input
          id={id}
          type="date"
          className={inputClass}
          min={min}
          max={max}
          value={date}
          onChange={(e) => onChange(e.target.value)}
        />
        <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1.5">Any date from today to one year ahead.</p>
      </div>
      <button
        type="button"
        aria-pressed={unsure}
        onClick={() => {
          onChange('unsure');
          onSkip?.();
        }}
        className={cn(
          'w-full flex items-center gap-3 rounded-2xl border-2 px-4 py-3 text-left text-sm font-semibold transition-colors',
          unsure
            ? 'border-blue-500 bg-blue-50 dark:bg-blue-950/30 text-slate-900 dark:text-slate-50'
            : 'border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 hover:border-blue-300 dark:hover:border-blue-800',
        )}
      >
        {unsure ? <CalendarCheck className="w-5 h-5 text-blue-600" /> : <HelpCircle className="w-5 h-5 text-slate-400" />}
        Not booked yet
      </button>
    </div>
  );
};
