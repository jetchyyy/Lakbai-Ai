import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Award, CheckCircle2, Flame, ShieldAlert, Target, Timer, XCircle } from 'lucide-react';
import { PageWrapper } from '../../components/layout/PageWrapper';
import { Button } from '../../components/common/Button';
import { Card } from '../../components/common/Card';
import { GameHeader } from '../../components/play/GameHeader';
import { CoinBalance } from '../../components/play/HintBar';
import { GameReview } from '../../components/play/GameReview';
import { AnswerOption } from '../../components/quiz/AnswerOption';
import { UpgradePrompt } from '../../components/plan/UpgradePrompt';
import { FreeQuestionsHint } from '../../components/plan/FreeQuestionsHint';
import {
  PRIORITY_SCENARIOS,
  type PriorityPrinciple,
  type PriorityScenario,
} from '../../data/nursing/priorityScenarios';
import { BADGES } from '../../game/badges';
import type { Mission } from '../../game/missions';
import type { ReviewItem } from '../../game/review';
import { useCoins } from '../../hooks/useCoins';
import { useGameProgress } from '../../hooks/useGameProgress';
import { usePlayFilters } from '../../hooks/usePlayFilters';
import { recordStudyActivity } from '../../lib/activity';
import { readDailyActivity, remainingFreeQuestions, useFreeLimits } from '../../lib/plan';
import { shuffleArray } from '../../lib/utils';

type Phase = 'setup' | 'play' | 'done';

const ROUND_SIZE = 8;
const QUESTION_SECONDS = 45;
const LETTERS = ['A', 'B', 'C', 'D'] as const;

const PRINCIPLE_BADGE: Record<PriorityPrinciple, string> = {
  ABC: 'bg-red-50 text-red-700 dark:bg-red-950/40 dark:text-red-300',
  Maslow: 'bg-blue-50 text-blue-700 dark:bg-blue-950/40 dark:text-blue-300',
  'Acute vs chronic': 'bg-amber-50 text-amber-800 dark:bg-amber-950/40 dark:text-amber-300',
  Safety: 'bg-purple-50 text-purple-700 dark:bg-purple-950/40 dark:text-purple-300',
  Triage: 'bg-orange-50 text-orange-700 dark:bg-orange-950/40 dark:text-orange-300',
  ADPIE: 'bg-teal-50 text-teal-700 dark:bg-teal-950/40 dark:text-teal-300',
};

export const PriorityCall: React.FC = () => {
  const navigate = useNavigate();
  const { query } = usePlayFilters();
  const { record } = useGameProgress();
  const { coins } = useCoins();
  const { isPro, remainingQuestions, dailyLimit } = useFreeLimits();

  const [phase, setPhase] = useState<Phase>('setup');
  const [timed, setTimed] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(QUESTION_SECONDS);
  const [timedOut, setTimedOut] = useState(false);
  const [hitLimit, setHitLimit] = useState(false);

  const [scenarios, setScenarios] = useState<PriorityScenario[]>([]);
  const [idx, setIdx] = useState(0);
  const [chosen, setChosen] = useState<number | null>(null);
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

  const current = phase === 'play' ? scenarios[idx] : undefined;

  const shuffled = useMemo(() => {
    if (!current) return { order: [0, 1, 2, 3], options: [] as string[], answer: 0 };
    const order = shuffleArray([0, 1, 2, 3]);
    return {
      order,
      options: order.map((i) => current.options[i]),
      answer: order.indexOf(current.answer),
    };
  }, [current]);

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
    setScenarios(shuffleArray(PRIORITY_SCENARIOS).slice(0, Math.min(ROUND_SIZE, PRIORITY_SCENARIOS.length)));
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

  const finalizeAnswer = useCallback((pickedShuffledIdx: number | null, wasTimeout = false) => {
    if (!current || chosen !== null || timedOut) return;
    const isCorrect = pickedShuffledIdx !== null && pickedShuffledIdx === shuffled.answer;
    setChosen(pickedShuffledIdx);
    setTimedOut(wasTimeout);

    const nextCombo = isCorrect ? combo + 1 : 0;
    setCombo(nextCombo);
    setBestCombo((b) => Math.max(b, nextCombo));
    if (isCorrect) setCorrectCount((c) => c + 1);

    const yourText =
      pickedShuffledIdx !== null ? shuffled.options[pickedShuffledIdx] : 'Time expired (no answer)';

    setReview((r) => [
      ...r,
      {
        id: current.id,
        prompt: current.prompt,
        correct: isCorrect,
        yourAnswer: yourText,
        correctAnswer: current.options[current.answer],
        explanation: `${current.principle}: ${current.rationale} (${current.reference})`,
        tag: current.principle,
      },
    ]);

    absorb(
      record({
        type: 'answer',
        subject: 'NP5',
        category: 'theory',
        correct: isCorrect,
        combo: nextCombo,
        source: 'run',
      }),
    );
  }, [absorb, chosen, combo, current, record, shuffled, timedOut]);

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
      const i = '1234'.indexOf(e.key) >= 0 ? '1234'.indexOf(e.key) : 'abcd'.indexOf(e.key.toLowerCase());
      if (i >= 0 && i < shuffled.options.length) finalizeAnswer(i);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const next = () => {
    if (idx < scenarios.length - 1) {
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
    absorb(record({ type: 'run_complete', correct: correctCount, total: scenarios.length }));
    logRunActivity(scenarios.length, correctCount);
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
          <GameHeader title="Priority Call" onExit={exit} right={<CoinBalance coins={coins} />} />
          <Card className="p-6 max-w-md mx-auto space-y-5">
            <div className="text-center space-y-2">
              <div className="inline-flex p-3 rounded-2xl bg-red-50 dark:bg-red-950/40 text-red-600 dark:text-red-400">
                <ShieldAlert className="w-6 h-6" aria-hidden />
              </div>
              <h2 className="font-display font-bold text-lg text-slate-900 dark:text-slate-50">
                Who do you see first?
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-300">
                {ROUND_SIZE} classic NLE prioritization scenarios per round using ABC, Maslow, Acute vs chronic, Safety, Triage, and ADPIE.
              </p>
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
              Start {ROUND_SIZE}-scenario round
            </Button>

            <FreeQuestionsHint />
          </Card>
        </div>
      </PageWrapper>
    );
  }

  if (phase === 'done') {
    const badgeNames = badges.map((id) => BADGES.find((b) => b.id === id)?.name ?? id);
    return (
      <PageWrapper>
        <div className="max-w-2xl w-full mx-auto">
          <GameHeader title="Priority Call · Complete" onExit={exit} />
          <Card className="p-6 max-w-md mx-auto text-center space-y-4">
            <p className="font-display font-bold text-4xl text-slate-900 dark:text-slate-50">
              {correctCount}/{scenarios.length}
            </p>
            <p className="text-sm text-slate-600 dark:text-slate-300">correct · best combo {bestCombo}</p>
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
  const isCorrect = chosen !== null && chosen === shuffled.answer;

  return (
    <PageWrapper>
      <div className="max-w-3xl w-full mx-auto">
        <GameHeader
          title="Priority Call"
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
                {idx + 1}/{scenarios.length}
              </span>
            </>
          }
        />

        <div className="space-y-4">
          <Card className="p-5 md:p-6">
            <p className="font-semibold text-base md:text-lg leading-relaxed text-slate-900 dark:text-slate-50 mb-5">
              {current.prompt}
            </p>
            <div className="grid gap-3">
              {shuffled.options.map((opt, optIdx) => (
                <AnswerOption
                  key={optIdx}
                  letter={LETTERS[optIdx]}
                  text={opt}
                  isSelected={chosen === optIdx}
                  isCorrect={answered && optIdx === shuffled.answer}
                  isIncorrect={answered && chosen === optIdx && !isCorrect}
                  showFeedback={answered}
                  disabled={answered}
                  onClick={() => finalizeAnswer(optIdx)}
                />
              ))}
            </div>
          </Card>

          {answered && (
            <Card className="p-5" borderType={isCorrect ? 'success' : 'danger'}>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p
                  role="status"
                  className={`flex items-center gap-2 font-semibold ${
                    isCorrect ? 'text-green-700 dark:text-green-400' : 'text-red-700 dark:text-red-400'
                  }`}
                >
                  {isCorrect ? <CheckCircle2 className="w-5 h-5" aria-hidden /> : <XCircle className="w-5 h-5" aria-hidden />}
                  {isCorrect
                    ? 'Priority call right!'
                    : timedOut
                      ? `Time’s up — priority is ${LETTERS[shuffled.answer]}: ${shuffled.options[shuffled.answer]}`
                      : `Not quite — priority is ${LETTERS[shuffled.answer]}: ${shuffled.options[shuffled.answer]}`}
                </p>
                <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider ${PRINCIPLE_BADGE[current.principle]}`}>
                  {current.principle}
                </span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300">{current.rationale}</p>
              <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">Source: {current.reference}</p>
            </Card>
          )}

          {answered && (
            <div className="flex justify-end">
              <Button variant="accent" onClick={next} autoFocus>
                {idx < scenarios.length - 1 ? 'Next scenario' : 'See results'}
              </Button>
            </div>
          )}
        </div>
      </div>
    </PageWrapper>
  );
};

export default PriorityCall;
