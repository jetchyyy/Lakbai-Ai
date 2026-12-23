import React, { useEffect, useState } from 'react';
import { BookOpen, Check } from 'lucide-react';
import { Button } from '../common/Button';
import { Card } from '../common/Card';
import { inputClass } from '../auth/styles';
import { api, ApiError } from '../../lib/api';
import { DEFAULT_DAILY_QUESTIONS, useProfile, type Profile } from '../../lib/profile';
import { toApiProfile } from '../../lib/sync';
import { letMajors, useTrack } from '../../lib/tracks';
import { cn } from '../../lib/utils';
import type { SubjectCode } from '../../types';

type LetLevel = 'elementary' | 'secondary';

/**
 * Settings card for LET users to switch between Elementary (BEEd) and Secondary (BSEd) + major.
 * Allowed any time and does not count as a license switch.
 */
export const LetMajorSetting: React.FC = () => {
  const { profile, setProfile } = useProfile();
  const current = useTrack();
  const majors = letMajors();

  const savedMajor = profile?.letMajor ?? null;
  const savedLevel: LetLevel = savedMajor ? 'secondary' : 'elementary';

  const [level, setLevel] = useState<LetLevel>(savedLevel);
  const [major, setMajor] = useState<SubjectCode>(savedMajor ?? (majors[0]?.code as SubjectCode) ?? 'LENG');
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLevel(savedMajor ? 'secondary' : 'elementary');
    if (savedMajor) setMajor(savedMajor);
  }, [savedMajor]);

  if (current.id !== 'let') return null;

  const targetMajor: SubjectCode | null = level === 'secondary' ? major : null;
  const dirty = targetMajor !== savedMajor;

  const save = async () => {
    if (!dirty || saving) return;
    const next: Profile = {
      status: profile?.status ?? 'first-taker',
      dailyQuestions: profile?.dailyQuestions ?? DEFAULT_DAILY_QUESTIONS,
      focusSubjects: profile?.focusSubjects ?? [],
      ...profile,
      track: 'let',
      letMajor: targetMajor,
    };
    setSaving(true);
    setSaved(false);
    setError(null);
    try {
      await api('/api/profile', { method: 'PUT', body: toApiProfile(next) });
      setProfile(next);
      setSaved(true);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Could not save right now. Check your connection and try again.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <Card className="p-6">
      <h3 className="font-display font-bold text-base text-slate-800 dark:text-slate-100 mb-1 flex items-center gap-2">
        <BookOpen className="w-5 h-5 text-blue-600" />
        Your LET level and major
      </h3>
      <p className="text-[11px] text-slate-500 dark:text-slate-400 mb-4">
        Change your level or major any time without using a license switch. Progress is kept per subject.
      </p>

      <div role="radiogroup" aria-label="LET level" className="grid gap-2 sm:grid-cols-2">
        {[
          { value: 'elementary' as const, label: 'Elementary (BEEd)', hint: 'General Education and Professional Education' },
          { value: 'secondary' as const, label: 'Secondary (BSEd)', hint: 'Plus your major' },
        ].map((opt) => {
          const on = level === opt.value;
          return (
            <button
              key={opt.value}
              type="button"
              role="radio"
              aria-checked={on}
              disabled={saving}
              onClick={() => {
                setLevel(opt.value);
                setSaved(false);
                setError(null);
              }}
              className={cn(
                'text-left rounded-xl border-2 px-3.5 py-2.5 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 disabled:opacity-50',
                on
                  ? 'border-blue-500 bg-blue-50 dark:bg-blue-950/30'
                  : 'border-slate-200 dark:border-slate-800 hover:border-blue-300 dark:hover:border-blue-800',
              )}
            >
              <span className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-slate-800 dark:text-slate-100">{opt.label}</span>
                {on && <span className="text-[10px] font-semibold text-blue-600 dark:text-blue-400 shrink-0">Selected</span>}
              </span>
              <span className="block text-[10px] text-slate-400 mt-0.5">{opt.hint}</span>
            </button>
          );
        })}
      </div>

      {level === 'secondary' && (
        <div className="mt-4">
          <label htmlFor="let-major-select" className="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-1.5">
            Major
          </label>
          <select
            id="let-major-select"
            className={inputClass}
            value={major}
            disabled={saving}
            onChange={(e) => {
              setMajor(e.target.value as SubjectCode);
              setSaved(false);
              setError(null);
            }}
          >
            {majors.map((m) => (
              <option key={m.code} value={m.code}>
                {m.name}
              </option>
            ))}
          </select>
        </div>
      )}

      <div className="mt-4 flex items-center gap-3">
        <Button type="button" variant="accent" size="sm" disabled={!dirty || saving} onClick={() => void save()}>
          {saving ? 'Saving…' : 'Save'}
        </Button>
        {saved && !dirty && (
          <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
            <Check className="w-3.5 h-3.5" /> Saved
          </span>
        )}
      </div>

      {error && <p role="alert" className="text-xs text-red-600 dark:text-red-400 mt-3">{error}</p>}
    </Card>
  );
};
