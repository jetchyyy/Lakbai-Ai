import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowDown,
  ArrowUp,
  Award,
  Check,
  CheckCircle2,
  Flame,
  FlaskConical,
  Lightbulb,
  Minus,
  Puzzle,
  Target,
  Timer,
  XCircle,
} from 'lucide-react';
import { PageWrapper } from '../../components/layout/PageWrapper';
import { Button } from '../../components/common/Button';
import { Card } from '../../components/common/Card';
import { GameHeader } from '../../components/play/GameHeader';
import { CoinBalance } from '../../components/play/HintBar';
import { CoinIcon } from '../../components/play/CoinIcon';
import { GameReview } from '../../components/play/GameReview';
import { UpgradePrompt } from '../../components/plan/UpgradePrompt';
import { FreeQuestionsHint } from '../../components/plan/FreeQuestionsHint';
import {
  LAB_GROUPS,
  LAB_VALUES,
  generateLabChallenge,
  type LabClassification,
  type LabGroup,
  type LabValue,
} from '../../data/nursing/labValues';
import { HINTS } from '../../game/coins';
import { BADGES } from '../../game/badges';
import type { Mission } from '../../game/missions';
import { shuffleWith } from '../../game/random';
import type { ReviewItem } from '../../game/review';
import { useCoins } from '../../hooks/useCoins';
import { useGameProgress } from '../../hooks/useGameProgress';
import { usePlayFilters } from '../../hooks/usePlayFilters';
import { recordStudyActivity } from '../../lib/activity';
import { readDailyActivity, remainingFreeQuestions, useFreeLimits } from '../../lib/plan';

type Mode = 'setup' | 'match' | 'classify';

const MATCH_PAIRS = 6;
const CLASSIFY_ROUND = 10;
const fmt = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

interface ClassifyItem {
  lab: LabValue;
  value: number;
  formattedValue: string;
  classification: LabClassification;
}

const CLASSIFY_OPTIONS: {
  id: LabClassification;
  label: string;
  shortcut: string;
  icon: React.FC<{ className?: string }>;
}[] = [
  { id: 'low', label: 'Low', shortcut: '1', icon: ArrowDown },
  { id: 'normal', label: 'Normal', shortcut: '2', icon: Minus },
  { id: 'high', label: 'High', shortcut: '3', icon: ArrowUp },
];

export const LabValues: React.FC = () => {
  const navigate = useNavigate();
  const { query } = usePlayFilters();
  const { record } = useGameProgress();
  const { coins, spend } = useCoins();
  const { isPro, remainingQuestions, dailyLimit } = useFreeLimits();
  const reduceMotion = useReducedMotion();

  const [mode, setMode] = useState<Mode>('setup');
  const [groupFilter, setGroupFilter] = useState<'ALL' | LabGroup>('ALL');
  const [hitLimit, setHitLimit] = useState(false);

  // --- Match state ---
  const [matchEntries, setMatchEntries] = useState<LabValue[]>([]);
  const [selectedTest, setSelectedTest] = useState<string | null>(null);
  const [selectedRange, setSelectedRange] = useState<string | null>(null);
  const [matched, setMatched] = useState<Set<string>>(new Set());
  const [hinted, setHinted] = useState<Set<string>>(new Set());
  const [wrong, setWrong] = useState(false);
  const [misses, setMisses] = useState<Record<string, string[]>>({});
  const [seconds, setSeconds] = useState(0);
  const [matchDone, setMatchDone] = useState(false);

  // --- Classify ("High, low or normal?") state ---
  const [items, setItems] = useState<ClassifyItem[]>([]);
  const [idx, setIdx] = useState(0);
  const [chosen, setChosen] = useState<LabClassification | null>(null);
  const [combo, setCombo] = useState(0);
  const [bestCombo, setBestCombo] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [classifyDone, setClassifyDone] = useState(false);
  const [review, setReview] = useState<ReviewItem[]>([]);

  // --- Shared rewards state ---
  const [xp, setXp] = useState(0);
  const [missions, setMissions] = useState<Mission[]>([]);
  const [badges, setBadges] = useState<string[]>([]);

  const startedAt = useRef(0);
  const recordedRef = useRef(false);
  const initialRemainingRef = useRef(remainingQuestions);

  const matchPool = useMemo(
    () => (groupFilter === 'ALL' ? LAB_VALUES : LAB_VALUES.filter((l) => l.group === groupFilter)),
    [groupFilter],
  );

  const testColumn = useMemo(() => shuffleWith(Math.random, matchEntries), [matchEntries]);
  const rangeColumn = useMemo(() => shuffleWith(Math.random, matchEntries), [matchEntries]);

  const absorb = (r: { xpGained: number; completedMissions: Mission[]; newBadges: string[] }) => {
    setXp((v) => v + r.xpGained);
    if (r.completedMissions.length) setMissions((m) => [...m, ...r.completedMissions]);
    if (r.newBadges.length) setBadges((b) => [...b, ...r.newBadges]);
  };

  const resetRewards = () => {
    setXp(0);
    setMissions([]);
    setBadges([]);
  };

  const recordPartialExit = () => {
    if (recordedRef.current) return;
    if (mode === 'match' && !matchDone) {
      let correct = 0;
      for (const id of matched) if (!hinted.has(id)) correct += 1;
      const missedUnmatched = Object.keys(misses).filter((id) => !matched.has(id) && misses[id].length > 0).length;
      const answered = correct + missedUnmatched;
      if (answered > 0) {
        recordedRef.current = true;
        record({ type: 'round_exit', game: 'match', answered, correct });
      }
    } else if (mode === 'classify' && !classifyDone && review.length > 0) {
      recordedRef.current = true;
      recordStudyActivity({
        questionsAnswered: review.length,
        correct: correctCount,
        seconds: Math.max(1, (Date.now() - startedAt.current) / 1000),
      });
    }
  };

  const exit = () => {
    recordPartialExit();
    navigate(`/play${query}`);
  };

  // --- Match lifecycle ---
  const startMatch = () => {
    const freshRemaining = remainingFreeQuestions(readDailyActivity());
    if (!isPro && freshRemaining <= 0) {
      setHitLimit(true);
      return;
    }
    recordPartialExit();
    resetRewards();
    const picked = shuffleWith(Math.random, matchPool).slice(0, Math.min(MATCH_PAIRS, matchPool.length));
    setMatchEntries(picked);
    setHitLimit(false);
    setSelectedTest(null);
    setSelectedRange(null);
    setMatched(new Set());
    setHinted(new Set());
    setWrong(false);
    setMisses({});
    setSeconds(0);
    setMatchDone(false);
    startedAt.current = Date.now();
    recordedRef.current = false;
    setMode('match');
  };

  useEffect(() => {
    if (mode !== 'match' || matchDone || hitLimit) return;
    const t = setInterval(() => setSeconds(Math.floor((Date.now() - startedAt.current) / 1000)), 500);
    return () => clearInterval(t);
  }, [mode, matchDone, hitLimit]);

  const finishMatch = (count: number) => {
    if (recordedRef.current) return;
    recordedRef.current = true;
    const secs = Math.max(1, Math.round((Date.now() - startedAt.current) / 1000));
    setSeconds(secs);
    setMatchDone(true);
    absorb(record({ type: 'match_complete', subject: 'NP3', seconds: secs, pairs: count }));
    recordStudyActivity({ questionsAnswered: count, correct: count, seconds: secs });
  };

  const evaluatePair = (testId: string, rangeId: string) => {
    if (testId === rangeId) {
      const next = new Set(matched).add(testId);
      setMatched(next);
      setSelectedTest(null);
      setSelectedRange(null);
      if (next.size === matchEntries.length) finishMatch(matchEntries.length);
      return;
    }
    setWrong(true);
    const wrongRange = matchEntries.find((e) => e.id === rangeId)?.range ?? '';
    setMisses((m) => ({ ...m, [testId]: [...(m[testId] ?? []), wrongRange] }));
    setTimeout(() => {
      setWrong(false);
      setSelectedTest(null);
      setSelectedRange(null);
    }, 700);
  };

  const selectTestTile = (id: string) => {
    if (matched.has(id) || wrong) return;
    const nextTest = selectedTest === id ? null : id;
    setSelectedTest(nextTest);
    if (nextTest && selectedRange) evaluatePair(nextTest, selectedRange);
  };

  const selectRangeTile = (id: string) => {
    if (matched.has(id) || wrong) return;
    const nextRange = selectedRange === id ? null : id;
    setSelectedRange(nextRange);
    if (selectedTest && nextRange) evaluatePair(selectedTest, nextRange);
  };

  const hintPrice = HINTS.revealLetter.price;
  const unmatched = matchEntries.filter((e) => !matched.has(e.id));
  const canAffordHint = coins >= hintPrice;

  const revealPair = () => {
    if (matchDone || wrong || unmatched.length === 0) return;
    if (!spend(hintPrice)) return;
    const pick = unmatched[Math.floor(Math.random() * unmatched.length)];
    const next = new Set(matched).add(pick.id);
    setMatched(next);
    setHinted((h) => new Set(h).add(pick.id));
    if (selectedTest === pick.id) setSelectedTest(null);
    if (selectedRange === pick.id) setSelectedRange(null);
    if (next.size === matchEntries.length) finishMatch(matchEntries.length);
  };

  // --- Classify lifecycle ---
  const startClassify = () => {
    const freshRemaining = remainingFreeQuestions(readDailyActivity());
    if (!isPro && freshRemaining <= 0) {
      setHitLimit(true);
      return;
    }
    recordPartialExit();
    resetRewards();
    initialRemainingRef.current = freshRemaining;
    const eligible = matchPool.filter((l) => l.low !== undefined && l.high !== undefined);
    const source = eligible.length >= 4 ? eligible : LAB_VALUES.filter((l) => l.low !== undefined && l.high !== undefined);
    const picked = shuffleWith(Math.random, source).slice(0, Math.min(CLASSIFY_ROUND, source.length));
    const generated: ClassifyItem[] = picked.map((lab) => {
      const ch = generateLabChallenge(lab);
      return { lab, ...ch };
    });
    setHitLimit(false);
    setItems(generated);
    setIdx(0);
    setChosen(null);
    setCombo(0);
    setBestCombo(0);
    setCorrectCount(0);
    setClassifyDone(false);
    setReview([]);
    startedAt.current = Date.now();
    recordedRef.current = false;
    setMode('classify');
  };

  const answerClassify = (pick: LabClassification) => {
    if (chosen !== null || !items[idx]) return;
    const current = items[idx];
    const isCorrect = pick === current.classification;
    setChosen(pick);
    const nextCombo = isCorrect ? combo + 1 : 0;
    setCombo(nextCombo);
    setBestCombo((b) => Math.max(b, nextCombo));
    if (isCorrect) setCorrectCount((c) => c + 1);

    setReview((r) => [
      ...r,
      {
        id: `${current.lab.id}-${idx}`,
        prompt: `${current.lab.test}: ${current.formattedValue} ${current.lab.unit}`,
        correct: isCorrect,
        yourAnswer: pick.toUpperCase(),
        correctAnswer: current.classification.toUpperCase(),
        explanation: `Normal range: ${current.lab.range}${current.lab.note ? ` — ${current.lab.note}` : ''} (${current.lab.reference})`,
        tag: current.lab.group,
      },
    ]);

    absorb(
      record({
        type: 'answer',
        subject: 'NP3',
        category: 'theory',
        correct: isCorrect,
        combo: nextCombo,
        source: 'run',
      }),
    );
  };

  const nextClassify = () => {
    if (idx < items.length - 1) {
      if (!isPro && idx + 1 >= initialRemainingRef.current) {
        recordedRef.current = true;
        recordStudyActivity({
          questionsAnswered: idx + 1,
          correct: correctCount,
          seconds: Math.max(1, (Date.now() - startedAt.current) / 1000),
        });
        setHitLimit(true);
        return;
      }
      setIdx((i) => i + 1);
      setChosen(null);
      return;
    }
    if (!recordedRef.current) {
      recordedRef.current = true;
      absorb(record({ type: 'run_complete', correct: correctCount, total: items.length }));
      recordStudyActivity({
        questionsAnswered: items.length,
        correct: correctCount,
        seconds: Math.max(1, (Date.now() - startedAt.current) / 1000),
      });
    }
    setClassifyDone(true);
  };

  useEffect(() => {
    if (mode !== 'classify' || classifyDone || chosen !== null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      const k = e.key.toLowerCase();
      if (k === '1' || k === 'l') answerClassify('low');
      else if (k === '2' || k === 'n') answerClassify('normal');
      else if (k === '3' || k === 'h') answerClassify('high');
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  if (!isPro && (hitLimit || (mode === 'setup' && remainingQuestions <= 0))) {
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

  if (mode === 'setup') {
    return (
      <PageWrapper>
        <div className="max-w-2xl w-full mx-auto">
          <GameHeader title="Lab Values" onExit={exit} right={<CoinBalance coins={coins} />} />
          <Card className="p-6 space-y-5">
            <div>
              <p className="text-sm text-slate-600 dark:text-slate-300">
                Drill {LAB_VALUES.length} adult normal reference ranges and high-yield therapeutic drug levels used in Philippine NLE review.
              </p>
            </div>

            <div>
              <label htmlFor="lab-group-select" className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
                Focus group
              </label>
              <select
                id="lab-group-select"
                value={groupFilter}
                onChange={(e) => setGroupFilter(e.target.value as 'ALL' | LabGroup)}
                className="w-full min-h-[44px] rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-sm text-slate-800 dark:text-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              >
                <option value="ALL">All groups ({LAB_VALUES.length} tests)</option>
                {LAB_GROUPS.map((g) => {
                  const count = LAB_VALUES.filter((l) => l.group === g).length;
                  return (
                    <option key={g} value={g}>
                      {g} ({count})
                    </option>
                  );
                })}
              </select>
            </div>

            <div className="grid sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={startClassify}
                className="text-left rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 hover:border-blue-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 transition-colors"
              >
                <div className="inline-flex p-2.5 rounded-xl bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 mb-3">
                  <FlaskConical className="w-5 h-5" aria-hidden />
                </div>
                <p className="font-display font-bold text-base text-slate-900 dark:text-slate-50">
                  High, low or normal?
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  10 generated lab results per round. Decide if each value is low, normal, or high.
                </p>
              </button>

              <button
                type="button"
                onClick={startMatch}
                className="text-left rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 hover:border-blue-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 transition-colors"
              >
                <div className="inline-flex p-2.5 rounded-xl bg-teal-50 dark:bg-teal-950/40 text-teal-600 dark:text-teal-400 mb-3">
                  <Puzzle className="w-5 h-5" aria-hidden />
                </div>
                <p className="font-display font-bold text-base text-slate-900 dark:text-slate-50">
                  Match the ranges
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  Pair {Math.min(MATCH_PAIRS, matchPool.length)} lab tests with their adult normal reference ranges.
                </p>
              </button>
            </div>

            <FreeQuestionsHint />
          </Card>
        </div>
      </PageWrapper>
    );
  }

  if (mode === 'match') {
    const tile = (id: string, selected: boolean) => {
      const isMatched = matched.has(id);
      const isWrong = wrong && selected;
      return `w-full min-h-[52px] text-left rounded-xl border px-3 py-2.5 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
        isMatched
          ? 'border-green-600/40 bg-green-50 text-green-800 dark:bg-green-950/30 dark:text-green-300'
          : isWrong
            ? 'border-red-500 bg-red-50 text-red-800 dark:bg-red-950/30 dark:text-red-300'
            : selected
              ? 'border-blue-500 bg-blue-50 text-slate-900 dark:bg-slate-800 dark:text-slate-50'
              : 'border-slate-200 bg-white text-slate-800 hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100'
      }`;
    };

    const shake = (on: boolean) => (on && !reduceMotion ? { x: [0, -6, 6, -4, 4, 0] } : { x: 0 });

    return (
      <PageWrapper>
        <div className="max-w-3xl w-full mx-auto">
          <GameHeader
            title="Lab Values · Match"
            onExit={exit}
            right={
              <>
                <CoinBalance coins={coins} />
                <span
                  className="inline-flex items-center gap-1 text-sm font-semibold tabular-nums text-slate-600 dark:text-slate-300"
                  aria-label={`Time ${fmt(seconds)}`}
                >
                  <Timer className="w-4 h-4" aria-hidden />
                  {fmt(seconds)}
                </span>
              </>
            }
          />

          {matchDone ? (
            <Card className="p-6 max-w-md mx-auto text-center space-y-3">
              <p className="flex items-center justify-center gap-2 font-display font-bold text-xl text-slate-900 dark:text-slate-50">
                <Check className="w-6 h-6 text-green-600" aria-hidden />
                All {matchEntries.length} pairs matched
              </p>
              <p className="text-sm text-slate-600 dark:text-slate-300">Time {fmt(seconds)}</p>
              <p className="font-display font-bold text-lg text-blue-600 dark:text-blue-400">+{xp} XP</p>
              <GameReview
                title="Review the ranges"
                items={matchEntries.map((e): ReviewItem => {
                  const hadMiss = Boolean(misses[e.id]?.length);
                  const usedHint = hinted.has(e.id);
                  return {
                    id: e.id,
                    prompt: e.test,
                    correct: !hadMiss && !usedHint,
                    yourAnswer: usedHint
                      ? 'Revealed with a hint'
                      : hadMiss
                        ? `First paired with "${misses[e.id][0]}"`
                        : 'Matched on the first try',
                    correctAnswer: e.range,
                    explanation: `${e.range}${e.note ? ` — ${e.note}` : ''} (${e.reference})`,
                    tag: e.group,
                  };
                })}
              />
              <div className="flex flex-wrap justify-center gap-2.5 pt-2">
                <Button variant="accent" onClick={startMatch}>New round</Button>
                <Button variant="secondary" onClick={() => setMode('setup')}>Change mode</Button>
                <Button variant="secondary" onClick={exit}>Back to Play</Button>
              </div>
            </Card>
          ) : (
            <>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <p className="text-sm text-slate-600 dark:text-slate-300">
                  Tap a lab test, then its normal reference range.
                </p>
                <Button
                  size="sm"
                  variant="secondary"
                  onClick={revealPair}
                  disabled={wrong || unmatched.length === 0 || !canAffordHint}
                  title={
                    canAffordHint
                      ? `Auto-match one pair (${hintPrice} coins)`
                      : `Needs ${hintPrice} coins. Answer questions to earn more.`
                  }
                >
                  <Lightbulb className="w-4 h-4 mr-1" aria-hidden />
                  Reveal a pair
                  <span className="ml-1.5 inline-flex items-center gap-0.5 text-amber-700 dark:text-amber-400">
                    <CoinIcon className="w-3.5 h-3.5" />
                    {hintPrice}
                  </span>
                </Button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <ul className="space-y-2" aria-label="Lab tests">
                  {testColumn.map((e) => (
                    <li key={e.id}>
                      <motion.button
                        animate={shake(wrong && selectedTest === e.id)}
                        transition={{ duration: 0.4 }}
                        className={`${tile(e.id, selectedTest === e.id)} font-display font-bold`}
                        disabled={matched.has(e.id) || wrong}
                        aria-pressed={selectedTest === e.id}
                        onClick={() => selectTestTile(e.id)}
                      >
                        {matched.has(e.id) && <Check className="inline w-4 h-4 mr-1 -mt-0.5" aria-label="Matched" />}
                        <span>{e.test}</span>
                        <span className="block text-[11px] font-sans font-medium text-slate-500 dark:text-slate-400 mt-0.5">
                          {e.group}
                        </span>
                      </motion.button>
                    </li>
                  ))}
                </ul>
                <ul className="space-y-2" aria-label="Reference ranges">
                  {rangeColumn.map((e) => (
                    <li key={e.id}>
                      <motion.button
                        animate={shake(wrong && selectedRange === e.id)}
                        transition={{ duration: 0.4 }}
                        className={`${tile(e.id, selectedRange === e.id)} tabular-nums`}
                        disabled={matched.has(e.id) || wrong}
                        aria-pressed={selectedRange === e.id}
                        onClick={() => selectRangeTile(e.id)}
                      >
                        {e.range}
                      </motion.button>
                    </li>
                  ))}
                </ul>
              </div>
            </>
          )}
        </div>
      </PageWrapper>
    );
  }

  // --- Classify mode ("High, low or normal?") ---
  if (classifyDone) {
    const badgeNames = badges.map((id) => BADGES.find((b) => b.id === id)?.name ?? id);
    return (
      <PageWrapper>
        <div className="max-w-2xl w-full mx-auto">
          <GameHeader title="Lab Values · Complete" onExit={exit} />
          <Card className="p-6 max-w-md mx-auto text-center space-y-4">
            <p className="font-display font-bold text-4xl text-slate-900 dark:text-slate-50">
              {correctCount}/{items.length}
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
              <Button variant="accent" onClick={startClassify}>Play again</Button>
              <Button variant="secondary" onClick={() => setMode('setup')}>Change mode</Button>
              <Button variant="secondary" onClick={exit}>Back to Play</Button>
            </div>
          </Card>
        </div>
      </PageWrapper>
    );
  }

  const current = items[idx];
  const answered = chosen !== null;
  const isCorrect = chosen === current.classification;

  return (
    <PageWrapper>
      <div className="max-w-2xl w-full mx-auto">
        <GameHeader
          title="Lab Values"
          onExit={exit}
          right={
            <>
              <CoinBalance coins={coins} />
              <span
                className="inline-flex items-center gap-1 text-sm font-semibold text-blue-600 dark:text-blue-400"
                aria-label={`Combo ${combo}`}
              >
                <Flame className="w-4 h-4" aria-hidden />x{combo}
              </span>
              <span className="text-sm font-semibold text-slate-600 dark:text-slate-300 tabular-nums">
                {idx + 1}/{items.length}
              </span>
            </>
          }
        />

        <div className="space-y-4">
          <Card className="p-5 md:p-6">
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold uppercase tracking-wider bg-teal-50 text-teal-700 dark:bg-teal-950/40 dark:text-teal-300">
                {current.lab.group}
              </span>
            </div>

            <h2 className="font-display font-bold text-lg md:text-xl text-slate-900 dark:text-slate-50">
              {current.lab.test}
            </h2>

            <div className="my-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60 px-4 py-5 text-center">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Client result
              </p>
              <p className="mt-1 font-display font-bold text-3xl md:text-4xl tabular-nums text-slate-900 dark:text-slate-50">
                {current.formattedValue}{' '}
                <span className="text-lg md:text-xl font-semibold text-slate-500 dark:text-slate-400">
                  {current.lab.unit}
                </span>
              </p>
            </div>

            <div className="grid grid-cols-3 gap-2.5">
              {CLASSIFY_OPTIONS.map((opt) => {
                const Icon = opt.icon;
                const isSelected = chosen === opt.id;
                const isRightChoice = answered && opt.id === current.classification;
                const isWrongChoice = answered && isSelected && !isCorrect;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    disabled={answered}
                    onClick={() => answerClassify(opt.id)}
                    className={`min-h-[56px] flex flex-col items-center justify-center gap-1 rounded-xl border px-3 py-3 text-sm font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                      isRightChoice
                        ? 'border-green-600 bg-green-50 text-green-800 dark:bg-green-950/40 dark:text-green-300'
                        : isWrongChoice
                          ? 'border-red-500 bg-red-50 text-red-800 dark:bg-red-950/40 dark:text-red-300'
                          : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 hover:border-blue-500 disabled:opacity-60'
                    }`}
                  >
                    <Icon className="w-4 h-4" aria-hidden />
                    <span>{opt.label}</span>
                  </button>
                );
              })}
            </div>
          </Card>

          {answered && (
            <Card className="p-5" borderType={isCorrect ? 'success' : 'danger'}>
              <p
                role="status"
                className={`flex items-center gap-2 font-semibold ${
                  isCorrect ? 'text-green-700 dark:text-green-400' : 'text-red-700 dark:text-red-400'
                }`}
              >
                {isCorrect ? <CheckCircle2 className="w-5 h-5" aria-hidden /> : <XCircle className="w-5 h-5" aria-hidden />}
                {isCorrect
                  ? 'Correct!'
                  : `Not quite — ${current.formattedValue} ${current.lab.unit} is ${current.classification.toUpperCase()}.`}
              </p>
              <p className="mt-2.5 text-sm text-slate-800 dark:text-slate-200">
                <span className="font-semibold">Normal range:</span> {current.lab.range}
              </p>
              {current.lab.note && (
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{current.lab.note}</p>
              )}
              <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">Source: {current.lab.reference}</p>
            </Card>
          )}

          {answered && (
            <div className="flex justify-end">
              <Button variant="accent" onClick={nextClassify} autoFocus>
                {idx < items.length - 1 ? 'Next result' : 'See results'}
              </Button>
            </div>
          )}
        </div>
      </div>
    </PageWrapper>
  );
};

export default LabValues;
