import React, { useEffect, useState } from 'react';
import { Check, Landmark } from 'lucide-react';
import { Button } from '../common/Button';
import { Card } from '../common/Card';
import { api, ApiError } from '../../lib/api';
import { CSE_ESTIMATE_NOTE, CSE_EXAM, cseItems, cseLevelOf, cseSubjects } from '../../lib/civilService';
import { DEFAULT_DAILY_QUESTIONS, useProfile, type Profile } from '../../lib/profile';
import { toApiProfile } from '../../lib/sync';
import { useTrack } from '../../lib/tracks';
import { cn } from '../../lib/utils';
import { CSE_LEVELS, type CseLevel } from '../../shared/sync-keys';

/**
 * Settings card for Civil Service users to switch between Professional and Subprofessional.
 * Allowed any time and does not count as a license switch.
 */
export const CseLevelSetting: React.FC = () => {
  const { profile, setProfile } = useProfile();
  const current = useTrack();
  const savedLevel = cseLevelOf(profile?.cseLevel);
  const [level, setLevel] = useState<CseLevel>(savedLevel);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => setLevel(savedLevel), [savedLevel]);

  if (current.id !== 'cse') return null;

  const dirty = level !== savedLevel;

  const save = async () => {
    if (!dirty || saving) return;
    const subjects = cseSubjects(level);
    const next: Profile = {
      status: profile?.status ?? 'first-taker',
      dailyQuestions: profile?.dailyQuestions ?? DEFAULT_DAILY_QUESTIONS,
      ...profile,
      focusSubjects: (profile?.focusSubjects ?? []).filter((s) => subjects.includes(s)),
      track: 'cse',
      cseLevel: level,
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
        <Landmark className="w-5 h-5 text-blue-600" />
        Your Civil Service level
      </h3>
      <p className="text-[11px] text-slate-500 dark:text-slate-400 mb-4">
        Change your level any time without using a license switch. Progress is kept per subject and per level.
      </p>

      <div role="radiogroup" aria-label="Civil Service level" className="grid gap-2 sm:grid-cols-2">
        {CSE_LEVELS.map((value) => {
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
                <span className="text-xs font-bold text-slate-800 dark:text-slate-100">{CSE_EXAM.levels[value].name}</span>
                {on && <span className="text-[10px] font-semibold text-blue-600 dark:text-blue-400 shrink-0">Selected</span>}
              </span>
              <span className="block text-[10px] text-slate-400 mt-0.5">
                {cseSubjects(value).join(', ')} · {cseItems(value)} items
              </span>
            </button>
          );
        })}
      </div>
      <p className="text-[10px] text-slate-400 mt-2">{CSE_ESTIMATE_NOTE}</p>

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
