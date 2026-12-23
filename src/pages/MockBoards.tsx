import React, { useEffect, useMemo, useState } from 'react';
import { Navigate, useNavigate, useParams } from 'react-router-dom';
import { AlertCircle, ArrowLeft, CheckCircle2, ChevronLeft, ChevronRight, Clock, Crown, Lock, XCircle, LockOpen } from 'lucide-react';
import { PageWrapper } from '../components/layout/PageWrapper';
import { Card } from '../components/common/Card';
import { Button } from '../components/common/Button';
import { Timer } from '../components/quiz/Timer';
import { QuestionStem } from '../components/quiz/QuestionStem';
import { UpgradePrompt } from '../components/plan/UpgradePrompt';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { useIsPro } from '../lib/plan';
import { useTrack, type Track } from '../lib/tracks';
import { paperMinutesFor, papersFor } from '../lib/mockExam';
import subjectsData from '../data/subjects.json';
import { OPTION_LETTERS, isCorrectAnswer } from '../lib/sata';
import { recordStudyActivity } from '../lib/activity';
import { recordEvents } from '../game/store';
import { AVAILABLE_BOARDS, loadPaper } from '../data/mockBoards';
import {
  BOARD_COUNT,
  BOARD_DAYS,
  BOARD_PAPERS,
  MOCK_BOARDS_KEY,
  PAPER_SECONDS,
  PASS_AVERAGE,
  PASS_MINIMUM,
  boardDone,
  boardLock,
  boardTier,
  dayOf,
  nextPaper,
  nleResult,
  paperDone,
  secondsLeft,
  type BoardPaper,
  type BoardsProgress,
  type PaperProgress,
} from '../lib/mockBoards';
import type { Question, Situation } from '../types';

type Item = Question & { situation: string; situationNo: number };

const TIER_LABEL = { 1: 'Standard', 2: 'Harder', 3: 'Hardest' } as const;

function useBoardsProgress() {
  return useLocalStorage<BoardsProgress>(MOCK_BOARDS_KEY, {});
}

const BackLink: React.FC<{ to: string; label?: string }> = ({ to, label = 'Back' }) => {
  const navigate = useNavigate();
  return (
    <button
      onClick={() => navigate(to)}
      className="flex items-center gap-1.5 text-xs font-bold text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors mb-6"
    >
      <ArrowLeft className="w-4 h-4" /> {label}
    </button>
  );
};

const SUBJECT_NAMES = Object.fromEntries((subjectsData as { code: string; name: string }[]).map((s) => [s.code, s.name]));

const LetMockBoardsComingSoon: React.FC<{ track: Track }> = ({ track }) => {
  const navigate = useNavigate();
  const papers = papersFor(track) ?? {};
  const major = track.subjects.find((s) => s !== 'LGE' && s !== 'LPE');
  const levelLabel = major ? `Secondary · ${SUBJECT_NAMES[major] ?? major}` : 'Elementary';
  const minPaper = track.mock.minPaper ?? 50;

  return (
    <PageWrapper>
      <BackLink to="/" />
      <h1 className="font-display font-bold text-2xl text-slate-900 dark:text-slate-50">Mock Boards</h1>
      <p className="text-sm font-semibold text-slate-600 dark:text-slate-300 mt-1">{levelLabel}</p>
      <p className="mt-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
        {track.mock.passing}% average, no test below {minPaper}%.
      </p>

      <Card className="mt-6 p-6 md:p-8 max-w-xl">
        <p className="font-display font-bold text-lg text-slate-900 dark:text-slate-50">LET mock boards are coming soon</p>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1.5">
          Full curated LET board sittings are not ready yet. You can still take timed per-paper mock exams drawn fresh from your papers:
        </p>
        <ul className="mt-4 space-y-1.5 text-xs font-semibold text-slate-600 dark:text-slate-300">
          {Object.entries(papers).map(([code, items]) => (
            <li key={code}>
              · {code} ({SUBJECT_NAMES[code] ?? code}) · {items} items · {paperMinutesFor(track.mock, code as keyof typeof papers) / 60} hours
            </li>
          ))}
        </ul>
        <Button className="mt-6" onClick={() => navigate('/mock-exam')}>
          Go to timed Mock Exam
        </Button>
      </Card>
    </PageWrapper>
  );
};

/** Routes: /mock-boards, /mock-boards/:board, /mock-boards/:board/:paper. NLE boards + LET coming-soon state. */
export const MockBoards: React.FC = () => {
  const track = useTrack();
  const { board, paper } = useParams();
  if (track.id === 'let') return <LetMockBoardsComingSoon track={track} />;
  if (track.id !== 'nle') return <Navigate to="/mock-exam" replace />;
  const n = Number(board);
  if (!board) return <BoardList />;
  if (!Number.isInteger(n) || n < 1 || n > BOARD_COUNT) return <Navigate to="/mock-boards" replace />;
  const code = paper?.toUpperCase() as BoardPaper | undefined;
  if (paper && !BOARD_PAPERS.includes(code!)) return <Navigate to={`/mock-boards/${n}`} replace />;
  return <BoardGate board={n} paper={code} />;
};

const BoardList: React.FC = () => {
  const navigate = useNavigate();
  const isPro = useIsPro();
  const [progress] = useBoardsProgress();
  return (
    <PageWrapper>
      <BackLink to="/" />
      <h1 className="font-display font-bold text-2xl text-slate-900 dark:text-slate-50">Mock Boards</h1>
      <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 max-w-2xl">
        {BOARD_COUNT} full NLE mock boards. Each has the five papers, NP1 to NP5, 100 items and 2 hours each. Day 1 is NP1 to NP3
        and Day 2 is NP4 and NP5, or take all five in one go. Finish a board to open the next one. Each set of five boards is harder than the last.
      </p>
      <p className="mt-3 text-xs font-semibold text-slate-500 dark:text-slate-400">
        You pass when your average is {PASS_AVERAGE}% or higher and no paper is below {PASS_MINIMUM}%, the same rule as the real NLE.
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
        {Array.from({ length: BOARD_COUNT }, (_, i) => i + 1).map((b) => {
          const lock = boardLock(progress, b, { isPro, available: AVAILABLE_BOARDS });
          const result = nleResult(progress[b]);
          const done = boardDone(progress, b);
          const started = BOARD_PAPERS.some((p) => progress[b]?.[p]);
          const openable = lock === null || lock === 'pro';
          return (
            <button
              key={b}
              type="button"
              disabled={!openable}
              onClick={() => navigate(`/mock-boards/${b}`)}
              className="group text-left disabled:cursor-not-allowed"
            >
              <Card className={`p-5 h-full border-2 border-transparent transition-colors ${openable ? 'group-hover:border-blue-300 dark:group-hover:border-blue-800' : 'opacity-60'}`}>
                <div className="flex items-center justify-between">
                  <span className="font-display font-extrabold text-xl text-slate-900 dark:text-slate-50">Board {b}</span>
                  {lock === 'pro' ? (
                    <span className="flex items-center gap-1 text-[10px] font-extrabold uppercase tracking-wider text-amber-600"><Crown className="w-3.5 h-3.5" /> Pro</span>
                  ) : lock ? (
                    <Lock className="w-4 h-4 text-slate-400" />
                  ) : (
                    <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-blue-600 group-hover:translate-x-1 transition-all" />
                  )}
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  {TIER_LABEL[boardTier(b)]} · 500 items · 5 papers{b === 1 ? ' · Free' : ''}
                </p>
                <p className="mt-3 text-xs font-bold">
                  {lock === 'soon' ? (
                    <span className="text-slate-400">Coming soon</span>
                  ) : lock === 'previous' ? (
                    <span className="text-slate-400">Finish Board {b - 1} to open</span>
                  ) : done ? (
                    result.passed ? (
                      <span className="text-emerald-600">Passed · {result.average}% average</span>
                    ) : (
                      <span className="text-red-600">Not passed · {result.average}% average</span>
                    )
                  ) : started ? (
                    <span className="text-blue-600">In progress · next {nextPaper(progress, b)}</span>
                  ) : (
                    <span className="text-slate-600 dark:text-slate-300">Not started</span>
                  )}
                </p>
              </Card>
            </button>
          );
        })}
      </div>
    </PageWrapper>
  );
};

/** Checks the board can be opened, then shows the overview, or loads one paper and shows it. */
const BoardGate: React.FC<{ board: number; paper?: BoardPaper }> = ({ board, paper }) => {
  const isPro = useIsPro();
  const [progress] = useBoardsProgress();
  const [data, setData] = useState<Situation[] | null>(null);
  const [error, setError] = useState(false);
  const lock = boardLock(progress, board, { isPro, available: AVAILABLE_BOARDS });

  useEffect(() => {
    if (lock !== null || !paper) return;
    let live = true;
    setData(null);
    loadPaper(board, paper).then((d) => live && setData(d)).catch(() => live && setError(true));
    return () => { live = false; };
  }, [board, paper, lock]);

  if (lock === 'pro') {
    return (
      <PageWrapper>
        <UpgradePrompt
          variant="modal"
          title={`Board ${board} is a Pro board`}
          message="Board 1 is free. Pro opens all 15 mock boards, each one harder than the last."
        />
      </PageWrapper>
    );
  }
  if (lock) return <Navigate to="/mock-boards" replace />;
  if (error) {
    return (
      <PageWrapper>
        <BackLink to="/mock-boards" />
        <p className="text-sm text-red-600">This board couldn't load. Check your connection and try again.</p>
      </PageWrapper>
    );
  }
  if (!paper) return <BoardOverview board={board} />;
  if (!data) {
    return (
      <PageWrapper>
        <div className="flex items-center justify-center min-h-[400px]">
          <p className="text-sm text-slate-400 font-bold animate-pulse">Loading Board {board} {paper}...</p>
        </div>
      </PageWrapper>
    );
  }
  const p = progress[board]?.[paper];
  if (paperDone(p)) return <PaperReview board={board} paper={paper} data={data} />;
  // Papers go in order, like the real exam.
  if (nextPaper(progress, board) !== paper) return <Navigate to={`/mock-boards/${board}`} replace />;
  return <PaperSession key={`${board}-${paper}`} board={board} paper={paper} data={data} />;
};

const BoardOverview: React.FC<{ board: number }> = ({ board }) => {
  const navigate = useNavigate();
  const [progress] = useBoardsProgress();
  const papers = progress[board];
  const next = nextPaper(progress, board);
  const result = nleResult(papers);
  const day1Done = BOARD_DAYS[0].every((p) => paperDone(papers?.[p]));
  const day2Started = BOARD_DAYS[1].some((p) => papers?.[p]);

  return (
    <PageWrapper>
      <BackLink to="/mock-boards" label="All boards" />
      <h1 className="font-display font-bold text-2xl text-slate-900 dark:text-slate-50">Mock Board {board}</h1>
      <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
        {TIER_LABEL[boardTier(board)]} difficulty · 5 papers · 100 items and 2 hours each. Answers are shown only after you submit a paper.
      </p>

      {result.average !== null && (
        <Card className={`mt-6 p-5 border-l-4 ${result.passed ? 'border-l-emerald-500' : 'border-l-red-500'}`}>
          <div className="flex items-center gap-3">
            {result.passed ? <CheckCircle2 className="w-8 h-8 text-emerald-500" /> : <XCircle className="w-8 h-8 text-red-500" />}
            <div>
              <p className="font-display font-bold text-lg text-slate-900 dark:text-slate-50">
                {result.passed ? 'Passed' : 'Not passed'} · {result.average}% average
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {result.passed
                  ? `Average of ${PASS_AVERAGE}% or more and every paper at ${PASS_MINIMUM}% or more.`
                  : [
                      result.average < PASS_AVERAGE ? `Your average is below ${PASS_AVERAGE}%.` : null,
                      result.below.length ? `${result.below.join(', ')} ${result.below.length > 1 ? 'are' : 'is'} below ${PASS_MINIMUM}%.` : null,
                    ].filter(Boolean).join(' ')}
              </p>
            </div>
          </div>
        </Card>
      )}

      {day1Done && !day2Started && (
        <Card className="mt-6 p-5 bg-blue-50/60 dark:bg-blue-950/20 border border-blue-100 dark:border-blue-900/40">
          <p className="text-sm font-bold text-slate-800 dark:text-slate-100">Day 1 is done.</p>
          <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">
            On the real NLE, Day 2 (NP4 and NP5) is the next day. Rest and come back, or take Day 2 now to see your board result sooner.
          </p>
        </Card>
      )}

      {BOARD_DAYS.map((papersOfDay, d) => (
        <section key={d} className="mt-6">
          <h2 className="text-xs font-extrabold uppercase tracking-wider text-slate-400 mb-3">Day {d + 1}</h2>
          <div className="grid gap-3">
            {papersOfDay.map((code) => {
              const p = papers?.[code];
              const isNext = next === code;
              const percent = result.percents[code];
              const running = p && !paperDone(p);
              return (
                <Card key={code} className="p-4 flex items-center justify-between gap-4">
                  <div>
                    <p className="font-display font-extrabold text-slate-900 dark:text-slate-50">{code}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {percent !== undefined ? (
                        <span className={percent < PASS_MINIMUM ? 'text-red-600 font-bold' : 'text-emerald-600 font-bold'}>
                          {p?.score}/{p?.total} · {percent}%
                        </span>
                      ) : running ? (
                        <span className="text-blue-600 font-bold">In progress</span>
                      ) : (
                        '100 items · 2 hours'
                      )}
                    </p>
                  </div>
                  {paperDone(p) ? (
                    <Button variant="secondary" onClick={() => navigate(`/mock-boards/${board}/${code.toLowerCase()}`)}>Review</Button>
                  ) : isNext ? (
                    <Button onClick={() => navigate(`/mock-boards/${board}/${code.toLowerCase()}`)}>{running ? 'Continue' : 'Start'}</Button>
                  ) : (
                    <Lock className="w-4 h-4 text-slate-300" />
                  )}
                </Card>
              );
            })}
          </div>
        </section>
      ))}

      {boardDone(progress, board) && board < BOARD_COUNT && (
        <Button className="mt-6" onClick={() => navigate('/mock-boards')}>
          <LockOpen className="w-4 h-4 mr-1.5" /> Board {board + 1} is open
        </Button>
      )}
    </PageWrapper>
  );
};

function itemsOf(data: Situation[]): Item[] {
  return data.flatMap((s, i) => s.questions.map((q) => ({ ...q, situation: s.text, situationNo: i + 1 })));
}

const PaperSession: React.FC<{ board: number; paper: BoardPaper; data: Situation[] }> = ({ board, paper, data }) => {
  const navigate = useNavigate();
  const [progress, setProgress] = useBoardsProgress();
  const items = useMemo(() => itemsOf(data), [data]);
  const p = progress[board]?.[paper];
  const [idx, setIdx] = useState(0);
  const [confirming, setConfirming] = useState(false);
  const [now, setNow] = useState(() => Date.now());

  const save = (next: PaperProgress) =>
    setProgress((prev) => ({ ...prev, [board]: { ...prev[board], [paper]: next } }));

  const finish = (current: PaperProgress) => {
    const score = items.reduce((a, q, i) => a + (isCorrectAnswer(q, current.answers[i]) ? 1 : 0), 0);
    const answered = Object.keys(current.answers).length;
    save({ ...current, finishedAt: Date.now(), score, total: items.length });
    if (answered > 0) {
      recordStudyActivity({ questionsAnswered: answered, correct: score, seconds: Math.min(PAPER_SECONDS, Math.round((Date.now() - current.startedAt) / 1000)) });
      let combo = 0;
      recordEvents(items.flatMap((q, i) => {
        const chosen = current.answers[i];
        if (chosen === undefined) return [];
        const correct = isCorrectAnswer(q, chosen);
        combo = correct ? combo + 1 : 0;
        return [{ type: 'answer' as const, subject: paper, category: q.category ?? 'theory', correct, combo, source: 'mock' as const }];
      }));
    }
    navigate(`/mock-boards/${board}`);
  };

  const left = p ? secondsLeft(p, now) : PAPER_SECONDS;
  useEffect(() => {
    if (!p) return;
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, [p]);
  useEffect(() => {
    if (p && left === 0) finish(p);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [left, p]);

  if (!p) {
    return (
      <PageWrapper>
        <BackLink to={`/mock-boards/${board}`} />
        <Card className="max-w-lg mx-auto p-6 md:p-8 text-center border-t-8 border-t-blue-600">
          <Clock className="w-10 h-10 text-blue-600 mx-auto mb-3" />
          <h1 className="font-display font-bold text-xl text-slate-900 dark:text-slate-50">Board {board} · {paper} · Day {dayOf(paper)}</h1>
          <ul className="text-sm text-slate-600 dark:text-slate-300 mt-4 space-y-2 text-left">
            <li>· {items.length} items in 20 situations, 2 hours.</li>
            <li>· The clock keeps running if you leave the page, like the real exam. Your answers are saved as you go.</li>
            <li>· Correct answers and explanations are shown after you submit.</li>
            <li>· When time runs out, the paper is submitted for you.</li>
          </ul>
          <Button className="mt-6" fullWidth onClick={() => save({ answers: {}, startedAt: Date.now() })}>
            Start {paper}
          </Button>
        </Card>
      </PageWrapper>
    );
  }

  const q = items[idx];
  const situationItems = items.flatMap((x, i) => (x.situationNo === q.situationNo ? [i + 1] : []));
  const answeredCount = Object.keys(p.answers).length;
  const pick = (option: number) => save({ ...p, answers: { ...p.answers, [idx]: option } });

  if (confirming) {
    return (
      <PageWrapper>
        <Card className="max-w-md w-full mx-auto p-6 md:p-8 text-center border-t-8 border-t-blue-600">
          <AlertCircle className="w-12 h-12 text-blue-600 mx-auto mb-4" />
          <h3 className="font-display font-bold text-lg text-slate-800 dark:text-slate-100 mb-2">Submit {paper}?</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed mb-6">
            You answered {answeredCount} of {items.length} items.
            {answeredCount < items.length && ` ${items.length - answeredCount} are still blank and will count as wrong.`} You can't change answers after submitting.
          </p>
          <div className="flex gap-3">
            <Button variant="secondary" onClick={() => setConfirming(false)} fullWidth>Go back</Button>
            <Button variant="success" onClick={() => finish(p)} fullWidth>Submit</Button>
          </div>
        </Card>
      </PageWrapper>
    );
  }

  return (
    <PageWrapper>
      <div className="flex justify-between items-center mb-6">
        <button
          onClick={() => navigate(`/mock-boards/${board}`)}
          className="flex items-center gap-1.5 text-xs font-bold text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Leave (clock keeps running)
        </button>
        <Timer time={left} isCountdown totalTime={PAPER_SECONDS} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div className="lg:col-span-3 space-y-6">
          <Card className="p-5 md:p-6 border-l-4 border-l-blue-600">
            <p className="text-[10px] font-extrabold tracking-wider text-blue-600 dark:text-blue-400 uppercase mb-2">
              {paper} · Situation {q.situationNo} · Items {situationItems[0]}&ndash;{situationItems[situationItems.length - 1]}
            </p>
            <p className="text-sm md:text-[15px] italic leading-relaxed text-slate-700 dark:text-slate-200 whitespace-pre-line">{q.situation}</p>
          </Card>
          <Card className="p-6">
            <span className="inline-block mb-4 text-[10px] font-extrabold px-2.5 py-1 rounded bg-blue-50 dark:bg-blue-950/20 text-blue-600 dark:text-blue-400">
              ITEM {idx + 1} OF {items.length}
            </span>
            <QuestionStem text={q.question} className="font-sans font-bold text-base md:text-lg text-slate-800 dark:text-slate-100 leading-relaxed mb-6" />
            <div className="grid grid-cols-1 gap-3">
              {q.options.map((option, o) => {
                const picked = p.answers[idx] === o;
                return (
                  <button
                    key={o}
                    onClick={() => pick(o)}
                    className={`w-full text-left flex items-start gap-4 p-4 rounded-xl border font-sans text-sm font-medium transition-all ${
                      picked
                        ? 'border-blue-600 bg-blue-50/20 text-blue-800 dark:border-blue-500 dark:bg-blue-950/10 dark:text-blue-300'
                        : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800/40'
                    }`}
                  >
                    <span className={`flex items-center justify-center w-7 h-7 rounded-lg text-xs font-bold shrink-0 border ${
                      picked ? 'bg-blue-600 border-blue-600 text-white' : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400'
                    }`}>
                      {OPTION_LETTERS[o]}
                    </span>
                    <span className="pt-0.5 leading-relaxed">{option}</span>
                  </button>
                );
              })}
            </div>
          </Card>
          <div className="flex justify-between items-center">
            <Button variant="secondary" disabled={idx === 0} onClick={() => setIdx(idx - 1)}>
              <ChevronLeft className="w-4 h-4 mr-1" /> Previous
            </Button>
            {idx === items.length - 1 ? (
              <Button variant="success" onClick={() => setConfirming(true)}>Submit {paper} <CheckCircle2 className="w-4 h-4 ml-1.5" /></Button>
            ) : (
              <Button onClick={() => setIdx(idx + 1)}>Next <ChevronRight className="w-4 h-4 ml-1" /></Button>
            )}
          </div>
        </div>

        <div>
          <Card className="p-5">
            <h4 className="font-display font-bold text-xs text-slate-800 dark:text-slate-100 uppercase tracking-wider pb-3 border-b border-slate-100 dark:border-slate-800/80 mb-4">
              Questions grid · {answeredCount}/{items.length}
            </h4>
            <div className="grid grid-cols-5 gap-2 max-h-[300px] overflow-y-auto pr-1">
              {items.map((x, i) => {
                const current = i === idx;
                const answered = p.answers[i] !== undefined;
                return (
                  <button
                    key={i}
                    onClick={() => setIdx(i)}
                    title={`Situation ${x.situationNo}`}
                    className={`h-8 rounded-lg ${x.situationNo === q.situationNo && !current ? 'ring-1 ring-blue-300 dark:ring-blue-800' : ''} flex items-center justify-center text-xs font-bold border transition-all ${
                      current
                        ? 'border-blue-600 bg-blue-600 text-white shadow-sm'
                        : answered
                          ? 'border-blue-200 bg-blue-50 text-blue-600 dark:border-blue-900/50 dark:bg-blue-950/20 dark:text-blue-400'
                          : 'border-slate-200 dark:border-slate-800 text-slate-400 dark:text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800'
                    }`}
                  >
                    {i + 1}
                  </button>
                );
              })}
            </div>
            <Button variant="ghost" fullWidth onClick={() => setConfirming(true)} className="mt-6 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300">
              Submit {paper}
            </Button>
          </Card>
        </div>
      </div>
    </PageWrapper>
  );
};

/** After a paper: every item with your answer, the key and the explanation. */
const PaperReview: React.FC<{ board: number; paper: BoardPaper; data: Situation[] }> = ({ board, paper, data }) => {
  const [progress] = useBoardsProgress();
  const p = progress[board]?.[paper]!;
  const items = useMemo(() => itemsOf(data), [data]);
  const [wrongOnly, setWrongOnly] = useState(false);
  const shown = items.map((q, i) => ({ q, i, correct: isCorrectAnswer(q, p.answers[i]) })).filter((x) => !wrongOnly || !x.correct);
  const percent = Math.round(((p.score ?? 0) / (p.total || items.length)) * 1000) / 10;

  return (
    <PageWrapper>
      <BackLink to={`/mock-boards/${board}`} label={`Board ${board}`} />
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display font-bold text-2xl text-slate-900 dark:text-slate-50">Board {board} · {paper} review</h1>
          <p className={`text-sm font-bold mt-1 ${percent < PASS_MINIMUM ? 'text-red-600' : 'text-emerald-600'}`}>{p.score}/{p.total} · {percent}%</p>
        </div>
        <label className="flex items-center gap-2 text-xs font-bold text-slate-600 dark:text-slate-300">
          <input type="checkbox" checked={wrongOnly} onChange={(e) => setWrongOnly(e.target.checked)} /> Show only wrong or blank items
        </label>
      </div>
      <div className="mt-6 space-y-4">
        {shown.map(({ q, i, correct }) => (
          <Card key={q.id} className={`p-5 border-l-4 ${correct ? 'border-l-emerald-500' : 'border-l-red-500'}`}>
            {(i === 0 || items[i - 1].situationNo !== q.situationNo || wrongOnly) && (
              <p className="text-xs italic text-slate-500 dark:text-slate-400 mb-3 whitespace-pre-line">
                <span className="not-italic font-bold">Situation {q.situationNo}:</span> {q.situation}
              </p>
            )}
            <p className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 mb-1">Item {i + 1} · {q.topic}</p>
            <QuestionStem text={q.question} className="font-bold text-sm text-slate-800 dark:text-slate-100 leading-relaxed mb-3" />
            <ul className="space-y-1.5 text-sm">
              {q.options.map((o, k) => {
                const isKey = k === q.answer;
                const isMine = p.answers[i] === k;
                return (
                  <li
                    key={k}
                    className={`flex gap-2 rounded-lg px-3 py-2 ${
                      isKey ? 'bg-emerald-50 text-emerald-800 dark:bg-emerald-950/30 dark:text-emerald-300' : isMine ? 'bg-red-50 text-red-700 dark:bg-red-950/30 dark:text-red-300' : 'text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    <span className="font-bold">{OPTION_LETTERS[k]}.</span>
                    <span className="flex-1">{o}</span>
                    {isKey && <span className="text-[10px] font-extrabold uppercase">Answer</span>}
                    {isMine && !isKey && <span className="text-[10px] font-extrabold uppercase">Yours</span>}
                  </li>
                );
              })}
            </ul>
            {p.answers[i] === undefined && <p className="mt-2 text-xs font-bold text-red-600">Left blank</p>}
            <p className="mt-3 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{q.explanation}</p>
            <p className="mt-2 text-[11px] text-slate-400">Reference: {q.reference}</p>
          </Card>
        ))}
      </div>
    </PageWrapper>
  );
};

export default MockBoards;
