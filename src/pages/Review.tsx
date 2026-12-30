import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Check, RotateCcw, X } from 'lucide-react';
import { PageWrapper } from '../components/layout/PageWrapper';
import { Button } from '../components/common/Button';
import { Card } from '../components/common/Card';
import { InlineLoader } from '../components/common/Loader';
import { Ody } from '../components/common/Ody';
import { RichText } from '../components/common/RichText';
import { ProgressBar } from '../components/quiz/ProgressBar';
import { QuestionCard } from '../components/quiz/QuestionCard';
import { flashcardsOf, glossaryOf } from '../data/content';
import { findQuestion, getPool, subjectOf } from '../data/questionBank';
import { loadBoardQuestions } from '../data/boardQuestions';
import { loadSrs } from '../game/srs';
import { dateKey } from '../game/random';
import { recordEvents } from '../game/store';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { logMistake, recordStudyActivity } from '../lib/activity';
import { celebrate } from '../lib/celebrate';
import { buildOdySnapshot } from '../lib/odySnapshot';
import { dueItems, finishReview, isCardId, itemSubject, pickFresh, pickSession, prepareReview, readReviewLog, recordReview, reviewSummary, SESSION_MIN, unschedule } from '../lib/review';
import { isCorrectAnswer, shuffleChoices, toggleOption, isSata } from '../lib/sata';
import { markTopicPracticed } from '../lib/studyPlanStore';
import { useTrack, type Track } from '../lib/tracks';
import { shuffleArray } from '../lib/utils';
import type { Bookmark, Question, QuizSession } from '../types';
import type { Figure } from '../types/figure';
import { FigureView } from '../components/figures/LazyFigure';

interface ReviewCard {
  id: string;
  subject: string;
  prompt: string;
  answer: string;
  detail?: string;
  math?: boolean;
  figure?: Figure;
}
type Item = { kind: 'question'; fresh: boolean; q: Question } | { kind: 'card'; card: ReviewCard };

/** Topics the person gets wrong most, weakest first. */
function weakTopics(track: Track): string[] {
  return buildOdySnapshot({ track: track.id, subjects: track.subjects, examMonth: null })
    .topics.filter((t) => t.mistakes > 0 || (t.accuracy !== null && t.accuracy < 80))
    .slice(0, 3)
    .map((t) => t.topic);
}

function seenIds(): Set<string> {
  const seen = new Set(Object.keys(loadSrs(localStorage)));
  try {
    const history = JSON.parse(localStorage.getItem('cpa-quiz-history') ?? '[]') as QuizSession[];
    for (const s of history) for (const q of s?.questions ?? []) if (q?.id) seen.add(q.id);
  } catch {
    // no history to skip
  }
  return seen;
}

/** Builds a session from what's due, topped up with new questions the first time each day. */
async function buildSession(track: Track): Promise<Item[]> {
  const today = dateKey();
  prepareReview(track.subjects);
  const cards = new Map<string, ReviewCard>();
  for (const g of glossaryOf(track.subjects)) cards.set(g.id, { id: g.id, subject: g.subjectCode, prompt: g.clue, answer: g.answer, detail: g.meaning, math: g.math });
  for (const f of flashcardsOf(track.subjects)) cards.set(f.id, { id: f.id, subject: f.subjectCode, prompt: f.question, answer: f.answer, math: f.math, figure: f.figure });

  const resolve = (id: string): Item | null => {
    if (isCardId(id)) {
      const card = cards.get(id);
      return card ? { kind: 'card', card } : null;
    }
    const q = findQuestion(id);
    return q ? { kind: 'question', fresh: false, q: shuffleChoices(q) } : null;
  };

  let due = dueItems(loadSrs(localStorage), track.subjects, today);
  let items: Item[] = [];
  // Items retired from the bank can't be shown: drop them so they don't hold places forever.
  for (let tries = 0; tries < 5; tries++) {
    const ids = pickSession(due);
    await loadBoardQuestions(ids);
    const found = ids.map((id) => ({ id, item: resolve(id) }));
    items = found.flatMap((f) => (f.item ? [f.item] : []));
    const gone = found.filter((f) => !f.item).map((f) => f.id);
    if (gone.length === 0) break;
    // A mock board item may only be missing because the device is offline, so it stays scheduled.
    unschedule(gone.filter((id) => !/-b\d+-/.test(id)));
    due = due.filter((id) => !gone.includes(id));
  }
  if (readReviewLog().done[track.id] !== today) {
    const pool = getPool('ALL', 'all', null, track.subjects, true);
    const fresh = pickFresh(pool, SESSION_MIN - items.length, weakTopics(track), seenIds(), shuffleArray);
    items.push(...fresh.map((q): Item => ({ kind: 'question', fresh: true, q: shuffleChoices(q) })));
  }
  return items;
}

/** Today's Review: one short session of due mistakes and cards, plus a few new questions. */
export const Review: React.FC = () => {
  const track = useTrack();
  const [round, setRound] = useState(0);
  const [items, setItems] = useState<Item[] | null>(null);

  useEffect(() => {
    let live = true;
    setItems(null);
    buildSession(track).then((x) => live && setItems(x));
    return () => {
      live = false;
    };
  }, [track, round]);

  if (!items) return <InlineLoader label="Picking today’s items" />;
  return <Session key={round} items={items} track={track} onMore={() => setRound((r) => r + 1)} />;
};

const Session: React.FC<{ items: Item[]; track: Track; onMore: () => void }> = ({ items, track, onMore }) => {
  const navigate = useNavigate();
  const [bookmarks, setBookmarks] = useLocalStorage<Bookmark[]>('cpa-bookmarks', []);
  const [pos, setPos] = useState(0);
  const [pick, setPick] = useState<number | undefined>(undefined);
  const [checked, setChecked] = useState(false);
  const [right, setRight] = useState(0);
  const combo = useRef(0);
  const lastTick = useRef(Date.now());
  const seconds = useRef(0);
  const finished = pos >= items.length;

  const logTime = () => {
    if (seconds.current <= 0) return;
    recordStudyActivity({ questionsAnswered: 0, correct: 0, seconds: seconds.current });
    seconds.current = 0;
  };
  useEffect(() => logTime, []);

  /** Saved per item, so leaving halfway keeps what was done. */
  const save = (correct: boolean) => {
    const now = Date.now();
    // An idle tab shouldn't count as study time.
    seconds.current += Math.min(180, (now - lastTick.current) / 1000);
    lastTick.current = now;
    if (correct) setRight((n) => n + 1);
    recordStudyActivity({ questionsAnswered: 1, correct: correct ? 1 : 0, seconds: 0 });
  };

  const item = items[pos];
  const next = () => {
    setPick(undefined);
    setChecked(false);
    if (pos === items.length - 1) {
      logTime();
      // Before the last step renders, so the end screen counts today as done.
      if (finishReview(track.id)) {
        recordEvents([{ type: 'review_complete' }]);
        celebrate('confetti');
      }
    }
    setPos((p) => p + 1);
  };

  const check = () => {
    if (item?.kind !== 'question' || pick === undefined || checked) return;
    const { q } = item;
    const correct = isCorrectAnswer(q, pick);
    setChecked(true);
    save(correct);
    if (correct) recordReview(q.id, true);
    else logMistake({ questionId: q.id, subjectCode: subjectOf(q.id), userAnswer: pick });
    combo.current = correct ? combo.current + 1 : 0;
    recordEvents([{ type: 'answer', subject: subjectOf(q.id), category: q.category ?? 'theory', correct, combo: combo.current, source: 'review' }]);
    if (q.topic) markTopicPracticed(subjectOf(q.id), q.topic, 1);
  };

  const rate = (gotIt: boolean) => {
    if (item?.kind !== 'card') return;
    save(gotIt);
    recordReview(item.card.id, gotIt);
    recordEvents([{ type: 'swipe_review', gotIt }]);
    next();
  };

  const summary = useMemo(() => (finished ? reviewSummary(track) : null), [finished, track]);

  if (summary) {
    return (
      <PageWrapper>
        <Card className="max-w-md w-full mx-auto p-6 md:p-8 text-center">
          <Ody expression="celebrate" size={120} className="mx-auto mb-4" />
          <h1 className="font-display font-bold text-2xl text-slate-900 dark:text-slate-50">
            {items.length === 0 ? 'You’re all caught up' : 'Today’s review is done'}
          </h1>
          {items.length > 0 && (
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
              You got {right} of {items.length} right.
            </p>
          )}
          <p className="mt-4 rounded-xl bg-blue-50 dark:bg-blue-950/30 px-4 py-3 text-sm font-semibold text-slate-800 dark:text-slate-100">
            {summary.tomorrow > 0
              ? `${summary.tomorrow} ${summary.tomorrow === 1 ? 'item comes' : 'items come'} back tomorrow, before you forget ${summary.tomorrow === 1 ? 'it' : 'them'}.`
              : 'Tomorrow we’ll have new questions from your weak topics.'}
          </p>
          <div className="mt-6 space-y-2.5">
            {summary.total > 0 && (
              <Button variant="accent" fullWidth onClick={onMore}>
                Keep going: {summary.total} more
              </Button>
            )}
            <Button variant={summary.total > 0 ? 'secondary' : 'accent'} fullWidth onClick={() => navigate('/')}>
              Back to Home
            </Button>
          </div>
        </Card>
      </PageWrapper>
    );
  }

  const label = item.kind === 'card' ? 'Card' : item.fresh ? 'New question' : 'Past mistake';
  return (
    <PageWrapper>
      <div className="max-w-3xl w-full mx-auto">
        <div className="flex items-center justify-between gap-3 mb-4">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="-ml-2 flex items-center gap-1.5 rounded-lg p-2 text-sm font-semibold text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200"
          >
            <X className="w-4 h-4" aria-hidden /> Exit
          </button>
          <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">{label}</span>
        </div>
        <ProgressBar current={pos + 1} total={items.length} />

        <div className="mt-6">
          {item.kind === 'question' ? (
            <>
              {item.q.situation && (
                <p className="mb-4 border-l-2 border-slate-200 pl-3 text-sm leading-relaxed text-slate-600 whitespace-pre-line dark:border-slate-700 dark:text-slate-300">
                  {item.q.situation}
                </p>
              )}
              <QuestionCard
                key={item.q.id}
                question={item.q}
                selectedIdx={pick}
                showFeedback={checked}
                isBookmarked={bookmarks.some((b) => b.questionId === item.q.id)}
                onBookmarkToggle={() =>
                  setBookmarks((prev) =>
                    prev.some((b) => b.questionId === item.q.id)
                      ? prev.filter((b) => b.questionId !== item.q.id)
                      : [...prev, { questionId: item.q.id, subjectCode: subjectOf(item.q.id), timestamp: Date.now() }],
                  )
                }
                onSelectOption={(idx) => !checked && setPick((p) => (isSata(item.q) ? toggleOption(p, idx) : idx))}
              />
              <div className="flex items-center justify-between gap-3 pt-5">
                <p role="status" className="text-sm font-semibold text-slate-600 dark:text-slate-300">
                  {checked && (isCorrectAnswer(item.q, pick) ? 'Correct' : 'Not yet. This one comes back tomorrow.')}
                </p>
                {checked ? (
                  <Button variant="accent" onClick={next}>
                    {pos === items.length - 1 ? 'Finish' : 'Next'} <ArrowRight className="w-4 h-4 ml-1.5" aria-hidden />
                  </Button>
                ) : (
                  <Button variant="accent" disabled={pick === undefined} onClick={check}>Check answer</Button>
                )}
              </div>
            </>
          ) : (
            <>
              <button
                type="button"
                onClick={() => setChecked(true)}
                aria-label={checked ? 'Answer shown' : 'Show answer'}
                className="flex min-h-[260px] w-full flex-col rounded-2xl border border-slate-200 bg-white p-6 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:border-slate-800 dark:bg-slate-900"
              >
                <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">{itemSubject(item.card.id) ?? item.card.subject}</span>
                <p className="mt-3 text-lg font-semibold leading-relaxed text-slate-900 dark:text-slate-50">
                  <RichText text={item.card.prompt} math={item.card.math} />
                </p>
                {item.card.figure && <FigureView figure={item.card.figure} className="mt-3" />}
                <div className="mt-auto pt-6">
                  {checked ? (
                    <>
                      <p className="break-words font-display text-xl font-bold text-blue-600 dark:text-blue-400">
                        <RichText text={item.card.answer} math={item.card.math} />
                      </p>
                      {item.card.detail && (
                        <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                          <RichText text={item.card.detail} math={item.card.math} />
                        </p>
                      )}
                    </>
                  ) : (
                    <p className="text-sm text-slate-500 dark:text-slate-400">Say the answer in your head, then tap to check.</p>
                  )}
                </div>
              </button>
              {checked ? (
                <div className="mt-4 grid grid-cols-2 gap-3">
                  <Button variant="secondary" className="h-12" onClick={() => rate(false)}>
                    <RotateCcw className="w-4 h-4 mr-2" aria-hidden /> Not yet
                  </Button>
                  <Button variant="accent" className="h-12" onClick={() => rate(true)}>
                    <Check className="w-4 h-4 mr-2" aria-hidden /> Got it
                  </Button>
                </div>
              ) : (
                <Button variant="accent" fullWidth className="mt-4 h-12" onClick={() => setChecked(true)}>Show answer</Button>
              )}
            </>
          )}
        </div>
      </div>
    </PageWrapper>
  );
};
export default Review;
