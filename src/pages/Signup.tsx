import React, { useEffect, useMemo, useState } from 'react';
import { TurnstileNote, useTurnstile } from '../components/auth/useTurnstile';
import { Link, Navigate, useNavigate, useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  BookCheck,
  BookOpen,
  Brain,
  Fingerprint,
  Car,
  Briefcase,
  Calculator,
  CalendarCheck,
  CalendarClock,
  CalendarDays,
  Check,
  Dumbbell,
  Flame,
  FlaskConical,
  Gift,
  Globe,
  GraduationCap,
  HelpCircle,
  Languages,
  Laptop,
  Leaf,
  Palette,
  Percent,
  Receipt,
  Rocket,
  RotateCcw,
  Scale,
  Sprout,
  Utensils,
  Wrench,
  Zap,
  type LucideIcon, Stethoscope, HardHat, PlugZap, Cog, Pill,
  Landmark,
} from 'lucide-react';
import { AuthShell } from '../components/auth/AuthShell';
import { EMAIL_RE, inputClass } from '../components/auth/styles';
import { Button } from '../components/common/Button';
import { Ody } from '../components/common/Ody';
import { Laurel } from '../components/common/Greek';
import { authErrorText, friendlyAuthError, useSession } from '../lib/auth';
import { api } from '../lib/api';
import { PENDING_PROFILE_KEY, toApiProfile } from '../lib/sync';
import { GoogleSignIn } from '../components/auth/GoogleButton';
import { EmailCodeForm } from '../components/auth/EmailCodeForm';
import { TermsConsent } from '../components/auth/TermsConsent';
import { nextCriminologySittings, nextCseSittings, nextEngineeringSittings, nextLetSittings, nextMedtechSittings, nextMonths, nextPharmacySittings, nextPsychometricianSittings, nextSittings, type Profile, type ReviewerStatus } from '../lib/profile';
import { groupTracks } from '../lib/licenses';
import { letMajors, subjectsOf, trackForProfile, trackOf, tracksFor, useTracks, type Track, type TrackId } from '../lib/tracks';
import { cn } from '../lib/utils';
import { REF_CODE_RE, clearRefCode, normalizeRefCode, readRefCode, saveRefCode } from '../lib/referral';
import { CSE_LEVELS, isCriminologyTrack, isEngineeringTrack, isGovernmentTrack, isMedtechTrack, isNonAccountingTrack, isNursingTrack, isPharmacyTrack, isPsychologyTrack, isTeachingTrack, DL_LEVELS, isDrivingTrack, type CseLevel, type DlLevel, type Features } from '../shared/sync-keys';
import { CSE_EXAM, cseItems } from '../lib/civilService';
import { DL_EXAM, dlItems } from '../lib/driversLicense';
import { DlExamDate } from '../components/common/DlExamDate';
import type { SubjectCode } from '../types';

const EXPO = [0.16, 1, 0.3, 1] as const;

type Option<T> = { value: T; label: string; hint?: string; icon?: LucideIcon };

const TRACK_ICONS: Record<TrackId, LucideIcon> = { cpa: Scale, ctt: Percent, ctb: Receipt, cb: BookCheck, cat: Calculator, nle: Stethoscope, nclex: Stethoscope, phle: Pill, pmle: Brain, mtle: FlaskConical, crim: Fingerprint, dl: Car, let: GraduationCap, civil: HardHat, ree: Zap, rme: PlugZap, mech: Cog, cse: Landmark };
const toTrackOption = (t: Track): Option<TrackId> => ({
  value: t.id,
  label: t.id === 'cpa' ? 'CPA Licensure Exam (CPALE)' : `${t.name} (${t.short})`,
  hint: t.issuer,
  icon: TRACK_ICONS[t.id],
});

// Driver's License has no college students: the LTO exam is open to anyone 17 and up.
const statusOptionsFor = (trackId: TrackId): Option<ReviewerStatus>[] => isDrivingTrack(trackId) ? [
  { value: 'first-taker', label: 'First-time applicant', hint: 'Getting my first license', icon: Rocket },
  { value: 'retaker', label: 'Retaker', hint: 'Going for it again', icon: RotateCcw },
  { value: 'working', label: 'Working while reviewing', hint: 'Studying around a job', icon: Briefcase },
] : [
  {
    value: 'student',
    label: isNursingTrack(trackId)
      ? 'Nursing student'
      : isPharmacyTrack(trackId)
        ? 'Pharmacy student'
        : isPsychologyTrack(trackId)
          ? 'Psychology student'
        : isMedtechTrack(trackId)
          ? 'MedTech student'
        : isCriminologyTrack(trackId)
          ? 'Criminology student'
        : isTeachingTrack(trackId)
          ? 'Education student'
          : isEngineeringTrack(trackId)
            ? 'Engineering student'
            : isGovernmentTrack(trackId)
              ? 'College student'
              : 'BSA student',
    hint: 'Still in college',
    icon: GraduationCap,
  },
  { value: 'first-taker', label: 'First-time taker', hint: 'Graduated, reviewing now', icon: Rocket },
  { value: 'retaker', label: 'Retaker', hint: 'Going for it again', icon: RotateCcw },
  { value: 'working', label: 'Working while reviewing', hint: 'Studying around a job', icon: Briefcase },
];

type LetLevel = 'elementary' | 'secondary';

const LET_LEVELS: Option<LetLevel>[] = [
  { value: 'elementary', label: 'Elementary (BEEd)', hint: 'General Education and Professional Education', icon: BookOpen },
  { value: 'secondary', label: 'Secondary (BSEd)', hint: 'Plus your major', icon: GraduationCap },
];

const LET_MAJOR_ICONS: Record<string, LucideIcon> = {
  LENG: BookOpen,
  LFIL: Languages,
  LMAT: Calculator,
  LSCI: FlaskConical,
  LSOC: Globe,
  LVAL: Scale,
  LPED: Dumbbell,
  LCAR: Palette,
  LAFA: Sprout,
  LHE: Utensils,
  LIA: Wrench,
  LICT: Laptop,
  LTVT: Briefcase,
};

const CSE_LEVEL_OPTIONS: Option<CseLevel>[] = CSE_LEVELS.map((value) => ({
  value,
  label: CSE_EXAM.levels[value].name,
  hint: `${value === 'prof' ? 'With Analytical Ability' : 'With Clerical Ability'} · ${cseItems(value)} items`,
  icon: value === 'prof' ? Landmark : BookOpen,
}));

const DL_LEVEL_OPTIONS: Option<DlLevel>[] = DL_LEVELS.map((value) => ({
  value,
  label: DL_EXAM.levels[value].name,
  hint: `${value === 'pro' ? 'For-hire driving, with Professional Driving' : 'Private driving'} · ${dlItems(value)} items`,
  icon: value === 'pro' ? Briefcase : Car,
}));

const YEARS: Option<number>[] = [1, 2, 3, 4, 5].map((y) => ({
  value: y,
  label: ['1st', '2nd', '3rd', '4th', '5th'][y - 1] + ' year',
}));

const GOALS: Option<number>[] = [
  { value: 10, label: 'Casual', hint: '10 questions a day', icon: Leaf },
  { value: 20, label: 'Regular', hint: '20 questions a day', icon: Zap },
  { value: 30, label: 'Serious', hint: '30 questions a day', icon: Flame },
  { value: 50, label: 'Intense', hint: '50 questions a day', icon: Rocket },
];

type StepId = 'track' | 'level' | 'major' | 'status' | 'year' | 'exam' | 'subjects' | 'goal' | 'account' | 'agree' | 'done';

interface Answers {
  track?: TrackId;
  letLevel?: LetLevel;
  letMajor?: SubjectCode | null;
  cseLevel?: CseLevel;
  dlLevel?: DlLevel;
  status?: ReviewerStatus;
  yearLevel?: number;
  targetExam?: string;
  focusSubjects: SubjectCode[];
  dailyQuestions?: number;
}

/**
 * Guided onboarding. `signup` (default): the questions, then create an account.
 * `complete`: for someone already signed in who hasn't answered them yet (a new
 * Google account), the same questions, then agree to the Terms.
 */
export const Signup: React.FC<{ mode?: 'signup' | 'complete' }> = ({ mode = 'signup' }) => {
  const navigate = useNavigate();
  const { status, refresh, session } = useSession();
  const completing = mode === 'complete';
  const [agreed, setAgreed] = useState(false);
  const [busy, setBusy] = useState(false);
  const ts = useTurnstile();
  /** True once sign-up succeeds, so the "signed in" redirect doesn't skip the done screen. */
  const [created, setCreated] = useState(false);
  /** The account exists but its email isn't confirmed yet. */
  const [needsConfirm, setNeedsConfirm] = useState(false);

  const [answers, setAnswers] = useState<Answers>({ focusSubjects: [] });
  const [stepIndex, setStepIndex] = useState(0);
  const [dir, setDir] = useState(1);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);

  // Invite code from the link (?ref= or /r/CODE, which saves it), editable on the account step.
  const [params] = useSearchParams();
  const [refCode, setRefCode] = useState(() => {
    const fromUrl = params.get('ref');
    if (fromUrl && REF_CODE_RE.test(fromUrl)) saveRefCode(fromUrl);
    return readRefCode() ?? '';
  });
  const [showRefField, setShowRefField] = useState(false);
  const [inviter, setInviter] = useState<string | null>(null);
  const [lookup, setLookup] = useState<'checking' | 'missing' | null>(null);
  useEffect(() => {
    setInviter(null);
    if (!REF_CODE_RE.test(refCode)) return setLookup(null);
    setLookup('checking');
    const t = window.setTimeout(() => {
      api<{ name: string | null }>(`/api/referrals/inviter?code=${encodeURIComponent(refCode)}`)
        .then((r) => { setInviter(r.name); setLookup(r.name ? null : 'missing'); })
        .catch(() => setLookup(null));
    }, 400);
    return () => window.clearTimeout(t);
  }, [refCode]);

  const signedInTracks = useTracks();
  const [publicFeatures, setPublicFeatures] = useState<Features | null>(null);
  useEffect(() => {
    if (completing) return;
    let active = true;
    api<Features>('/api/features')
      .then((f) => {
        if (active) setPublicFeatures(f);
      })
      .catch(() => undefined);
    return () => {
      active = false;
    };
  }, [completing]);

  const availableTracks = useMemo(
    () => (completing ? signedInTracks : tracksFor(publicFeatures)),
    [completing, publicFeatures, signedInTracks],
  );
  const licenseGroups = useMemo(() => groupTracks(availableTracks), [availableTracks]);
  const hasExtraTracks = availableTracks.some((t) => isNonAccountingTrack(t.id));

  // /signup?license=nle (from the Nursing page) preselects that license once it's available.
  const wantedLicense = params.get('license');
  useEffect(() => {
    if (!wantedLicense || answers.track) return;
    if (availableTracks.some((t) => t.id === wantedLicense)) {
      setAnswers((a) => (a.track ? a : { ...a, track: wantedLicense as TrackId }));
    }
  }, [wantedLicense, availableTracks, answers.track]);

  // Civil Service: the subtests asked about follow the chosen level. Memoized: the steps depend on it.
  const track = useMemo(() => {
    const t = trackOf(answers.track);
    return t.id === 'cse' || t.id === 'dl' ? trackForProfile(t, null, answers.cseLevel, answers.dlLevel) : t;
  }, [answers.track, answers.cseLevel, answers.dlLevel]);
  const isCse = track.id === 'cse';
  const isDl = track.id === 'dl';
  const isLet = isTeachingTrack(track.id);
  const majorOptions = useMemo<Option<SubjectCode>[]>(
    () =>
      letMajors().map((m) => ({
        value: m.code as SubjectCode,
        label: m.name,
        icon: LET_MAJOR_ICONS[m.code] ?? BookOpen,
      })),
    [],
  );

  // The track question only appears when more than one license is available. Students get the year
  // question; everyone else gets the exam date question. LET picks level (+ major for Secondary) and skips focus subjects.
  const steps: StepId[] = useMemo(
    () => [
      ...(availableTracks.length > 1 ? (['track'] as StepId[]) : []),
      ...(isLet || isCse || isDl ? (['level'] as StepId[]) : []),
      ...(isLet && answers.letLevel === 'secondary' ? (['major'] as StepId[]) : []),
      'status',
      answers.status === 'student' ? 'year' : 'exam',
      ...(!isLet && track.subjects.length > 1 ? (['subjects'] as StepId[]) : []),
      'goal',
      completing ? 'agree' : 'account',
      'done',
    ],
    [answers.letLevel, answers.status, availableTracks.length, completing, isCse, isDl, isLet, track],
  );
  const step = steps[stepIndex];
  const questionCount = steps.length - 1; // "done" is not a question

  // CPALE: May/October; LET & Civil: March/September; electrical: April/September; mechanical: February/August; pharmacy: April/October; psychometrician: August; criminology: February/August; NLE/NCLEX: next 12 months; certifications: next 3 months.
  const sittings = useMemo(
    () => {
      if (track.id === 'dl') return []; // no sittings: the person picks a date
      if (track.id === 'cpa') return nextSittings();
      if (isLet) return nextLetSittings();
      if (isEngineeringTrack(track.id)) return nextEngineeringSittings(track.id);
      if (isPharmacyTrack(track.id)) return nextPharmacySittings();
      if (isPsychologyTrack(track.id)) return nextPsychometricianSittings();
      if (isMedtechTrack(track.id)) return nextMedtechSittings();
      if (isCriminologyTrack(track.id)) return nextCriminologySittings();
      if (isCse) return nextCseSittings();
      return isNursingTrack(track.id) ? nextMonths(new Date(), 12) : nextMonths();
    },
    [isCse, isLet, track],
  );
  const EXAMS: Option<string>[] = [
    ...sittings.map((s, i) => ({ value: s.value, label: s.label, icon: i === 0 ? CalendarCheck : CalendarDays })),
    { value: 'later', label: 'Later than that', icon: CalendarClock },
    { value: 'unsure', label: 'Not sure yet', icon: HelpCircle },
  ];

  if (completing) {
    if (status === 'signed-out') return <Navigate to="/login" replace />;
    if (status === 'ready' && session && !session.needsOnboarding && !created) return <Navigate to="/" replace />;
  } else if ((status === 'ready' || status === 'syncing') && !created && !busy) {
    return <Navigate to="/" replace />;
  }
  const firstName = completing ? (session?.name ?? '') : name.trim();

  const go = (delta: number) => {
    setDir(delta);
    setError(null);
    setStepIndex((i) => Math.max(0, Math.min(steps.length - 1, i + delta)));
  };

  /** Single-choice: record, show the tick briefly, then move on. */
  const choose = <K extends keyof Answers>(key: K, value: Answers[K]) => {
    setAnswers((a) => ({ ...a, [key]: value }));
    window.setTimeout(() => go(1), 260);
  };

  /** Changing the track clears subjects, LET level/major, and the exam date picked for the old one. */
  const chooseTrack = (value: TrackId) => {
    setAnswers((a) => (a.track === value ? a : { ...a, track: value, letLevel: undefined, letMajor: undefined, cseLevel: undefined, dlLevel: undefined, focusSubjects: [], targetExam: undefined }));
    window.setTimeout(() => go(1), 260);
  };

  const chooseLetLevel = (value: LetLevel) => {
    setAnswers((a) => ({
      ...a,
      letLevel: value,
      letMajor: value === 'elementary' ? null : a.letMajor,
    }));
    window.setTimeout(() => go(1), 260);
  };

  const chooseCseLevel = (value: CseLevel) => {
    setAnswers((a) => (a.cseLevel === value ? a : { ...a, cseLevel: value, focusSubjects: [] }));
    window.setTimeout(() => go(1), 260);
  };

  const chooseDlLevel = (value: DlLevel) => {
    setAnswers((a) => (a.dlLevel === value ? a : { ...a, dlLevel: value, focusSubjects: [] }));
    window.setTimeout(() => go(1), 260);
  };

  const toggleSubject = (code: SubjectCode) =>
    setAnswers((a) => ({
      ...a,
      focusSubjects: a.focusSubjects.includes(code) ? a.focusSubjects.filter((c) => c !== code) : [...a.focusSubjects, code],
    }));

  const buildProfile = (): Profile => ({
    track: track.id,
    status: answers.status ?? 'first-taker',
    yearLevel: answers.status === 'student' ? answers.yearLevel : undefined,
    targetExam: answers.status === 'student' ? undefined : answers.targetExam,
    focusSubjects: answers.focusSubjects,
    letMajor: isLet && answers.letLevel === 'secondary' ? (answers.letMajor ?? null) : null,
    cseLevel: isCse ? (answers.cseLevel ?? 'prof') : undefined,
    dlLevel: isDl ? (answers.dlLevel ?? 'nonpro') : undefined,
    dailyQuestions: answers.dailyQuestions ?? 30,
  });

  const createAccount = async (e: React.FormEvent) => {
    e.preventDefault();
    const addr = email.trim();
    if (!name.trim()) return setError('What should we call you?');
    if (!EMAIL_RE.test(addr)) return setError('Enter a valid email address.');
    if (!agreed) return setError('Please tick the box to agree to the Terms and Privacy Policy.');
    const code = refCode.trim();
    if (code && !REF_CODE_RE.test(code)) return setError('That referral code doesn’t look right. Check it or leave it blank.');

    setBusy(true);
    try {
      await ts.run((turnstile) =>
        api('/api/auth/signup', {
          body: { email: addr, profile: toApiProfile(buildProfile(), name.trim()), acceptTerms: true, referralCode: code ? normalizeRefCode(code) : undefined, turnstile },
        }),
      );
      clearRefCode(); // the server linked it at sign-up
      setCreated(true);
      setNeedsConfirm(true);
      go(1);
    } catch (err) {
      setError(authErrorText(err));
    } finally {
      setBusy(false);
    }
  };

  /** Google sign-in leaves the page, so keep the answers until it comes back. */
  const keepAnswersForGoogle = () => {
    if (REF_CODE_RE.test(refCode.trim())) saveRefCode(refCode); // claimed after Google brings them back
    try {
      localStorage.setItem(PENDING_PROFILE_KEY, JSON.stringify({ ...buildProfile(), savedAt: Date.now() }));
    } catch {
      /* storage blocked: the account is still created, just without the answers */
    }
  };

  /** Onboarding for an account that already exists: save the answers and the Terms acceptance. */
  const completeProfile = async () => {
    if (!agreed) return setError('Please tick the box to continue.');
    setBusy(true);
    try {
      await api('/api/profile', { method: 'PUT', body: { ...toApiProfile(buildProfile()), acceptTerms: true } });
      setCreated(true);
      await refresh();
      go(1);
    } catch (err) {
      setError(friendlyAuthError((err as Error).message));
    } finally {
      setBusy(false);
    }
  };

  const sittingLabel = (v?: string) => sittings.find((x) => x.value === v)?.label;

  const finish = () => navigate('/', { replace: true });

  return (
    <AuthShell
      panelTitle={
        completing
          ? firstName
            ? `Welcome, ${firstName}. A few taps to set you up.`
            : 'Welcome! A few taps to set you up.'
          : isDl
            ? 'Your driver\'s license review starts with a few taps.'
            : 'Your exam journey starts with a few taps.'
      }
      backTo={null}
    >
      <div className="w-full max-w-md mx-auto flex-1 flex flex-col pt-5 lg:pt-10">
        {/* Progress + back */}
        {step !== 'done' && (
          <div className="flex items-center gap-3 mb-8">
            <button
              type="button"
              onClick={() => (stepIndex === 0 ? navigate('/login') : go(-1))}
              aria-label="Back"
              disabled={completing && stepIndex === 0}
              className="disabled:invisible p-2 -ml-2 rounded-xl text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 active:scale-90 transition focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div className="flex-1 flex gap-1.5" aria-label={`Step ${stepIndex + 1} of ${questionCount}`}>
              {Array.from({ length: questionCount }, (_, i) => (
                <div key={i} className="h-1.5 flex-1 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                  <motion.div
                    className="h-full bg-blue-500 origin-left"
                    initial={false}
                    animate={{ scaleX: i <= stepIndex ? 1 : 0 }}
                    transition={{ duration: 0.4, ease: EXPO }}
                  />
                </div>
              ))}
            </div>
            <span className="text-xs font-semibold text-slate-400 tabular-nums w-8 text-right">
              {stepIndex + 1}/{questionCount}
            </span>
          </div>
        )}

        <AnimatePresence mode="wait" custom={dir} initial={false}>
          <motion.div
            key={step}
            custom={dir}
            initial={{ opacity: 0, x: dir * 48 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: dir * -48 }}
            transition={{ duration: 0.32, ease: EXPO }}
            className="flex-1 flex flex-col"
          >
            {step === 'track' && (
              <Question title="What are you reviewing for?">
                <div role="radiogroup" aria-label="License" className="space-y-5">
                  {licenseGroups.map((group) => (
                    <div key={group.id} role="group" aria-labelledby={`license-group-${group.id}`}>
                      <p id={`license-group-${group.id}`} className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                        {group.label}
                      </p>
                      <div className="grid gap-3">
                        {group.tracks.map((t, i) => (
                          <ChoiceButton
                            key={t.id}
                            option={toTrackOption(t)}
                            selected={answers.track === t.id}
                            index={i}
                            onPick={chooseTrack}
                          />
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-4">
                  You can switch license once every 30 days in Settings.
                </p>
              </Question>
            )}

            {step === 'level' && isDl && (
              <Question title="Which license are you applying for?" sub="You can change it any time in Settings.">
                <Choices options={DL_LEVEL_OPTIONS} selected={answers.dlLevel} onPick={chooseDlLevel} />
              </Question>
            )}

            {step === 'level' && isCse && (
              <Question title="Which Civil Service level are you taking?" sub="You can change it any time in Settings.">
                <Choices options={CSE_LEVEL_OPTIONS} selected={answers.cseLevel} onPick={chooseCseLevel} />
              </Question>
            )}

            {step === 'level' && !isCse && !isDl && (
              <Question title="Which LET level are you taking?">
                <Choices options={LET_LEVELS} selected={answers.letLevel} onPick={chooseLetLevel} />
              </Question>
            )}

            {step === 'major' && (
              <Question title="What's your Secondary major?" sub="Pick your specialization.">
                <Choices options={majorOptions} selected={answers.letMajor ?? undefined} onPick={(v) => choose('letMajor', v)} />
              </Question>
            )}

            {step === 'status' && (
              <Question
                title={
                  track.id === 'cpa'
                    ? 'Where are you in your CPA journey?'
                    : isNursingTrack(track.id)
                      ? 'Where are you in your nursing journey?'
                    : isDrivingTrack(track.id)
                      ? 'Where are you with your license?'
                      : isPharmacyTrack(track.id)
                        ? 'Where are you in your pharmacy journey?'
                        : isPsychologyTrack(track.id)
                          ? 'Where are you in your psychometrician journey?'
                        : isMedtechTrack(track.id)
                          ? 'Where are you in your medical technology journey?'
                        : isCriminologyTrack(track.id)
                          ? 'Where are you in your criminology journey?'
                        : isTeachingTrack(track.id)
                        ? 'Where are you in your teaching journey?'
                        : isEngineeringTrack(track.id)
                          ? 'Where are you in your engineering journey?'
                        : isGovernmentTrack(track.id)
                          ? 'Where are you in your Civil Service review?'
                        : `Where are you in your ${track.short} review?`
                }
              >
                <Choices options={statusOptionsFor(track.id)} selected={answers.status} onPick={(v) => choose('status', v)} />
              </Question>
            )}

            {step === 'year' && (
              <Question title="What year are you?">
                <Choices options={YEARS} selected={answers.yearLevel} onPick={(v) => choose('yearLevel', v)} columns />
              </Question>
            )}

            {step === 'exam' && (
              <Question
                title={
                  track.id === 'cpa'
                    ? 'When will you take the CPALE?'
                    : isNursingTrack(track.id)
                      ? `When will you take the ${track.short}?`
                      : isGovernmentTrack(track.id)
                      ? 'When will you take the Civil Service Exam?'
                      : isDl
                        ? 'When will you take the LTO exam?'
                      : `When will you take the ${track.short} exam?`
                }
              >
                {isDl ? (
                  <div className="space-y-4">
                    <DlExamDate
                      value={answers.targetExam}
                      onChange={(v) => setAnswers((a) => ({ ...a, targetExam: v }))}
                      onSkip={() => window.setTimeout(() => go(1), 260)}
                    />
                    <Button
                      type="button"
                      variant="accent"
                      size="lg"
                      fullWidth
                      disabled={!answers.targetExam || answers.targetExam === 'unsure'}
                      onClick={() => go(1)}
                    >
                      Continue
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                ) : (
                  <Choices options={EXAMS} selected={answers.targetExam} onPick={(v) => choose('targetExam', v)} />
                )}
              </Question>
            )}

            {step === 'subjects' && (
              <Question title="Which subjects need the most work?" sub="Tap all that apply.">
                <div className="grid grid-cols-2 gap-3">
                  {subjectsOf(track).map((s, i) => {
                    const on = answers.focusSubjects.includes(s.code as SubjectCode);
                    return (
                      <motion.button
                        key={s.code}
                        type="button"
                        aria-pressed={on}
                        onClick={() => toggleSubject(s.code as SubjectCode)}
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.35, delay: i * 0.04, ease: EXPO }}
                        whileTap={{ scale: 0.96 }}
                        className={cn(
                          'relative text-left rounded-2xl border-2 p-4 min-h-24 transition-colors',
                          on
                            ? 'border-blue-500 bg-blue-50 dark:bg-blue-950/30'
                            : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900',
                        )}
                      >
                        <span className="block font-display font-extrabold text-xl text-slate-900 dark:text-slate-50">{s.code}</span>
                        <span className="block text-xs text-slate-500 dark:text-slate-400 mt-1 leading-snug">{s.name}</span>
                        <Tick on={on} />
                      </motion.button>
                    );
                  })}
                </div>
                <Button variant="accent" size="lg" fullWidth className="mt-6" onClick={() => go(1)}>
                  {answers.focusSubjects.length ? 'Continue' : 'Skip for now'}
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Question>
            )}

            {step === 'goal' && (
              <Question title="Pick a daily goal" sub="You can change it later.">
                <Choices options={GOALS} selected={answers.dailyQuestions} onPick={(v) => choose('dailyQuestions', v)} />
              </Question>
            )}

            {step === 'account' && (
              <Question title="Last step: save your progress">
                {inviter ? (
                  <div className="flex items-center gap-3 rounded-2xl border border-blue-200 dark:border-blue-900/50 bg-blue-50 dark:bg-blue-950/30 px-4 py-3 mb-5">
                    <Gift className="w-5 h-5 shrink-0 text-blue-600 dark:text-blue-400" />
                    <p className="text-sm text-slate-700 dark:text-slate-200">
                      <span className="font-semibold">{inviter}</span> invited you. Answer your first 20 questions and you both get{' '}
                      <span className="font-semibold">7 days of Lakbai AI Pro</span>, free.
                    </p>
                  </div>
                ) : showRefField || refCode ? (
                  <label className="block mb-5">
                    <span className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1.5">Referral code (optional)</span>
                    <input
                      className={cn(inputClass, 'uppercase tracking-wider')}
                      value={refCode}
                      onChange={(e) => { setRefCode(e.target.value.replace(/[^A-Za-z0-9]/g, '').slice(0, 12)); setError(null); }}
                      autoCapitalize="characters"
                      autoComplete="off"
                      placeholder="e.g. JETCH7K2"
                    />
                    {lookup === 'checking' && <span className="block text-xs text-slate-400 mt-1">Checking code…</span>}
                    {lookup === 'missing' && <span className="block text-xs text-red-600 dark:text-red-400 mt-1">We couldn&rsquo;t find that code. Check it or leave it blank.</span>}
                  </label>
                ) : (
                  <button
                    type="button"
                    onClick={() => setShowRefField(true)}
                    className="mb-5 inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 dark:text-blue-400 hover:underline"
                  >
                    <Gift className="w-4 h-4" /> Have a referral code?
                  </button>
                )}
                <TermsConsent checked={agreed} onChange={(v) => { setAgreed(v); setError(null); }} />
                <GoogleSignIn beforeRedirect={keepAnswersForGoogle} disabled={!agreed} />
                <form onSubmit={createAccount} noValidate className="space-y-4">
                  <label className="block">
                    <span className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1.5">First name</span>
                    <input
                      className={inputClass}
                      value={name}
                      onChange={(e) => { setName(e.target.value); setError(null); }}
                      autoComplete="given-name"
                      autoCapitalize="words"
                      placeholder="Juan"
                    />
                  </label>
                  <label className="block">
                    <span className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1.5">Email</span>
                    <input
                      className={inputClass}
                      type="email"
                      value={email}
                      onChange={(e) => { setEmail(e.target.value); setError(null); }}
                      autoComplete="email"
                      inputMode="email"
                      placeholder="you@example.com"
                    />
                  </label>
                  {error && <p role="alert" className="text-sm text-red-600 dark:text-red-400">{error}</p>}
                  {ts.widget}
                  <TurnstileNote ts={ts} />
                  <Button type="submit" variant="accent" size="lg" fullWidth disabled={busy}>
                    {busy ? 'Sending…' : 'Continue with email'}
                  </Button>
                </form>
              </Question>
            )}

            {step === 'agree' && (
              <Question title="One last thing" sub="Please read and agree to how Lakbai AI works and how we handle your data.">
                <TermsConsent checked={agreed} onChange={(v) => { setAgreed(v); setError(null); }} />
                {error && <p role="alert" className="text-sm text-red-600 dark:text-red-400 mb-4">{error}</p>}
                <Button variant="accent" size="lg" fullWidth onClick={completeProfile} disabled={busy || !agreed}>
                  {busy ? 'Saving…' : 'Finish'}
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Question>
            )}

            {step === 'done' && needsConfirm && (
              <div className="flex-1 flex flex-col justify-center py-8">
                <h1 className="font-display font-bold text-3xl text-slate-900 dark:text-slate-50 tracking-tight">Check your email, {firstName}</h1>
                <p className="text-slate-500 dark:text-slate-400 mt-2 mb-8">
                  We sent a code to <span className="font-semibold text-slate-700 dark:text-slate-200 break-all">{email.trim()}</span>. Enter it
                  here, or tap the button in the email. No password needed.
                </p>
                <EmailCodeForm
                  email={email.trim()}
                  onVerified={async () => {
                    await refresh();
                    setNeedsConfirm(false);
                  }}
                />
                <button
                  type="button"
                  onClick={() => {
                    setCreated(false);
                    setNeedsConfirm(false);
                    go(-1);
                  }}
                  className="mt-4 mx-auto text-sm font-semibold text-slate-500 dark:text-slate-400 hover:underline"
                >
                  Wrong email? Change it
                </button>
              </div>
            )}

            {step === 'done' && !needsConfirm && (
              <div className="flex-1 flex flex-col items-center justify-center text-center py-8">
                <Laurel size={200} className="text-blue-500">
                  <Ody expression="celebrate" size={110} />
                </Laurel>
                <motion.h1
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.5, ease: EXPO }}
                  className="font-display font-bold text-3xl text-slate-900 dark:text-slate-50 tracking-tight mt-6"
                >
                  {completing ? <>You&rsquo;re all set, {firstName}!</> : <>You&rsquo;re in, {firstName}!</>}
                </motion.h1>
                <motion.p
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.65, ease: EXPO }}
                  className="text-slate-500 dark:text-slate-400 mt-2"
                >
                  Daily goal: {answers.dailyQuestions ?? 30} questions
                  {answers.focusSubjects.length > 0 && <> · Focus: {answers.focusSubjects.join(', ')}</>}
                </motion.p>
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.8, ease: EXPO }}
                  className="w-full mt-8"
                >
                  <Button variant="accent" size="lg" fullWidth onClick={finish}>
                    Start reviewing
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </motion.div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Ody's tip, docked in the thumb zone so short steps don't leave a blank screen.
            Phones and tablets only: the desktop panel already shows Ody (one Ody per view). */}
        {step !== 'done' && (
          <div className="mt-auto pt-6 lg:hidden">
            <AnimatePresence mode="wait" initial={false}>
              <OdyTip
                key={step + tipFor(step, answers, sittingLabel, hasExtraTracks)}
                text={tipFor(step, answers, sittingLabel, hasExtraTracks)}
                greet={step === steps[0]}
              />
            </AnimatePresence>
          </div>
        )}
        <div className="hidden lg:block lg:mt-auto" />

        {step === steps[0] && !completing && (
          <p className="mt-6 text-center text-sm text-slate-500 dark:text-slate-400">
            Have an account?{' '}
            <Link to="/login" className="font-semibold text-blue-600 dark:text-blue-400 hover:underline">
              Log in
            </Link>
          </p>
        )}
      </div>
    </AuthShell>
  );
};

/** One short, useful line per step. The goal step does the maths for the chosen exam. */
function tipFor(step: StepId, a: Answers, sittingLabel: (v?: string) => string | undefined, hasExtraTracks: boolean): string {
  switch (step) {
    case 'track':
      return hasExtraTracks
        ? "Hi, I'm Ody! Pick your license or certification and I'll set up your reviewer."
        : "Hi, I'm Ody! CPA board or a technician certification, I've got reviewers for both.";
    case 'level':
      if (a.track === 'dl') return 'Non-Professional is for private driving. Professional adds a section on driving for hire.';
      if (a.track === 'cse') return 'Professional has Analytical Ability. Subprofessional has Clerical Ability instead.';
      return "General Ed and Prof Ed are shared by every LET taker, so we'll start there.";
    case 'major':
      return 'Your major is 40% of the Secondary LET.';
    case 'status':
      if (isDrivingTrack(a.track)) return "Hi, I'm Ody! Steady practice on signs and road rules is what gets you through the LTO exam.";
      if (isGovernmentTrack(a.track)) return "Hi, I'm Ody! Steady daily practice makes all the difference for the Civil Service Exam.";
      if (isNursingTrack(a.track)) return `Hi, I'm Ody! Steady daily practice makes all the difference for the ${a.track === 'nclex' ? 'NCLEX-RN' : 'NLE'}.`;
      if (isPharmacyTrack(a.track)) return "Hi, I'm Ody! Steady daily practice makes all the difference for the PhLE.";
      if (isPsychologyTrack(a.track)) return "Hi, I'm Ody! Steady daily practice makes all the difference for the PmLE.";
      if (isMedtechTrack(a.track)) return "Hi, I'm Ody! Steady daily practice makes all the difference for the MTLE.";
      if (isCriminologyTrack(a.track)) return "Hi, I'm Ody! Steady daily practice makes all the difference for the CLE.";
      if (isTeachingTrack(a.track)) return "Hi, I'm Ody! Steady daily practice makes all the difference for the LET.";
      if (isEngineeringTrack(a.track)) return "Hi, I'm Ody! Steady daily practice makes all the difference for the " + (a.track === 'civil' ? 'CELE.' : a.track === 'ree' ? 'REELE.' : a.track === 'mech' ? 'MELE.' : 'RMELE.');
      return a.track && a.track !== 'cpa' ? 'Nice pick. Certifications reward steady practice.' : "Hi, I'm Ody! A few taps and your review is set up.";
    case 'year':
      return 'Starting early pays off. Even 10 questions a day adds up.';
    case 'exam':
      if (isDrivingTrack(a.track)) return 'The LTO exam has no fixed sittings. Pick the day you plan to take it, or skip if you have not booked.';
      if (isGovernmentTrack(a.track)) return 'The paper and pencil Civil Service Exam is usually held in March and August.';
      if (isNursingTrack(a.track)) return `${a.track === 'nclex' ? 'NCLEX' : 'NLE'} schedules vary by year. Your best guess is fine.`;
      if (isPharmacyTrack(a.track)) return 'The PhLE runs every April and October.';
      if (isPsychologyTrack(a.track)) return 'The PmLE runs once a year, usually in August.';
      if (isMedtechTrack(a.track)) return 'The MTLE is usually held in March and August.';
      if (isCriminologyTrack(a.track)) return 'The CLE is usually held in February and August.';
      if (isTeachingTrack(a.track)) return 'The LET runs every March and September.';
      if (a.track === 'mech') return 'The MELE runs in February and August.';
      if (isEngineeringTrack(a.track)) return a.track === 'civil' ? 'The CELE is usually held in March and September.' : 'In 2026 the electrical exams were in April and September.';
      return a.track && a.track !== 'cpa' ? 'Exam batches vary by provider. Your best guess is fine.' : 'The CPALE runs every May and October.';
    case 'subjects':
      return 'Not sure? Skip it. Your mistakes pool will show your weak spots.';
    case 'goal': {
      const perDay = a.dailyQuestions ?? 20;
      const label = sittingLabel(a.targetExam);
      if (isDrivingTrack(a.track) && a.targetExam && /^\d{4}-\d{2}-\d{2}$/.test(a.targetExam)) {
        const [y, m, d] = a.targetExam.split('-').map(Number);
        const days = Math.max(1, Math.round((new Date(y, m - 1, d).getTime() - Date.now()) / 86_400_000));
        return `At ${perDay} a day, that's about ${(days * perDay).toLocaleString('en-PH')} questions before your exam.`;
      }
      if (label && a.targetExam) {
        const [y, m] = a.targetExam.split('-').map(Number);
        const days = Math.max(0, Math.round((new Date(y, m - 1, 1).getTime() - Date.now()) / 86_400_000));
        return `At ${perDay} a day, that's about ${(days * perDay).toLocaleString('en-PH')} questions before ${label}.`;
      }
      return `At ${perDay} a day, that's ${(perDay * 30).toLocaleString('en-PH')} questions a month.`;
    }
    case 'account':
    case 'agree':
      return 'Almost there! Your streak starts today.';
    default:
      return '';
  }
}

const OdyTip: React.FC<{ text: string; greet?: boolean }> = ({ text, greet }) => (
  <motion.div
    initial={{ opacity: 0, y: 16 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: 8 }}
    transition={{ duration: 0.35, ease: EXPO }}
    className="flex items-end gap-3"
  >
    <Ody expression={greet ? 'happy' : 'thinking'} size={72} className="shrink-0" />
    <p className="relative mb-3 flex-1 rounded-2xl rounded-bl-md bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 px-4 py-3 text-sm font-medium text-slate-700 dark:text-slate-200 leading-snug">
      {text}
    </p>
  </motion.div>
);

const Question: React.FC<{ title: string; sub?: string; children: React.ReactNode }> = ({ title, sub, children }) => (
  <div>
    <h1 className="font-display font-bold text-2xl sm:text-3xl text-slate-900 dark:text-slate-50 tracking-tight">{title}</h1>
    {sub && <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">{sub}</p>}
    <div className="mt-6">{children}</div>
  </div>
);

const Tick: React.FC<{ on: boolean }> = ({ on }) => (
  <AnimatePresence>
    {on && (
      <motion.span
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        exit={{ scale: 0 }}
        transition={{ type: 'spring', stiffness: 500, damping: 25 }}
        className="absolute top-3 right-3 w-6 h-6 rounded-full bg-blue-500 flex items-center justify-center"
      >
        <Check className="w-4 h-4 text-slate-900" strokeWidth={3} />
      </motion.span>
    )}
  </AnimatePresence>
);

/** Big tappable answer card; used by `Choices` and grouped pickers. */
function ChoiceButton<T extends string | number>({
  option: o,
  selected: on,
  index: i,
  columns,
  onPick,
}: {
  option: Option<T>;
  selected: boolean;
  index: number;
  columns?: boolean;
  onPick: (v: T) => void;
}) {
  const Icon = o.icon;
  return (
    <motion.button
      type="button"
      role="radio"
      aria-checked={on}
      onClick={() => onPick(o.value)}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: i * 0.05, ease: EXPO }}
      whileTap={{ scale: 0.97 }}
      className={cn(
        'relative flex items-center gap-4 w-full text-left rounded-2xl border-2 px-4 min-h-16 py-3 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500',
        columns && 'justify-center text-center min-h-20',
        on
          ? 'border-blue-500 bg-blue-50 dark:bg-blue-950/30'
          : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-blue-300 dark:hover:border-blue-800',
      )}
    >
      {Icon && (
        <span
          className={cn(
            'w-11 h-11 shrink-0 rounded-xl flex items-center justify-center transition-colors',
            on ? 'bg-blue-500 text-slate-900' : 'bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400',
          )}
        >
          <Icon className="w-5 h-5" />
        </span>
      )}
      <span className="min-w-0">
        <span className="block font-semibold text-slate-900 dark:text-slate-50">{o.label}</span>
        {o.hint && <span className="block text-sm text-slate-500 dark:text-slate-400">{o.hint}</span>}
      </span>
      <Tick on={on} />
    </motion.button>
  );
}

/** Big tappable answer cards; the chosen one gets a tick before the flow moves on. */
function Choices<T extends string | number>({
  options,
  selected,
  onPick,
  columns,
}: {
  options: Option<T>[];
  selected?: T;
  onPick: (v: T) => void;
  columns?: boolean;
}) {
  return (
    <div className={cn('grid gap-3', columns && 'grid-cols-2')} role="radiogroup">
      {options.map((o, i) => (
        <ChoiceButton key={String(o.value)} option={o} selected={o.value === selected} index={i} columns={columns} onPick={onPick} />
      ))}
    </div>
  );
}

export default Signup;
