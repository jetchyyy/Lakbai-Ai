import React, { useEffect, useState } from 'react';
import { Car, Check } from 'lucide-react';
import { Button } from '../common/Button';
import { Card } from '../common/Card';
import { DlExamDate } from '../common/DlExamDate';
import { api, ApiError } from '../../lib/api';
import { DL_ESTIMATE_NOTE, DL_EXAM, dlItems, dlLevelOf, dlSubjects, isValidDlDate } from '../../lib/driversLicense';
import { DEFAULT_DAILY_QUESTIONS, useProfile, type Profile } from '../../lib/profile';
import { toApiProfile } from '../../lib/sync';
import { useTrack } from '../../lib/tracks';
import { cn } from '../../lib/utils';
import { DL_LEVELS, type DlLevel } from '../../shared/sync-keys';

/** A saved date that has passed (or anything that is not a date) shows as "Not booked yet". */
const examOf = (v?: string) => (v && isValidDlDate(v) ? v : 'unsure');

/**
 * Settings card for Driver's License users: the license level (Non-Professional or Professional)
 * and the exam date. Neither counts as a license switch, and both can change any time.
 */
export const DlLevelSetting: React.FC = () => {
  const { profile, setProfile } = useProfile();
  const current = useTrack();
  const savedLevel = dlLevelOf(profile?.dlLevel);
  const savedExam = examOf(profile?.targetExam);
  const [level, setLevel] = useState<DlLevel>(savedLevel);
  const [exam, setExam] = useState(savedExam);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => setLevel(savedLevel), [savedLevel]);
  useEffect(() => setExam(savedExam), [savedExam]);

  if (current.id !== 'dl') return null;

  const dirty = level !== savedLevel || exam !== savedExam;
  const examOk = exam === 'unsure' || isValidDlDate(exam);

  const save = async () => {
    if (!dirty || !examOk || saving) return;
    const subjects = dlSubjects(level);
    const next: Profile = {
      status: profile?.status ?? 'first-taker',
      dailyQuestions: profile?.dailyQuestions ?? DEFAULT_DAILY_QUESTIONS,
      ...profile,
      focusSubjects: (profile?.focusSubjects ?? []).filter((s) => subjects.includes(s)),
      track: 'dl',
      dlLevel: level,
      targetExam: exam,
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
        <Car className="w-5 h-5 text-blue-600" />
        Your Driver&rsquo;s License exam
      </h3>
      <p className="text-[11px] text-slate-500 dark:text-slate-400 mb-4">
        Change your license level or exam date any time without using a license switch. Progress is kept per subject.
      </p>

      <div role="radiogroup" aria-label="Driver's License level" className="grid gap-2 sm:grid-cols-2">
        {DL_LEVELS.map((value) => {
          const on = level === value;
          return (
            <button
              key={value}
              type="button"
              role="radio"
              aria-checked={on}
              disabled={saving}
              onClick={() => {
                setLevel(value);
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
                <span className="text-xs font-bold text-slate-800 dark:text-slate-100">{DL_EXAM.levels[value].name}</span>
                {on && <span className="text-[10px] font-semibold text-blue-600 dark:text-blue-400 shrink-0">Selected</span>}
              </span>
              <span className="block text-[10px] text-slate-400 mt-0.5">
                {dlSubjects(value).join(', ')} · {dlItems(value)} items
              </span>
            </button>
          );
        })}
      </div>
      <p className="text-[10px] text-slate-400 mt-2">{DL_ESTIMATE_NOTE}</p>

      <div className="mt-5">
        <DlExamDate
          id="settings-dl-exam"
          value={exam}
          onChange={(v) => {
            setExam(v);
            setSaved(false);
            setError(null);
          }}
        />
      </div>

      <div className="mt-4 flex items-center gap-3">
        <Button type="button" variant="accent" size="sm" disabled={!dirty || !examOk || saving} onClick={() => void save()}>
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
