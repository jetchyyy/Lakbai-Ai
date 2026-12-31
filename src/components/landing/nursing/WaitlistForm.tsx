import React, { useId, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { api } from '../../../lib/api';
import { cn } from '../../../lib/utils';
import { inputClass } from '../../auth/styles';
import {
  formatWaitlistError,
  validateWaitlistForm,
  WAITLIST_LIMITS,
  type WaitlistField,
  type WaitlistFormValues,
} from './waitlistValidation';
import { WAITLIST_EXAM_MONTHS, type WaitlistLicense } from '../../../shared/waitlist';

type SubmitState = 'idle' | 'sending' | 'success' | 'error';

const INITIAL_VALUES: WaitlistFormValues = {
  name: '',
  email: '',
  school: '',
  examMonth: '',
};

const LICENSE_COPY: Record<
  WaitlistLicense | 'phle',
  {
    name: string;
    short: string;
    schoolPlaceholder: string;
  }
> = {
  nursing: {
    name: 'Nursing',
    short: 'NLE',
    schoolPlaceholder: 'e.g. UST, UP Manila',
  },
  let: {
    name: 'LET',
    short: 'LET',
    schoolPlaceholder: 'e.g. PNU, UP Diliman',
  },
  civil: {
    name: 'Civil Engineering',
    short: 'CELE',
    schoolPlaceholder: 'e.g. Mapúa, UP Diliman',
  },
  ree: {
    name: 'Electrical Engineer',
    short: 'REE exam',
    schoolPlaceholder: 'e.g. BatStateU, TUP Manila',
  },
  rme: {
    name: 'Master Electrician',
    short: 'RME exam',
    schoolPlaceholder: 'e.g. TUP Manila, your company',
  },
  mech: {
    name: 'Mechanical Engineer',
    short: 'ME exam',
    schoolPlaceholder: 'e.g. Mapúa, MSU-IIT',
  },
  phle: {
    name: 'Pharmacist Licensure Exam',
    short: 'PhLE',
    schoolPlaceholder: 'e.g. UP Manila, UST',
  },
  pmle: {
    name: 'Psychometricians Licensure Exam',
    short: 'PmLE',
    schoolPlaceholder: 'e.g. UP Diliman, DLSU',
  },
  dl: {
    name: "Driver's License",
    short: 'LTO Exam',
    schoolPlaceholder: 'e.g. your driving school',
  },
  crim: {
    name: 'Criminology',
    short: 'CLE',
    schoolPlaceholder: 'e.g. PCCR, University of Baguio',
  },
  mtle: {
    name: 'Medical Technology',
    short: 'MTLE',
    schoolPlaceholder: 'e.g. UST, FEU-NRMF',
  },
  cse: {
    name: 'Civil Service Exam',
    short: 'CSE',
    schoolPlaceholder: 'e.g. UP Diliman, or your agency',
  },
};

/** Waitlist sign-up form for upcoming reviewers (Nursing, LET, Civil, Electrical, Mechanical, Pharmacy, Psychometrician). */
export const WaitlistForm: React.FC<{ license?: WaitlistLicense | 'phle' }> = ({ license = 'nursing' }) => {
  const copy = LICENSE_COPY[license];
  // Fixed sittings to pick from; a free month input otherwise.
  const examMonths = WAITLIST_EXAM_MONTHS[license as WaitlistLicense];
  const baseId = useId();
  const [values, setValues] = useState<WaitlistFormValues>(INITIAL_VALUES);
  const [status, setStatus] = useState<SubmitState>('idle');
  const [error, setError] = useState<string | null>(null);
  const [errorField, setErrorField] = useState<WaitlistField | null>(null);
  const [confirmedEmail, setConfirmedEmail] = useState('');

  const nameId = `${baseId}-name`;
  const emailId = `${baseId}-email`;
  const schoolId = `${baseId}-school`;
  const monthId = `${baseId}-exam-month`;

  const updateField = (field: WaitlistField) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const next = e.target.value;
    setValues((prev) => ({ ...prev, [field]: next }));
    if (error) {
      setError(null);
      setErrorField(null);
      if (status === 'error') setStatus('idle');
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === 'sending') return;

    const result = validateWaitlistForm(values, license as WaitlistLicense);
    if (!result.ok) {
      setStatus('error');
      setError(result.error);
      setErrorField(result.field);
      return;
    }

    setStatus('sending');
    setError(null);
    setErrorField(null);

    try {
      await api<{ ok: true }>('/api/waitlist', { body: result.body });
      setConfirmedEmail(result.body.email);
      setStatus('success');
    } catch (err) {
      setStatus('error');
      setError(formatWaitlistError(err));
    }
  };

  if (status === 'success') {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-2xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200/80 dark:border-slate-800 p-6 sm:p-8 text-center space-y-3"
      >
        <span className="w-12 h-12 rounded-full bg-green-600 dark:bg-green-500 inline-flex items-center justify-center">
          <Check className="w-6 h-6 text-white" strokeWidth={3} aria-hidden="true" />
        </span>
        <h3 className="font-display font-bold text-2xl text-slate-900 dark:text-slate-50">
          You&apos;re on the list
        </h3>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-md mx-auto leading-relaxed">
          We&apos;ll email{' '}
          <span className="font-semibold text-slate-900 dark:text-slate-100 break-all">{confirmedEmail}</span> when it
          opens.
        </p>
        <p className="pt-2 text-xs text-slate-500 dark:text-slate-400">
          Curious what our live reviewer looks like?{' '}
          <Link
            to="/cpa"
            className="font-semibold text-blue-600 dark:text-blue-400 underline underline-offset-2 hover:text-blue-700 dark:hover:text-blue-300"
          >
            Take a look at CEEPA
          </Link>
          .
        </p>
      </div>
    );
  }

  const sending = status === 'sending';
  const fieldClass = (field: WaitlistField, extra?: string) =>
    cn(
      inputClass,
      'min-w-0 max-w-full bg-white dark:bg-slate-950',
      errorField === field && 'border-red-500 dark:border-red-500 focus:ring-red-500',
      extra,
    );

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div>
        <label htmlFor={nameId} className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1.5">
          Full name
        </label>
        <input
          id={nameId}
          name="name"
          type="text"
          autoComplete="name"
          required
          minLength={WAITLIST_LIMITS.nameMin}
          maxLength={WAITLIST_LIMITS.nameMax}
          value={values.name}
          onChange={updateField('name')}
          disabled={sending}
          aria-invalid={errorField === 'name' || undefined}
          placeholder="Maria Clara Santos"
          className={fieldClass('name')}
        />
      </div>

      <div>
        <label htmlFor={emailId} className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1.5">
          Email
        </label>
        <input
          id={emailId}
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          required
          maxLength={WAITLIST_LIMITS.emailMax}
          value={values.email}
          onChange={updateField('email')}
          disabled={sending}
          aria-invalid={errorField === 'email' || undefined}
          placeholder="you@example.com"
          className={fieldClass('email')}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="min-w-0">
          <label htmlFor={schoolId} className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1.5">
            School <span className="font-normal text-slate-400 dark:text-slate-500">(optional)</span>
          </label>
          <input
            id={schoolId}
            name="school"
            type="text"
            autoComplete="organization"
            maxLength={WAITLIST_LIMITS.schoolMax}
            value={values.school}
            onChange={updateField('school')}
            disabled={sending}
            aria-invalid={errorField === 'school' || undefined}
            placeholder={copy.schoolPlaceholder}
            className={fieldClass('school')}
          />
        </div>

        <div className="min-w-0">
          <label htmlFor={monthId} className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1.5">
            When do you plan to take the {copy.short}?{' '}
            <span className="font-normal text-slate-400 dark:text-slate-500">(optional)</span>
          </label>
          {examMonths ? (
            <select
              id={monthId}
              name="examMonth"
              value={values.examMonth}
              onChange={updateField('examMonth')}
              disabled={sending}
              aria-invalid={errorField === 'examMonth' || undefined}
              className={fieldClass('examMonth', '[color-scheme:light] dark:[color-scheme:dark]')}
            >
              <option value="">Not sure yet</option>
              {examMonths.map((m) => (
                <option key={m.value} value={m.value}>
                  {m.label}
                </option>
              ))}
            </select>
          ) : (
            <input
              id={monthId}
              name="examMonth"
              type="month"
              value={values.examMonth}
              onChange={updateField('examMonth')}
              disabled={sending}
              aria-invalid={errorField === 'examMonth' || undefined}
              placeholder="YYYY-MM"
              className={fieldClass('examMonth', '[color-scheme:light] dark:[color-scheme:dark]')}
            />
          )}
        </div>
      </div>

      {error && (
        <div
          role="alert"
          className="rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900/60 px-4 py-3 text-sm text-red-700 dark:text-red-300"
        >
          {error}
        </div>
      )}

      <div className="pt-1">
        <button
          type="submit"
          disabled={sending}
          className="group w-full sm:w-auto inline-flex items-center justify-center h-12 px-6 rounded-xl bg-blue-500 hover:bg-blue-400 text-slate-900 text-base font-semibold active:scale-[0.97] transition disabled:opacity-60 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-900"
        >
          {sending ? 'Joining…' : 'Join the waitlist'}
          {!sending && (
            <ArrowRight className="w-4 h-4 ml-2 transition-transform duration-200 group-hover:translate-x-1" />
          )}
        </button>

        <p className="mt-3 text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
          We&apos;ll only use this to tell you when the {copy.name} reviewer opens. Read our{' '}
          <Link
            to="/privacy"
            className="font-medium text-slate-700 dark:text-slate-300 underline underline-offset-2 hover:text-blue-600 dark:hover:text-blue-400"
          >
            Data Privacy Policy
          </Link>
          .
        </p>
      </div>
    </form>
  );
};
