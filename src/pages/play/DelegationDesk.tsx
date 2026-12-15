import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  AlertTriangle,
  Award,
  CheckCircle2,
  ClipboardList,
  Flame,
  Target,
  Timer,
  Users,
  XCircle,
} from 'lucide-react';
import { PageWrapper } from '../../components/layout/PageWrapper';
import { Button } from '../../components/common/Button';
import { Card } from '../../components/common/Card';
import { GameHeader } from '../../components/play/GameHeader';
import { CoinBalance } from '../../components/play/HintBar';
import { GameReview } from '../../components/play/GameReview';
import { UpgradePrompt } from '../../components/plan/UpgradePrompt';
import { FreeQuestionsHint } from '../../components/plan/FreeQuestionsHint';
import type {
  DelegationRole,
  DelegationTask,
  DelegationUnit,
} from '../../data/nursing/delegationTasks';
import { buildDelegationRound, isDelegationCorrect } from '../../game/delegation';
import { BADGES } from '../../game/badges';
import type { Mission } from '../../game/missions';
import type { ReviewItem } from '../../game/review';
import { useCoins } from '../../hooks/useCoins';
import { useGameProgress } from '../../hooks/useGameProgress';
import { usePlayFilters } from '../../hooks/usePlayFilters';
import { recordStudyActivity } from '../../lib/activity';
import { readDailyActivity, remainingFreeQuestions, useFreeLimits } from '../../lib/plan';

type Phase = 'setup' | 'play' | 'done';

const ROUND_SIZE = 8;
const QUESTION_SECONDS = 45;

const UNITS: ReadonlyArray<DelegationUnit | 'ALL'> = [
  'ALL',
  'Med-Surg',
  'Critical Care',
  'Maternal-Newborn',
  'Pediatrics',
  'Mental Health',
];

const ROLES: ReadonlyArray<{ role: DelegationRole; label: string; subtitle: string; keyHint: string }> = [
  { role: 'RN', label: 'RN', subtitle: 'Assessment, teaching, unstable clients, IV push', keyHint: '1' },
  { role: 'LPN', label: 'LPN / LVN', subtitle: 'Stable clients, PO/IM/SubQ meds, wound care', keyHint: '2' },
  { role: 'UAP', label: 'UAP', subtitle: 'ADLs, routine vitals, I&O, ambulation', keyHint: '3' },
];

const ROLE_DISPLAY: Record<DelegationRole, string> = {
  RN: 'RN',
  LPN: 'LPN / LVN',
  UAP: 'UAP',
};

const FIVE_RIGHTS = [
  'Right Task',
  'Right Circumstance',
  'Right Person',
  'Right Direction/Communication',
  'Right Supervision/Evaluation',
] as const;

export const DelegationDesk: React.FC = () => {
  const navigate = useNavigate();
  const { query } = usePlayFilters();
  const { record } = useGameProgress();
  const { coins } = useCoins();
  const { isPro, remainingQuestions, dailyLimit } = useFreeLimits();

  const [phase, setPhase] = useState<Phase>('setup');
  const [unit, setUnit] = useState<DelegationUnit | 'ALL'>('ALL');
  const [timed, setTimed] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(QUESTION_SECONDS);
  const [timedOut, setTimedOut] = useState(false);
  const [hitLimit, setHitLimit] = useState(false);

  const [tasks, setTasks] = useState<DelegationTask[]>([]);
  const [idx, setIdx] = useState(0);
  const [chosen, setChosen] = useState<DelegationRole | null>(null);
  const [combo, setCombo] = useState(0);
  const [bestCombo, setBestCombo] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [xp, setXp] = useState(0);
  const [missions, setMissions] = useState<Mission[]>([]);
  const [badges, setBadges] = useState<string[]>([]);
  const [review, setReview] = useState<ReviewItem[]>([]);

  const startedAt = useRef(0);
  const initialRemainingRef = useRef(remainingQuestions);
  const loggedRef = useRef(false);

  const current = phase === 'play' ? tasks[idx] : undefined;

  const logRunActivity = (count: number, correct: number) => {
    if (loggedRef.current || count <= 0) return;
    loggedRef.current = true;
    recordStudyActivity({
      questionsAnswered: count,
      correct,
      seconds: Math.max(1, (Date.now() - startedAt.current) / 1000),
    });
  };

  const exit = () => {
    if (phase === 'play') logRunActivity(review.length, correctCount);
    navigate(`/play${query}`);
  };

  const absorb = useCallback((r: { xpGained: number; completedMissions: Mission[]; newBadges: string[] }) => {
    setXp((v) => v + r.xpGained);
    if (r.completedMissions.length) setMissions((m) => [...m, ...r.completedMissions]);
    if (r.newBadges.length) setBadges((b) => [...b, ...r.newBadges]);
  }, []);

  const start = () => {
    const freshRemaining = remainingFreeQuestions(readDailyActivity());
    if (!isPro && freshRemaining <= 0) {
      setHitLimit(true);
      return;
    }
    initialRemainingRef.current = freshRemaining;
    loggedRef.current = false;
    setHitLimit(false);
    setTasks(buildDelegationRound(ROUND_SIZE, unit));
    setIdx(0);
    setChosen(null);
    setTimedOut(false);
    setSecondsLeft(QUESTION_SECONDS);
    setCombo(0);
    setBestCombo(0);
    setCorrectCount(0);
    setXp(0);
    setMissions([]);
    setBadges([]);
    setReview([]);
    startedAt.current = Date.now();
    setPhase('play');
  };

  const finalizeAnswer = useCallback(
    (pickedRole: DelegationRole | null, wasTimeout = false) => {
      if (!current || chosen !== null || timedOut) return;
      const isCorrect = pickedRole !== null && isDelegationCorrect(current, pickedRole);
      setChosen(pickedRole);
      setTimedOut(wasTimeout);

      const nextCombo = isCorrect ? combo + 1 : 0;
      setCombo(nextCombo);
      setBestCombo((b) => Math.max(b, nextCombo));
      if (isCorrect) setCorrectCount((c) => c + 1);

      const yourText = pickedRole !== null ? ROLE_DISPLAY[pickedRole] : 'Time expired (no answer)';

      setReview((r) => [
        ...r,
        {
          id: current.id,
          prompt: `${current.client} — ${current.task}`,
          correct: isCorrect,
          yourAnswer: yourText,
          correctAnswer: ROLE_DISPLAY[current.role],
          explanation: `${current.right}: ${current.rationale} Trap: ${current.trap}`,
          tag: current.unit,
        },
      ]);

      absorb(
        record({
          type: 'answer',
          subject: 'RN1',
          category: 'theory',
          correct: isCorrect,
          combo: nextCombo,
          source: 'run',
        }),
      );
    },
    [absorb, chosen, combo, current, record, timedOut],
  );

  const answered = chosen !== null || timedOut;

  useEffect(() => {
    if (phase !== 'play' || !timed || answered) return;
    const interval = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [phase, timed, answered, idx]);

  useEffect(() => {
    if (phase === 'play' && timed && !answered && secondsLeft === 0) {
      finalizeAnswer(null, true);
    }
  }, [phase, timed, answered, secondsLeft, finalizeAnswer]);

  useEffect(() => {
    if (phase !== 'play' || answered) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      const idxKey = '123'.indexOf(e.key);
      if (idxKey >= 0 && idxKey < ROLES.length) {
        finalizeAnswer(ROLES[idxKey].role);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [phase, answered, finalizeAnswer]);

  const next = () => {
    if (idx < tasks.length - 1) {
      if (!isPro && idx + 1 >= initialRemainingRef.current) {
        logRunActivity(idx + 1, correctCount);
        setHitLimit(true);
        return;
      }
      setIdx((i) => i + 1);
      setChosen(null);
      setTimedOut(false);
      setSecondsLeft(QUESTION_SECONDS);
      return;
    }
    absorb(record({ type: 'run_complete', correct: correctCount, total: tasks.length }));
    logRunActivity(tasks.length, correctCount);
    setPhase('done');
  };

  if (!isPro && (hitLimit || (phase === 'setup' && remainingQuestions <= 0))) {
    return (
      <PageWrapper>
        <UpgradePrompt
          variant="modal"
          title="Daily question limit reached"
          message={`You've answered all ${dailyLimit} free questions for today — resets at midnight, or unlock unlimited practice with Pro.`}
        />
      </PageWrapper>
    );
  }

  if (phase === 'setup') {
    return (
      <PageWrapper>
        <div className="max-w-2xl w-full mx-auto">
          <GameHeader title="Delegation Desk" onExit={exit} right={<CoinBalance coins={coins} />} />
          <Card className="p-6 max-w-md mx-auto space-y-5">
            <div className="text-center space-y-2">
              <div className="inline-flex p-3 rounded-2xl bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400">
                <Users className="w-6 h-6" aria-hidden />
              </div>
              <h2 className="font-display font-bold text-lg text-slate-900 dark:text-slate-50">
                Assign the right team member
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-300">
                {ROUND_SIZE} NCLEX-RN delegation cards per round. Decide whether each task belongs to the RN, LPN / LVN, or UAP.
              </p>
            </div>

            <div className="rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 p-3.5 space-y-2">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                NCLEX Five Rights of Delegation
              </p>
              <div className="flex flex-wrap gap-1.5">
                {FIVE_RIGHTS.map((r) => (
                  <span
                    key={r}
                    className="px-2 py-0.5 rounded-full text-xs font-medium bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700"
                  >
                    {r}
                  </span>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Clinical Unit
              </p>
              <div className="flex flex-wrap gap-1.5">
                {UNITS.map((u) => {
                  const active = unit === u;
                  return (
                    <button
                      key={u}
                      type="button"
                      onClick={() => setUnit(u)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors ${
                        active
                          ? 'bg-blue-600 text-white border-blue-600'
                          : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-blue-400'
                      }`}
                    >
                      {u === 'ALL' ? 'All Units' : u}
                    </button>
                  );
                })}
              </div>
            </div>

            <label className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 dark:border-slate-800 px-4 py-3 cursor-pointer">
              <div>
                <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">
                  Optional timer ({QUESTION_SECONDS}s)
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Off by default. Turn on for board-pace pressure.
                </p>
              </div>
              <input
                type="checkbox"
                checked={timed}
                onChange={(e) => setTimed(e.target.checked)}
                className="h-5 w-5 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
              />
            </label>

            <Button variant="accent" className="w-full" onClick={start}>
              Start {ROUND_SIZE}-card round
            </Button>

            <FreeQuestionsHint />
          </Card>
        </div>
      </PageWrapper>
    );
  }

  if (phase === 'done') {
    const badgeNames = badges.map((id) => BADGES.find((b) => b.id === id)?.name ?? id);
    const accuracy = tasks.length > 0 ? Math.round((correctCount / tasks.length) * 100) : 0;
    return (
      <PageWrapper>
        <div className="max-w-2xl w-full mx-auto">
          <GameHeader title="Delegation Desk · Complete" onExit={exit} />
          <Card className="p-6 max-w-md mx-auto text-center space-y-4">
            <p className="font-display font-bold text-4xl text-slate-900 dark:text-slate-50">
              {correctCount}/{tasks.length}
            </p>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              {accuracy}% accuracy · best combo {bestCombo}
            </p>
            <p className="font-display font-bold text-xl text-blue-600 dark:text-blue-400">+{xp} XP</p>
            {missions.length > 0 && (
              <ul className="text-sm text-left space-y-1">
                {missions.map((m) => (
                  <li key={m.id} className="flex items-center gap-2 text-slate-700 dark:text-slate-200">
                    <Target className="w-4 h-4 text-blue-600" aria-hidden />
                    Mission complete: {m.label}
                  </li>
                ))}
              </ul>
            )}
            {badgeNames.length > 0 && (
              <ul className="text-sm text-left space-y-1">
                {badgeNames.map((n) => (
                  <li key={n} className="flex items-center gap-2 text-slate-700 dark:text-slate-200">
                    <Award className="w-4 h-4 text-blue-600" aria-hidden />
                    New badge: {n}
                  </li>
                ))}
              </ul>
            )}
            <GameReview items={review} />
            <div className="flex flex-wrap justify-center gap-2.5 pt-2">
              <Button variant="accent" onClick={start}>Play again</Button>
              <Button variant="secondary" onClick={() => setPhase('setup')}>Settings</Button>
              <Button variant="secondary" onClick={exit}>Back to Play</Button>
            </div>
          </Card>
        </div>
      </PageWrapper>
    );
  }

  if (!current) return null;
  const isCorrect = chosen !== null && isDelegationCorrect(current, chosen);

  return (
    <PageWrapper>
      <div className="max-w-3xl w-full mx-auto">
        <GameHeader
          title="Delegation Desk"
          onExit={exit}
          right={
            <>
              <CoinBalance coins={coins} />
              {timed && (
                <span
                  className={`inline-flex items-center gap-1 text-sm font-semibold tabular-nums ${
                    secondsLeft <= 10 ? 'text-red-600 dark:text-red-400' : 'text-slate-600 dark:text-slate-300'
                  }`}
                  aria-label={`${secondsLeft} seconds left`}
                >
                  <Timer className="w-4 h-4" aria-hidden />
                  {secondsLeft}s
                </span>
              )}
              <span
                className="inline-flex items-center gap-1 text-sm font-semibold text-blue-600 dark:text-blue-400"
                aria-label={`Combo ${combo}`}
              >
                <Flame className="w-4 h-4" aria-hidden />x{combo}
              </span>
              <span className="text-sm font-semibold text-slate-600 dark:text-slate-300 tabular-nums">
                {idx + 1}/{tasks.length}
              </span>
            </>
          }
        />

        <div className="space-y-4">
          <Card className="p-5 md:p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider bg-blue-50 text-blue-700 dark:bg-blue-950/40 dark:text-blue-300">
                {current.unit}
              </span>
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Delegate to the most appropriate role
              </span>
            </div>

            <div className="rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 p-4 space-y-1.5">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Client
              </p>
              <p className="text-sm md:text-base text-slate-800 dark:text-slate-100 leading-relaxed">
                {current.client}
              </p>
            </div>

            <div className="space-y-1.5">
              <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                <ClipboardList className="w-3.5 h-3.5" aria-hidden />
                Task to Delegate
              </p>
              <p className="font-semibold text-base md:text-lg leading-relaxed text-slate-900 dark:text-slate-50">
                {current.task}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
              {ROLES.map(({ role, label, subtitle, keyHint }) => {
                const isSelected = chosen === role;
                const isRightRole = answered && current.role === role;
                const isWrongSelected = answered && isSelected && !isCorrect;

                let btnStyle =
                  'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-blue-400 dark:hover:border-blue-500 text-slate-900 dark:text-slate-50';
                if (isRightRole) {
                  btnStyle =
                    'border-green-500 bg-green-50 dark:bg-green-950/40 text-green-900 dark:text-green-100';
                } else if (isWrongSelected) {
                  btnStyle =
                    'border-red-500 bg-red-50 dark:bg-red-950/40 text-red-900 dark:text-red-100';
                } else if (answered) {
                  btnStyle =
                    'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/40 text-slate-400 dark:text-slate-500 opacity-75';
                }

                return (
                  <button
                    key={role}
                    type="button"
                    disabled={answered}
                    onClick={() => finalizeAnswer(role)}
                    className={`text-left p-4 rounded-xl border-2 transition-all flex flex-col justify-between gap-2 ${btnStyle}`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-display font-bold text-base">{label}</span>
                      <span className="text-[11px] font-semibold px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400">
                        {keyHint}
                      </span>
                    </div>
                    <p className="text-xs leading-snug opacity-80">{subtitle}</p>
                  </button>
                );
              })}
            </div>
          </Card>

          {answered && (
            <Card className="p-5 space-y-3" borderType={isCorrect ? 'success' : 'danger'}>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p
                  role="status"
                  className={`flex items-center gap-2 font-semibold ${
                    isCorrect ? 'text-green-700 dark:text-green-400' : 'text-red-700 dark:text-red-400'
                  }`}
                >
                  {isCorrect ? (
                    <CheckCircle2 className="w-5 h-5" aria-hidden />
                  ) : (
                    <XCircle className="w-5 h-5" aria-hidden />
                  )}
                  {isCorrect
                    ? `Correct — ${ROLE_DISPLAY[current.role]}`
                    : timedOut
                      ? `Time’s up — assign to ${ROLE_DISPLAY[current.role]}`
                      : `Not quite — assign to ${ROLE_DISPLAY[current.role]}`}
                </p>
                <span className="px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider bg-indigo-50 text-indigo-700 dark:bg-indigo-950/40 dark:text-indigo-300">
                  {current.right}
                </span>
              </div>

              <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                {current.rationale}
              </p>

              <div className="rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/60 p-3.5 flex items-start gap-2.5">
                <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" aria-hidden />
                <div className="text-xs leading-relaxed text-amber-900 dark:text-amber-200">
                  <span className="font-bold uppercase tracking-wider block mb-0.5">
                    Common NCLEX Trap
                  </span>
                  {current.trap}
                </div>
              </div>
            </Card>
          )}

          {answered && (
            <div className="flex justify-end">
              <Button variant="accent" onClick={next} autoFocus>
                {idx < tasks.length - 1 ? 'Next' : 'See results'}
              </Button>
            </div>
          )}
        </div>
      </div>
    </PageWrapper>
  );
};

export default DelegationDesk;
