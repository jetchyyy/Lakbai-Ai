import React, { useState } from 'react';
import { GraduationCap } from 'lucide-react';
import { Button } from '../common/Button';
import { Card } from '../common/Card';
import { api, ApiError } from '../../lib/api';
import { useSession } from '../../lib/auth';
import { formatSwitchDate, groupTracks, nextSwitchDate } from '../../lib/licenses';
import { useProfile, DEFAULT_DAILY_QUESTIONS, type Profile } from '../../lib/profile';
import { toApiProfile } from '../../lib/sync';
import { useTrack, useTracks, type TrackId } from '../../lib/tracks';
import { cn } from '../../lib/utils';

/**
 * Settings card for switching between licenses (Accounting / Nursing).
 * Progress is kept per license, and switching is limited to once every 30 days.
 * Staff (admin/viewer) can switch any time, for testing; the database exempts them too.
 */
export const TrackSetting: React.FC = () => {
  const { profile, setProfile } = useProfile();
  const tracks = useTracks();
  const current = useTrack();
  const { session } = useSession();
  const isStaff = session?.role === 'admin' || session?.role === 'viewer';
  const [pendingId, setPendingId] = useState<TrackId | null>(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (tracks.length < 2) return null;

  const groups = groupTracks(tracks);
  const unlockDate = isStaff ? null : nextSwitchDate(profile?.trackChangedAt);
  const locked = unlockDate !== null;
  const pendingTrack = pendingId ? tracks.find((t) => t.id === pendingId) ?? null : null;

  const requestSwitch = (id: TrackId) => {
    if (id === current.id || saving || locked) return;
    setPendingId(id);
    setError(null);
  };

  const confirmSwitch = async (id: TrackId) => {
    if (id === current.id || saving) return;
    const next: Profile = {
      status: profile?.status ?? 'first-taker',
      dailyQuestions: profile?.dailyQuestions ?? DEFAULT_DAILY_QUESTIONS,
      ...profile,
      track: id,
      // focus subjects, exam date, and LET major belong to the old track
      focusSubjects: [],
      targetExam: undefined,
      letMajor: null,
    };
    setSaving(true);
    setError(null);
    try {
      await api('/api/profile', { method: 'PUT', body: toApiProfile(next) });
      setProfile({ ...next, trackChangedAt: new Date().toISOString() });
      setPendingId(null);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Could not switch right now. Check your connection and try again.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <Card className="p-6">
      <h3 className="font-display font-bold text-base text-slate-800 dark:text-slate-100 mb-1 flex items-center gap-2">
        <GraduationCap className="w-5 h-5 text-blue-600" />
        What you&rsquo;re reviewing for
      </h3>
      <p className="text-[11px] text-slate-500 dark:text-slate-400 mb-4">
        {isStaff
          ? 'Staff account: you can switch licenses any time for testing. Your progress in each license is kept.'
          : locked
            ? `You can switch again on ${formatSwitchDate(unlockDate)}.`
            : 'You can switch once every 30 days. Your progress in each license is kept.'}
      </p>
      <div role="radiogroup" aria-label="License" className="space-y-4">
        {groups.map((group) => (
          <div key={group.id} role="group" aria-labelledby={`settings-license-group-${group.id}`}>
            <p
              id={`settings-license-group-${group.id}`}
              className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-2"
            >
              {group.label}
            </p>
            <div className="grid gap-2 sm:grid-cols-2">
              {group.tracks.map((t) => {
                const on = t.id === current.id;
                const selected = t.id === pendingId;
                const disabled = saving || (locked && !on);
                return (
                  <button
                    key={t.id}
                    type="button"
                    role="radio"
                    aria-checked={on}
                    disabled={disabled}
                    onClick={() => requestSwitch(t.id)}
                    className={cn(
                      'text-left rounded-xl border-2 px-3.5 py-2.5 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed',
                      on
                        ? 'border-blue-500 bg-blue-50 dark:bg-blue-950/30'
                        : selected
                          ? 'border-amber-400 bg-amber-50/50 dark:bg-amber-950/20'
                          : 'border-slate-200 dark:border-slate-800 hover:border-blue-300 dark:hover:border-blue-800',
                    )}
                  >
                    <span className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-slate-800 dark:text-slate-100">
                        {t.id === 'cpa' ? 'CPA Licensure Exam' : t.name}
                      </span>
                      {on && (
                        <span className="text-[10px] font-semibold text-blue-600 dark:text-blue-400 shrink-0">Active</span>
                      )}
                    </span>
                    <span className="block text-[10px] text-slate-400 mt-0.5">{t.short}</span>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {pendingTrack && (
        <div
          role="region"
          aria-label="Confirm license switch"
          className="mt-4 rounded-xl border border-amber-200 dark:border-amber-900/60 bg-amber-50/70 dark:bg-amber-950/30 p-3.5"
        >
          <p className="text-xs font-medium text-slate-800 dark:text-slate-100">
            Switch to {pendingTrack.id === 'cpa' ? 'CPA Licensure Exam' : pendingTrack.name}?
            {isStaff ? '' : ' You won\u2019t be able to switch again for 30 days.'}
          </p>
          <div className="mt-3 flex items-center gap-2">
            <Button type="button" variant="accent" size="sm" disabled={saving} onClick={() => void confirmSwitch(pendingTrack.id)}>
              {saving ? 'Switching…' : 'Switch'}
            </Button>
            <Button type="button" variant="ghost" size="sm" disabled={saving} onClick={() => setPendingId(null)}>
              Cancel
            </Button>
          </div>
        </div>
      )}

      {error && <p role="alert" className="text-xs text-red-600 dark:text-red-400 mt-3">{error}</p>}
    </Card>
  );
};
