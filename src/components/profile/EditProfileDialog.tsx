import React, { useMemo, useState } from 'react';
import { X } from 'lucide-react';
import { Button } from '../common/Button';
import { DlExamDate } from '../common/DlExamDate';
import { isValidDlDate } from '../../lib/driversLicense';
import { inputClass } from '../auth/styles';
import { api, ApiError } from '../../lib/api';
import { useSession } from '../../lib/auth';
import { DEFAULT_DAILY_QUESTIONS, nextCriminologySittings, nextCseSittings, nextEngineeringSittings, nextLetSittings, nextMedtechSittings, nextMonths, nextPharmacySittings, nextPsychometricianSittings, nextSittings, useProfile, type Profile, type ReviewerStatus } from '../../lib/profile';
import { toApiProfile } from '../../lib/sync';
import { useTrack } from '../../lib/tracks';
import { isCriminologyTrack, isEngineeringTrack, isGovernmentTrack, isMedtechTrack, isNursingTrack, isPharmacyTrack, isPsychologyTrack, isTeachingTrack, isDrivingTrack } from '../../shared/sync-keys';

const label = 'block text-xs font-bold text-slate-700 dark:text-slate-200 mb-1.5';

/** Edit name, reviewer status and target exam. The license is changed in Settings (30-day rule). */
export const EditProfileDialog: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const { session, setName } = useSession();
  const { profile, setProfile } = useProfile();
  const track = useTrack();
  const nursing = isNursingTrack(track.id);
  const pharmacy = isPharmacyTrack(track.id);
  const psychology = isPsychologyTrack(track.id);
  const medtech = isMedtechTrack(track.id);
  const criminology = isCriminologyTrack(track.id);
  const teaching = isTeachingTrack(track.id);
  const engineering = isEngineeringTrack(track.id);
  const government = isGovernmentTrack(track.id);
  const driving = isDrivingTrack(track.id);

  const [firstName, setFirstName] = useState(session?.name ?? '');
  const [status, setStatus] = useState<ReviewerStatus>(driving && profile?.status === 'student' ? 'first-taker' : (profile?.status ?? 'first-taker'));
  const [yearLevel, setYearLevel] = useState<number | undefined>(profile?.yearLevel);
  const [targetExam, setTargetExam] = useState(() => {
    const saved = profile?.targetExam ?? 'unsure';
    // Driver's License: a date that has passed (or an old sitting month) becomes "Not booked yet".
    return driving && saved !== 'unsure' && !isValidDlDate(saved) ? 'unsure' : saved;
  });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const exams = useMemo(() => {
    const list =
      track.id === 'cpa'
        ? nextSittings()
        : teaching
          ? nextLetSittings()
          : government
            ? nextCseSittings()
          : engineering
            ? nextEngineeringSittings(track.id)
            : pharmacy
              ? nextPharmacySittings()
              : psychology
                ? nextPsychometricianSittings()
              : medtech
                ? nextMedtechSittings()
              : criminology
                ? nextCriminologySittings()
              : nursing
                ? nextMonths(new Date(), 12)
                : nextMonths();
    const options = [...list, { value: 'later', label: 'Later than that' }, { value: 'unsure', label: 'Not sure yet' }];
    // Keep a saved date that's no longer in the list (e.g. this month's exam).
    if (profile?.targetExam && !options.some((o) => o.value === profile.targetExam)) {
      options.unshift({ value: profile.targetExam, label: profile.targetExam });
    }
    return options;
  }, [track.id, teaching, government, engineering, pharmacy, psychology, medtech, criminology, nursing, profile?.targetExam]);

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    const name = firstName.trim();
    if (!name) {
      setError('Enter your first name.');
      return;
    }
    const next: Profile = {
      dailyQuestions: DEFAULT_DAILY_QUESTIONS,
      focusSubjects: [],
      ...profile,
      track: track.id,
      status,
      yearLevel: status === 'student' ? yearLevel : undefined,
      targetExam,
    };
    setSaving(true);
    setError(null);
    try {
      await api('/api/profile', { method: 'PUT', body: toApiProfile(next, name) });
      setProfile(next);
      setName(name.split(' ')[0]);
      onClose();
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Could not save right now. Check your connection and try again.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center p-0 sm:p-4">
      <div className="absolute inset-0 bg-slate-950/50" onClick={() => !saving && onClose()} aria-hidden />
      <form
        role="dialog"
        aria-modal="true"
        aria-labelledby="edit-profile-title"
        onSubmit={save}
        className="relative w-full sm:max-w-md rounded-t-3xl sm:rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl p-6 pb-[calc(1.5rem+env(safe-area-inset-bottom))] space-y-4"
      >
        <div className="flex items-start justify-between gap-3">
          <h2 id="edit-profile-title" className="font-display font-bold text-lg text-slate-900 dark:text-slate-50">Edit profile</h2>
          <button
            type="button"
            onClick={() => !saving && onClose()}
            aria-label="Close"
            className="p-1.5 -mr-1.5 -mt-1 rounded-xl text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div>
          <label htmlFor="ep-name" className={label}>First name</label>
          <input id="ep-name" className={inputClass} value={firstName} maxLength={60} autoComplete="given-name" onChange={(e) => setFirstName(e.target.value)} />
        </div>

        <div>
          <label htmlFor="ep-status" className={label}>Where you are</label>
          <select id="ep-status" className={inputClass} value={status} onChange={(e) => setStatus(e.target.value as ReviewerStatus)}>
            {!driving && <option value="student">{nursing ? 'Nursing student' : pharmacy ? 'Pharmacy student' : psychology ? 'Psychology student' : medtech ? 'MedTech student' : criminology ? 'Criminology student' : teaching ? 'Education student' : engineering ? 'Engineering student' : government ? 'College student' : 'BSA student'}</option>}
            <option value="first-taker">First-time taker</option>
            <option value="retaker">Retaker</option>
            <option value="working">Working while reviewing</option>
          </select>
        </div>

        {status === 'student' && (
          <div>
            <label htmlFor="ep-year" className={label}>Year level</label>
            <select id="ep-year" className={inputClass} value={yearLevel ?? ''} onChange={(e) => setYearLevel(e.target.value ? Number(e.target.value) : undefined)}>
              <option value="">Choose</option>
              {[1, 2, 3, 4, 5].map((y) => (
                <option key={y} value={y}>{['1st', '2nd', '3rd', '4th', '5th'][y - 1]} year</option>
              ))}
            </select>
          </div>
        )}

        {driving ? (
          <DlExamDate id="ep-exam" value={targetExam} onChange={setTargetExam} />
        ) : (
          <div>
            <label htmlFor="ep-exam" className={label}>When you&rsquo;re taking the {track.short}</label>
            <select id="ep-exam" className={inputClass} value={targetExam} onChange={(e) => setTargetExam(e.target.value)}>
              {exams.map((o) => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </select>
          </div>
        )}

        <p className="text-xs text-slate-500 dark:text-slate-400">To change your license, go to Settings.</p>
        {error && <p role="alert" className="text-sm text-red-600 dark:text-red-400">{error}</p>}

        <div className="flex gap-2 justify-end">
          <Button type="button" variant="ghost" onClick={onClose} disabled={saving}>Cancel</Button>
          <Button type="submit" disabled={saving}>{saving ? 'Saving…' : 'Save'}</Button>
        </div>
      </form>
    </div>
  );
};

export default EditProfileDialog;
