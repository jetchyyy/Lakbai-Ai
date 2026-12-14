import React, { useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Activity,
  Award,
  CheckCircle2,
  Flame,
  ShieldAlert,
  Target,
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
import {
  checkDosageAnswer,
  generateDosageRound,
  KIND_LABELS,
  type DosageCheckResult,
  type DosageDifficulty,
  type DosageProblem,
} from '../../game/dosage';
import type { ReviewItem } from '../../game/review';
import { BADGES } from '../../game/badges';
import type { Mission } from '../../game/missions';
import { useCoins } from '../../hooks/useCoins';
import { useGameProgress } from '../../hooks/useGameProgress';
import { usePlayFilters } from '../../hooks/usePlayFilters';
import { recordStudyActivity } from '../../lib/activity';
import { readDailyActivity, remainingFreeQuestions, useFreeLimits } from '../../lib/plan';

type Phase = 'setup' | 'play' | 'done';

const ROUND_SIZE = 10;

const DIFFICULTIES: { id: DosageDifficulty; label: string; detail: string }[] = [
  { id: 'easy', label: 'Easy', detail: 'Tablets, unit conversions, mL/hr' },
  { id: 'medium', label: 'Medium', detail: '+ Oral liquid, IV drip (gtt/min)' },
  { id: 'hard', label: 'Hard', detail: '+ Weight-based & divided doses' },
];

export const DosageDrill: React.FC = () => {
  const navigate = useNavigate();
  const { query } = usePlayFilters();
  const { record } = useGameProgress();
  const { coins } = useCoins();
  const { isPro, remainingQuestions, dailyLimit } = useFreeLimits();

  const [difficulty, setDifficulty] = useState<DosageDifficulty>('easy');
  const [phase, setPhase] = useState<Phase>('setup');
  const [hitLimit, setHitLimit] = useState(false);
  const [problems, setProblems] = useState<DosageProblem[]>([]);
  const [idx, setIdx] = useState(0);
  const [inputValue, setInputValue] = useState('');
  const [checkResult, setCheckResult] = useState<DosageCheckResult | null>(null);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [xp, setXp] = useState(0);
  const [missions, setMissions] = useState<Mission[]>([]);
  const [badges, setBadges] = useState<string[]>([]);
  const [review, setReview] = useState<ReviewItem[]>([]);

  const startedAt = useRef(0);
  const initialRemainingRef = useRef(remainingQuestions);
  const loggedRef = useRef(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const logRunActivity = (count: number, correct: number) => {
    if (loggedRef.current || count <= 0) return;
    loggedRef.current = true;
    recordStudyActivity({
      questionsAnswered: count,
      correct,
      seconds: (Date.now() - startedAt.current) / 1000,
    });
  };

  const exit = () => {
    if (phase === 'play') {
      logRunActivity(review.length, correctCount);
    }
    navigate(`/play${query}`);
  };

  const absorb = (r: { xpGained: number; completedMissions: Mission[]; newBadges: string[] }) => {
    setXp((v) => v + r.xpGained);
    if (r.completedMissions.length) setMissions((m) => [...m, ...r.completedMissions]);
    if (r.newBadges.length) setBadges((b) => [...b, ...r.newBadges]);
  };

  const startRound = (chosenDifficulty: DosageDifficulty = difficulty) => {
    const freshRemaining = remainingFreeQuestions(readDailyActivity());
    if (!isPro && freshRemaining <= 0) {
      setHitLimit(true);
      return;
    }
    const seed = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    const generated = generateDosageRound(chosenDifficulty, seed, ROUND_SIZE);

    initialRemainingRef.current = freshRemaining;
    loggedRef.current = false;
    setHitLimit(false);
    setProblems(generated);
    setIdx(0);
    setInputValue('');
    setCheckResult(null);
    setStreak(0);
    setBestStreak(0);
    setCorrectCount(0);
    setXp(0);
    setMissions([]);
    setBadges([]);
    setReview([]);
    startedAt.current = Date.now();
    setPhase('play');
  };

  const currentProblem = problems[idx];

  const handleCheck = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentProblem || checkResult) return;

    const res = checkDosageAnswer(currentProblem, inputValue);
    setCheckResult(res);

    const nextStreak = res.correct ? streak + 1 : 0;
    setStreak(nextStreak);
    setBestStreak((b) => Math.max(b, nextStreak));
    if (res.correct) setCorrectCount((c) => c + 1);

    setReview((prev) => [
      ...prev,
      {
        id: currentProblem.id,
        prompt: currentProblem.prompt,
        correct: res.correct,
        yourAnswer: res.parsed !== null ? `${res.parsed} ${currentProblem.unit}` : 'No valid number',
        correctAnswer: `${currentProblem.answer} ${currentProblem.unit}`,
        explanation: currentProblem.working.join(' | '),
        tag: KIND_LABELS[currentProblem.kind],
      },
    ]);

    absorb(
      record({
        type: 'answer',
        subject: 'NP2',
        category: 'problem',
        correct: res.correct,
        combo: nextStreak,
        source: 'run',
      }),
    );
  };

  const handleNext = () => {
    if (idx < problems.length - 1) {
      if (!isPro && idx + 1 >= initialRemainingRef.current) {
        logRunActivity(idx + 1, correctCount);
        setHitLimit(true);
        return;
      }
      setIdx((i) => i + 1);
      setInputValue('');
      setCheckResult(null);
      window.setTimeout(() => inputRef.current?.focus(), 0);
      return;
    }

    absorb(record({ type: 'run_complete', correct: correctCount, total: problems.length }));
    logRunActivity(problems.length, correctCount);
    setPhase('done');
  };

  const activeDiff = useMemo(
    () => DIFFICULTIES.find((d) => d.id === difficulty) ?? DIFFICULTIES[0],
    [difficulty],
  );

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
        <GameHeader title="Dosage Drill" onExit={exit} right={<CoinBalance coins={coins} />} />
        <Card className="p-6 max-w-md mx-auto space-y-5">
          <div className="text-center space-y-2">
            <div className="w-12 h-12 rounded-2xl bg-blue-50 dark:bg-blue-950/50 text-blue-600 dark:text-blue-400 flex items-center justify-center mx-auto">
              <Activity className="w-6 h-6" aria-hidden />
            </div>
            <h2 className="font-display font-bold text-lg text-slate-900 dark:text-slate-50">
              10-item Nursing Dosage Drill
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Compute the exact dose, drip rate, or infusion rate, then check the step-by-step working.
            </p>
          </div>

          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Difficulty
            </p>
            <div role="radiogroup" aria-label="Difficulty" className="grid grid-cols-3 gap-2">
              {DIFFICULTIES.map((d) => {
                const selected = difficulty === d.id;
                return (
                  <button
                    key={d.id}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    onClick={() => setDifficulty(d.id)}
                    className={`min-h-[44px] px-3 py-2 rounded-xl text-sm font-semibold border transition-colors ${
                      selected
                        ? 'bg-blue-600 text-white border-blue-600 dark:bg-blue-500 dark:border-blue-500'
                        : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:border-blue-400'
                    }`}
                  >
                    {d.label}
                  </button>
                );
              })}
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">{activeDiff.detail}</p>
          </div>

          <div className="rounded-xl border border-amber-200 dark:border-amber-900/60 bg-amber-50/70 dark:bg-amber-950/30 p-3 flex items-start gap-2.5 text-left">
            <ShieldAlert className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" aria-hidden />
            <p className="text-xs text-amber-900 dark:text-amber-200 leading-relaxed">
              Practice only. Always follow your hospital&apos;s protocol and double-check with another nurse.
            </p>
          </div>

          <Button variant="accent" fullWidth onClick={() => startRound(difficulty)}>
            Start round ({ROUND_SIZE} problems)
          </Button>
          <FreeQuestionsHint />
        </Card>
      </PageWrapper>
    );
  }

  if (phase === 'done') {
    const accuracy = problems.length > 0 ? Math.round((correctCount / problems.length) * 100) : 0;
    const badgeNames = badges.map((id) => BADGES.find((b) => b.id === id)?.name ?? id);
    return (
      <PageWrapper>
        <GameHeader title="Round complete" onExit={exit} right={<CoinBalance coins={coins} />} />
        <Card className="p-6 max-w-lg mx-auto text-center space-y-4">
          <p className="font-display font-bold text-4xl text-slate-900 dark:text-slate-50">
            {correctCount}/{problems.length}
          </p>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            {accuracy}% accuracy · best streak {bestStreak}
          </p>
          <p className="font-display font-bold text-xl text-blue-600 dark:text-blue-400">+{xp} XP</p>

          {missions.length > 0 && (
            <ul className="text-sm text-left space-y-1">
              {missions.map((m) => (
                <li key={m.id} className="flex items-center gap-2 text-slate-700 dark:text-slate-200">
                  <Target className="w-4 h-4 text-blue-600 shrink-0" aria-hidden />
                  Mission complete: {m.label}
                </li>
              ))}
            </ul>
          )}

          {badgeNames.length > 0 && (
            <ul className="text-sm text-left space-y-1">
              {badgeNames.map((n) => (
                <li key={n} className="flex items-center gap-2 text-slate-700 dark:text-slate-200">
                  <Award className="w-4 h-4 text-blue-600 shrink-0" aria-hidden />
                  New badge: {n}
                </li>
              ))}
            </ul>
          )}

          <GameReview items={review} title="Review your calculations" />

          <div className="flex justify-center gap-3 pt-2">
            <Button variant="accent" onClick={() => startRound(difficulty)}>
              Play again
            </Button>
            <Button variant="secondary" onClick={exit}>
              Back to Play
            </Button>
          </div>
        </Card>
      </PageWrapper>
    );
  }

  if (!currentProblem) return null;

  const progressPct = ((idx + (checkResult ? 1 : 0)) / problems.length) * 100;

  return (
    <PageWrapper>
      <div className="max-w-xl w-full mx-auto">
        <GameHeader
          title="Dosage Drill"
          onExit={exit}
          right={
            <>
              <span
                className="inline-flex items-center gap-1 text-sm font-semibold text-amber-600 dark:text-amber-400 tabular-nums"
                aria-label={`Streak ${streak}`}
              >
                <Flame className="w-4 h-4" aria-hidden />
                {streak}
              </span>
              <span className="text-sm font-semibold text-blue-600 dark:text-blue-400 tabular-nums">
                {correctCount}/{problems.length}
              </span>
              <CoinBalance coins={coins} />
            </>
          }
        />

        <div className="h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden mb-5" aria-hidden>
          <div
            className="h-full bg-blue-500 transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        <Card className="p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between gap-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
            <span className="uppercase tracking-wider">{KIND_LABELS[currentProblem.kind]}</span>
            <span className="tabular-nums">
              Problem {idx + 1} of {problems.length}
            </span>
          </div>

          <p className="text-base sm:text-lg font-semibold leading-relaxed text-slate-900 dark:text-slate-50">
            {currentProblem.prompt}
          </p>

          <form onSubmit={handleCheck} className="space-y-3">
            <label htmlFor="dosage-answer" className="sr-only">
              Your answer in {currentProblem.unit}
            </label>
            <div className="flex items-stretch gap-2">
              <div className="relative flex-1 flex items-center">
                <input
                  ref={inputRef}
                  id="dosage-answer"
                  type="text"
                  inputMode="decimal"
                  autoComplete="off"
                  autoFocus
                  disabled={Boolean(checkResult)}
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="Enter answer"
                  className="w-full min-h-[48px] rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-4 pr-20 text-base font-semibold tabular-nums text-slate-900 dark:text-slate-50 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-75"
                />
                <span className="absolute right-3.5 text-sm font-semibold text-slate-500 dark:text-slate-400 pointer-events-none">
                  {currentProblem.unit}
                </span>
              </div>
              {!checkResult && (
                <Button type="submit" variant="accent" className="min-h-[48px] px-5 shrink-0" disabled={!inputValue.trim()}>
                  Check
                </Button>
              )}
            </div>
          </form>

          <div aria-live="polite">
            {checkResult && (
              <div
                className={`rounded-xl border p-4 space-y-2.5 ${
                  checkResult.correct
                    ? 'border-green-200 dark:border-green-900/60 bg-green-50/70 dark:bg-green-950/30'
                    : 'border-red-200 dark:border-red-900/60 bg-red-50/70 dark:bg-red-950/30'
                }`}
              >
                <div
                  className={`flex items-center gap-2 text-sm font-bold ${
                    checkResult.correct ? 'text-green-700 dark:text-green-400' : 'text-red-700 dark:text-red-400'
                  }`}
                >
                  {checkResult.correct ? (
                    <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden />
                  ) : (
                    <XCircle className="w-5 h-5 shrink-0" aria-hidden />
                  )}
                  <span>
                    {checkResult.correct
                      ? `Correct! ${currentProblem.answer} ${currentProblem.unit}`
                      : `Incorrect — Expected ${currentProblem.answer} ${currentProblem.unit}`}
                  </span>
                </div>

                <div className="space-y-1 text-xs sm:text-sm text-slate-700 dark:text-slate-200">
                  <p className="font-semibold text-slate-800 dark:text-slate-100">Working:</p>
                  <ul className="space-y-1 font-mono text-xs">
                    {currentProblem.working.map((step, i) => (
                      <li key={i}>{step}</li>
                    ))}
                  </ul>
                </div>

                <div className="pt-1">
                  <Button variant="accent" fullWidth onClick={handleNext}>
                    {idx < problems.length - 1 ? 'Next problem' : 'See results'}
                  </Button>
                </div>
              </div>
            )}
          </div>
        </Card>
      </div>
    </PageWrapper>
  );
};

export default DosageDrill;
