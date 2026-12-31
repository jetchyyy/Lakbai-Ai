import React, { useEffect, useMemo, useState } from 'react';
import { Navigate, useNavigate, useParams } from 'react-router-dom';
import { AlertCircle, ArrowLeft, CheckCircle2, ChevronLeft, ChevronRight, Clock, Crown, Lock, LockOpen, XCircle } from 'lucide-react';
import { PageWrapper } from '../components/layout/PageWrapper';
import { Card } from '../components/common/Card';
import { Button } from '../components/common/Button';
import { Timer } from '../components/quiz/Timer';
import { QuestionStem } from '../components/quiz/QuestionStem';
import { RichText } from '../components/common/RichText';
import { UpgradePrompt } from '../components/plan/UpgradePrompt';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { useIsPro } from '../lib/plan';
import { useTrack, type Track } from '../lib/tracks';
import subjectsData from '../data/subjects.json';
import { OPTION_LETTERS, correctIndexes, isCorrectAnswer, isPicked, isSata, toggleOption } from '../lib/sata';
import { logMistakes, recordStudyActivity } from '../lib/activity';
import { recordEvents } from '../game/store';
import { AVAILABLE_BOARDS, loadPaper } from '../data/mockBoards';
import { AVAILABLE_LET_BOARDS, loadLetPaper } from '../data/mockBoards/let';
import { availableEngineeringBoards, loadEngineeringPaper } from '../data/mockBoards/engineering';
import { availableTwoDayBoards, loadTwoDayPaper } from '../data/mockBoards/twoDay';
import { loadSubjects } from '../data/content';
import { availableCseBoards, loadCsePaper } from '../data/mockBoards/cse';
import { CSE_ESTIMATE_NOTE, cseLevelOf } from '../lib/civilService';
import { CSE_BOARD_COUNT, civilServiceBoards, subtestScores, type CseProgress } from '../lib/civilServiceBoards';
import { useProfile } from '../lib/profile';
import { subjectOf } from '../data/questionBank';
import { SubtestBreakdown } from '../components/quiz/SubtestBreakdown';
import { QUESTIONS_BY_SUBJECT } from '../data/questionBank';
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
  type BoardResult,
  type BoardsProgress,
  type PaperProgress,
} from '../lib/mockBoards';
import {
  LET_BOARDS_KEY,
  LET_BOARD_COUNT,
  LET_PASS_AVERAGE,
  LET_PASS_MINIMUM,
  letBoardDone,
  letBoardLock,
  letBoardTier,
  letNextPaper,
  letPaperItems,
  letPaperSeconds,
  letPapersFor,
  letResult,
  majorBoardItems,
  type LetBoardsProgress,
  type LetMajor,
  type LetPaper,
} from '../lib/letBoards';
import {
  ENGINEERING_BOARD_COUNT,
  engineeringBoards,
  isEngineeringBoardId,
  type EngineeringBoardId,
  type EngineeringProgress,
} from '../lib/engineeringBoards';
import { TWO_DAY_BOARD_COUNT, isTwoDayBoardId, twoDayBoards, type TwoDayBoardId, type TwoDayProgress } from '../lib/twoDayBoards';
import type { Question, Situation, SubjectCode } from '../types';

type BoardItem = Question & { situation?: string; situationNo?: number };
type AnyProgress = Record<string, Partial<Record<string, PaperProgress>>>;

const TIER_LABEL = { 1: 'Standard', 2: 'Harder', 3: 'Hardest' } as const;
const SUBJECT_NAMES = Object.fromEntries((subjectsData as { code: string; name: string }[]).map((s) => [s.code, s.name]));

const formatHours = (seconds: number): string => {
  // Odd lengths like 3 h 10 min (Civil Service) read better than a decimal.
  if (seconds % 1800) return `${Math.floor(seconds / 3600)} h ${Math.round((seconds % 3600) / 60)} min`;
  const h = seconds / 3600;
  return `${h} ${h === 1 ? 'hour' : 'hours'}`;
};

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

function itemsOf(data: Situation[]): BoardItem[] {
  return data.flatMap((s, i) => s.questions.map((q) => ({ ...q, situation: s.text, situationNo: i + 1 })));
}

/** Routes: /mock-boards, /mock-boards/:board, /mock-boards/:board/:paper. NLE, LET, Pharmacy, Psychometrician, engineering and Civil Service mock boards. */
export const MockBoards: React.FC = () => {
  const track = useTrack();
  const { board, paper } = useParams();
  // key: switching between engineering licenses must not carry one license's saved boards into another
  if (isEngineeringBoardId(track.id)) return <EngineeringMockBoards key={track.id} id={track.id} board={board} paper={paper} />;
  if (isTwoDayBoardId(track.id)) return <TwoDayMockBoards key={track.id} id={track.id} board={board} paper={paper} />;
  if (track.id === 'cse') return <CivilServiceMockBoards board={board} paper={paper} />;
  if (track.id === 'let') return <LetMockBoards track={track} board={board} paper={paper} />;
  if (track.id !== 'nle') return <Navigate to="/mock-exam" replace />;
  return <NleMockBoards board={board} paper={paper} />;
};

const NleMockBoards: React.FC<{ board?: string; paper?: string }> = ({ board, paper }) => {
  const isPro = useIsPro();
  const [progress, setProgress] = useLocalStorage<BoardsProgress>(MOCK_BOARDS_KEY, {});
  const n = Number(board);

  if (!board) {
    return (
      <BoardList
        boardCount={BOARD_COUNT}
        description={`${BOARD_COUNT} full NLE mock boards. Each has the five papers, NP1 to NP5, 100 items and 2 hours each. Day 1 is NP1 to NP3 and Day 2 is NP4 and NP5, or take all five in one go. Finish a board to open the next one. Each set of five boards is harder than the last.`}
        ruleText={`You pass when your average is ${PASS_AVERAGE}% or higher and no paper is below ${PASS_MINIMUM}%, the same rule as the real NLE.`}
        progress={progress}
        papers={BOARD_PAPERS}
        getLock={(b) => boardLock(progress, b, { isPro, available: AVAILABLE_BOARDS })}
        getResult={(b) => nleResult(progress[b])}
        isDone={(b) => boardDone(progress, b)}
        getNext={(b) => nextPaper(progress, b)}
        cardMeta={(b) => `${TIER_LABEL[boardTier(b)]} · 500 items · 5 papers${b === 1 ? ' · Free' : ''}`}
      />
    );
  }

  if (!Number.isInteger(n) || n < 1 || n > BOARD_COUNT) return <Navigate to="/mock-boards" replace />;
  const code = paper?.toUpperCase() as BoardPaper | undefined;
  if (paper && !BOARD_PAPERS.includes(code!)) return <Navigate to={`/mock-boards/${n}`} replace />;

  return (
    <BoardGate
      board={n}
      boardCount={BOARD_COUNT}
      nextAvailable={AVAILABLE_BOARDS.includes(n + 1)}
      paper={code}
      lock={boardLock(progress, n, { isPro, available: AVAILABLE_BOARDS })}
      progress={progress}
      setProgress={setProgress as React.Dispatch<React.SetStateAction<AnyProgress>>}
      loadItems={(b, p) => loadPaper(b, p as BoardPaper).then(itemsOf)}
      nextPaper={nextPaper(progress, n)}
      boardDone={boardDone(progress, n)}
      result={nleResult(progress[n])}
      passAverage={PASS_AVERAGE}
      passMinimum={PASS_MINIMUM}
      overviewSubtitle={`${TIER_LABEL[boardTier(n)]} difficulty · 5 papers · 100 items and 2 hours each. Answers are shown only after you submit a paper.`}
      sections={BOARD_DAYS.map((papersOfDay, d) => ({
        title: `Day ${d + 1}`,
        papers: papersOfDay.map((c) => ({ code: c, items: 100, seconds: PAPER_SECONDS })),
      }))}
      day1Banner={
        BOARD_DAYS[0].every((p) => paperDone(progress[n]?.[p])) && !BOARD_DAYS[1].some((p) => progress[n]?.[p])
          ? {
              title: 'Day 1 is done.',
              body: 'On the real NLE, Day 2 (NP4 and NP5) is the next day. Rest and come back, or take Day 2 now to see your board result sooner.',
            }
          : undefined
      }
      paperSeconds={() => PAPER_SECONDS}
      dayLabel={(p) => `Day ${dayOf(p as BoardPaper)}`}
      hasSituations
    />
  );
};

const LetMockBoards: React.FC<{ track: Track; board?: string; paper?: string }> = ({ track, board, paper }) => {
  const isPro = useIsPro();
  const [progress, setProgress] = useLocalStorage<LetBoardsProgress>(LET_BOARDS_KEY, {});
  const major = track.subjects.find((s) => s !== 'LGE' && s !== 'LPE') as LetMajor | undefined;
  const papers = letPapersFor(major);
  const levelLabel = major ? `Secondary · ${SUBJECT_NAMES[major] ?? major}` : 'Elementary';
  const totalItems = papers.reduce((sum, p) => sum + letPaperItems(p), 0);
  const n = Number(board);

  if (!board) {
    return (
      <BoardList
        boardCount={LET_BOARD_COUNT}
        levelLabel={levelLabel}
        description={`${LET_BOARD_COUNT} full LET mock boards. Papers go in order: ${papers.join(' → ')}. Finish a board to open the next one. Each set of five boards is harder than the last.`}
        ruleText={`Pass: ${LET_PASS_AVERAGE}% average, no test below ${LET_PASS_MINIMUM}%.`}
        progress={progress}
        papers={papers}
        getLock={(b) => letBoardLock(progress, b, { isPro, available: AVAILABLE_LET_BOARDS, letMajor: major })}
        getResult={(b) => letResult(progress[b], major)}
        isDone={(b) => letBoardDone(progress, b, major)}
        getNext={(b) => letNextPaper(progress, b, major)}
        cardMeta={(b) =>
          `${TIER_LABEL[letBoardTier(b)]} · ${totalItems} items · ${papers.length} papers${b === 1 ? ' · Free' : ''}`
        }
      />
    );
  }

  if (!Number.isInteger(n) || n < 1 || n > LET_BOARD_COUNT) return <Navigate to="/mock-boards" replace />;
  const code = paper?.toUpperCase() as LetPaper | undefined;
  if (paper && !papers.includes(code!)) return <Navigate to={`/mock-boards/${n}`} replace />;

  const loadLetItems = async (b: number, p: string): Promise<BoardItem[]> => {
    if (p === 'LGE' || p === 'LPE') return loadLetPaper(b, p);
    const subj = p as SubjectCode;
    await loadSubjects([subj], ['quizzes']);
    return majorBoardItems(b, subj, QUESTIONS_BY_SUBJECT[subj] ?? [], letPaperItems(p as LetPaper));
  };

  return (
    <BoardGate
      board={n}
      boardCount={LET_BOARD_COUNT}
      nextAvailable={AVAILABLE_LET_BOARDS.includes(n + 1)}
      paper={code}
      lock={letBoardLock(progress, n, { isPro, available: AVAILABLE_LET_BOARDS, letMajor: major })}
      progress={progress}
      setProgress={setProgress as React.Dispatch<React.SetStateAction<AnyProgress>>}
      loadItems={loadLetItems}
      nextPaper={letNextPaper(progress, n, major)}
      boardDone={letBoardDone(progress, n, major)}
      result={letResult(progress[n], major)}
      passAverage={LET_PASS_AVERAGE}
      passMinimum={LET_PASS_MINIMUM}
      overviewSubtitle={`${levelLabel} · ${TIER_LABEL[letBoardTier(n)]} difficulty · ${papers.length} papers. Answers are shown only after you submit a paper.`}
      sections={[
        {
          papers: papers.map((c) => ({
            code: c,
            label: `${c} · ${SUBJECT_NAMES[c] ?? c}`,
            items: letPaperItems(c),
            seconds: letPaperSeconds(c),
          })),
        },
      ]}
      paperSeconds={(p) => letPaperSeconds(p as LetPaper)}
    />
  );
};

const EngineeringMockBoards: React.FC<{ id: EngineeringBoardId; board?: string; paper?: string }> = ({ id, board, paper }) => {
  const isPro = useIsPro();
  const boards = useMemo(() => engineeringBoards(id), [id]);
  const available = useMemo(() => availableEngineeringBoards(id), [id]);
  const [progress, setProgress] = useLocalStorage<EngineeringProgress>(boards.storageKey, {});
  const n = Number(board);
  const paperCount = boards.papers.length;
  const lockOf = (b: number) => boards.lock(progress, b, { isPro, available });

  if (!board) {
    return (
      <BoardList
        boardCount={ENGINEERING_BOARD_COUNT}
        notice={
          available.length === 0
            ? 'The mock boards are coming soon. We are still writing and checking them. Practice questions are a good place to start while you wait.'
            : undefined
        }
        description={`${ENGINEERING_BOARD_COUNT} full ${boards.kind} mock boards. ${boards.schedule} Finish a board to open the next one. Each board is harder than the last.`}
        ruleText={`You pass when your weighted average (${boards.papers.map((p) => `${p} ${boards.weights[p]}%`).join(', ')}) is ${boards.passAverage}% or higher and no paper is below ${boards.passMinimum}%.`}
        progress={progress}
        papers={boards.papers}
        getLock={lockOf}
        getResult={(b) => boards.result(progress[b])}
        isDone={(b) => boards.done(progress, b)}
        getNext={(b) => boards.nextPaper(progress, b)}
        cardMeta={(b) => `${TIER_LABEL[boards.tier(b)]} · ${boards.totalItems} items · ${paperCount} papers${b === 1 ? ' · Free' : ''}`}
      />
    );
  }

  if (!Number.isInteger(n) || n < 1 || n > ENGINEERING_BOARD_COUNT) return <Navigate to="/mock-boards" replace />;
  const code = boards.papers.find((p) => p === paper?.toUpperCase());
  if (paper && !code) return <Navigate to={`/mock-boards/${n}`} replace />;

  return (
    <BoardGate
      board={n}
      boardCount={ENGINEERING_BOARD_COUNT}
      nextAvailable={available.includes(n + 1)}
      paper={code}
      lock={lockOf(n)}
      progress={progress}
      setProgress={setProgress as React.Dispatch<React.SetStateAction<AnyProgress>>}
      loadItems={(b, p) => loadEngineeringPaper(id, b, p)}
      nextPaper={boards.nextPaper(progress, n)}
      boardDone={boards.done(progress, n)}
      result={boards.result(progress[n])}
      passAverage={boards.passAverage}
      passMinimum={boards.passMinimum}
      weights={boards.weights}
      overviewSubtitle={`${TIER_LABEL[boards.tier(n)]} difficulty · ${paperCount} papers. Answers are shown only after you submit a paper.`}
      sections={boards.days.map((d) => ({
        title: d.title,
        papers: d.papers.map((c) => ({ code: c, label: `${c} · ${boards.paperNames[c]}`, items: boards.items(c), seconds: boards.seconds(c) })),
      }))}
      paperSeconds={(p) => boards.seconds(p as SubjectCode)}
      dayLabel={boards.days.length > 1 ? (p) => `Day ${boards.days.findIndex((d) => d.papers.includes(p as SubjectCode)) + 1}` : undefined}
    />
  );
};

const TwoDayMockBoards: React.FC<{ id: TwoDayBoardId; board?: string; paper?: string }> = ({ id, board, paper }) => {
  const isPro = useIsPro();
  const boards = useMemo(() => twoDayBoards(id), [id]);
  const available = useMemo(() => availableTwoDayBoards(id), [id]);
  const [progress, setProgress] = useLocalStorage<TwoDayProgress>(boards.storageKey, {});
  const n = Number(board);
  const paperCount = boards.papers.length;
  const lockOf = (b: number) => boards.lock(progress, b, { isPro, available });
  const units = `${boards.unit}s`;
  const tierText = (b: number) => (boards.tiered ? `${TIER_LABEL[boards.tier(b)]} · ` : '');

  if (!board) {
    return (
      <BoardList
        boardCount={TWO_DAY_BOARD_COUNT}
        notice={
          available.length === 0
            ? 'The mock boards are coming soon. We are still writing and checking them. Practice questions are a good place to start while you wait.'
            : undefined
        }
        description={`${TWO_DAY_BOARD_COUNT} full ${boards.exam} mock boards. ${boards.days.map((d) => d.title.replace(':', ' covers')).join('; ')}. Finish a board to open the next one. ${boards.tiered ? 'Each board is harder than the last.' : 'All three follow the official number of items per topic and level.'}`}
        ruleText={`You pass when your general weighted average (${boards.papers.map((p) => `${p} ${boards.weights[p]}%`).join(', ')}) is ${boards.passAverage}% or higher and no ${boards.unit} is below ${boards.passMinimum}%.`}
        progress={progress}
        papers={boards.papers}
        getLock={lockOf}
        getResult={(b) => boards.result(progress[b])}
        isDone={(b) => boards.done(progress, b)}
        getNext={(b) => boards.nextPaper(progress, b)}
        cardMeta={(b) => `${tierText(b)}${boards.totalItems} items · ${paperCount} ${units}${b === 1 ? ' · Free' : ''}`}
      />
    );
  }

  if (!Number.isInteger(n) || n < 1 || n > TWO_DAY_BOARD_COUNT) return <Navigate to="/mock-boards" replace />;
  const code = boards.papers.find((p) => p === paper?.toUpperCase());
  if (paper && !code) return <Navigate to={`/mock-boards/${n}`} replace />;

  return (
    <BoardGate
      board={n}
      boardCount={TWO_DAY_BOARD_COUNT}
      nextAvailable={available.includes(n + 1)}
      paper={code}
      lock={lockOf(n)}
      progress={progress}
      setProgress={setProgress as React.Dispatch<React.SetStateAction<AnyProgress>>}
      loadItems={(b, p) => loadTwoDayPaper(id, b, p)}
      nextPaper={boards.nextPaper(progress, n)}
      boardDone={boards.done(progress, n)}
      result={boards.result(progress[n])}
      passAverage={boards.passAverage}
      passMinimum={boards.passMinimum}
      weights={boards.weights}
      overviewSubtitle={`${boards.tiered ? `${TIER_LABEL[boards.tier(n)]} difficulty · ` : ''}${paperCount} ${units}. Answers are shown only after you submit a ${boards.unit}.`}
      resultNote={boards.resultNote}
      harder={boards.tiered}
      sections={boards.days.map((d) => ({
        title: d.title,
        papers: d.papers.map((c) => ({ code: c, label: `${c} · ${boards.paperNames[c]}`, items: boards.items(c), seconds: boards.seconds(c) })),
      }))}
      paperSeconds={(p) => boards.seconds(p as SubjectCode)}
      dayLabel={(p) => `Day ${boards.days.findIndex((d) => d.papers.includes(p as SubjectCode)) + 1}`}
    />
  );
};

const CivilServiceMockBoards: React.FC<{ board?: string; paper?: string }> = ({ board, paper }) => {
  const isPro = useIsPro();
  const navigate = useNavigate();
  const { profile } = useProfile();
  const level = cseLevelOf(profile?.cseLevel);
  const boards = useMemo(() => civilServiceBoards(level), [level]);
  const available = useMemo(() => availableCseBoards(boards.subjects), [boards]);
  const [progress, setProgress] = useLocalStorage<CseProgress>(boards.storageKey, {});
  const n = Number(board);
  const paperName = `${boards.levelName} paper`;
  const lockOf = (b: number) => boards.lock(progress, b, { isPro, available });

  if (!board) {
    return (
      <BoardList
        boardCount={CSE_BOARD_COUNT}
        levelLabel={`${boards.levelName} level`}
        notice={
          available.length === 0
            ? 'The mock boards are coming soon. We are still writing and checking them. Practice questions are a good place to start while you wait.'
            : undefined
        }
        description={`${CSE_BOARD_COUNT} full Civil Service Exam mock boards, one sitting each: ${boards.subjects.map((s) => SUBJECT_NAMES[s]).join(', ')}. Finish a board to open the next one. ${CSE_ESTIMATE_NOTE}`}
        ruleText={`You pass at ${boards.passing}% or higher.`}
        progress={progress}
        papers={[boards.paper]}
        getLock={lockOf}
        getResult={(b) => boards.result(progress[b])}
        isDone={(b) => boards.done(progress, b)}
        getNext={() => paperName}
        cardMeta={(b) => `${TIER_LABEL[boards.tier(b)]} · ${boards.totalItems} items · ${formatHours(boards.seconds)}${b === 1 ? ' · Free' : ''}`}
        footer={
          <Button variant="secondary" className="mt-6" onClick={() => navigate('/mock-exam')}>
            Quick mock: one freshly shuffled paper
          </Button>
        }
      />
    );
  }

  if (!Number.isInteger(n) || n < 1 || n > CSE_BOARD_COUNT) return <Navigate to="/mock-boards" replace />;
  const code = paper?.toUpperCase();
  if (paper && code !== boards.paper) return <Navigate to={`/mock-boards/${n}`} replace />;

  return (
    <BoardGate
      // key: a level change must not keep the other level's items on screen
      key={level}
      board={n}
      boardCount={CSE_BOARD_COUNT}
      nextAvailable={available.includes(n + 1)}
      paper={code}
      paperName={paperName}
      mixed
      lock={lockOf(n)}
      progress={progress}
      setProgress={setProgress as React.Dispatch<React.SetStateAction<AnyProgress>>}
      loadItems={(b) => loadCsePaper(b, boards.subjects)}
      nextPaper={boards.nextPaper(progress, n)}
      boardDone={boards.done(progress, n)}
      result={boards.result(progress[n])}
      passAverage={boards.passing}
      passMinimum={boards.passing}
      overviewSubtitle={`${boards.levelName} level · ${TIER_LABEL[boards.tier(n)]} difficulty · one sitting. Answers are shown only after you submit the paper.`}
      sections={[{ papers: [{ code: boards.paper, label: paperName, items: boards.totalItems, seconds: boards.seconds }] }]}
      paperSeconds={() => boards.seconds}
    />
  );
};

interface BoardListProps {
  boardCount: number;
  levelLabel?: string;
  notice?: string;
  description: string;
  ruleText: string;
  progress: AnyProgress;
  papers: readonly string[];
  getLock: (board: number) => 'soon' | 'pro' | 'previous' | null;
  getResult: (board: number) => BoardResult<string>;
  isDone: (board: number) => boolean;
  getNext: (board: number) => string | null;
  cardMeta: (board: number) => string;
  footer?: React.ReactNode;
}

const BoardList: React.FC<BoardListProps> = ({
  boardCount,
  levelLabel,
  notice,
  description,
  ruleText,
  progress,
  papers,
  getLock,
  getResult,
  isDone,
  getNext,
  cardMeta,
  footer,
}) => {
  const navigate = useNavigate();
  return (
    <PageWrapper>
      <BackLink to="/" />
      <h1 className="font-display font-bold text-2xl text-slate-900 dark:text-slate-50">Mock Boards</h1>
      {levelLabel && <p className="text-sm font-semibold text-slate-600 dark:text-slate-300 mt-1">{levelLabel}</p>}
      <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 max-w-2xl">{description}</p>
      <p className="mt-3 text-xs font-semibold text-slate-500 dark:text-slate-400">{ruleText}</p>
      {notice && (
        <Card className="mt-4 p-5 bg-blue-50/60 dark:bg-blue-950/20 border border-blue-100 dark:border-blue-900/40">
          <p className="text-sm text-slate-700 dark:text-slate-200">{notice}</p>
        </Card>
      )}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
        {Array.from({ length: boardCount }, (_, i) => i + 1).map((b) => {
          const lock = getLock(b);
          const result = getResult(b);
          const done = isDone(b);
          const started = papers.some((p) => progress[b]?.[p]);
          const openable = lock === null || lock === 'pro';
          return (
            <button
              key={b}
              type="button"
              disabled={!openable}
              onClick={() => navigate(`/mock-boards/${b}`)}
              className="group text-left disabled:cursor-not-allowed"
            >
              <Card
                className={`p-5 h-full border-2 border-transparent transition-colors ${
                  openable ? 'group-hover:border-blue-300 dark:group-hover:border-blue-800' : 'opacity-60'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-display font-extrabold text-xl text-slate-900 dark:text-slate-50">Board {b}</span>
                  {lock === 'pro' ? (
                    <span className="flex items-center gap-1 text-[10px] font-extrabold uppercase tracking-wider text-amber-600">
                      <Crown className="w-3.5 h-3.5" /> Pro
                    </span>
                  ) : lock ? (
                    <Lock className="w-4 h-4 text-slate-400" />
                  ) : (
                    <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-blue-600 group-hover:translate-x-1 transition-all" />
                  )}
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{cardMeta(b)}</p>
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
                    <span className="text-blue-600">In progress · next {getNext(b)}</span>
                  ) : (
                    <span className="text-slate-600 dark:text-slate-300">Not started</span>
                  )}
                </p>
              </Card>
            </button>
          );
        })}
      </div>
      {footer}
    </PageWrapper>
  );
};

interface OverviewSection {
  title?: string;
  papers: { code: string; label?: string; items: number; seconds: number }[];
}

interface BoardGateProps {
  board: number;
  boardCount: number;
  /** The next board has been published. */
  nextAvailable: boolean;
  paper?: string;
  lock: 'soon' | 'pro' | 'previous' | null;
  progress: AnyProgress;
  setProgress: React.Dispatch<React.SetStateAction<AnyProgress>>;
  loadItems: (board: number, paper: string) => Promise<BoardItem[]>;
  nextPaper: string | null;
  boardDone: boolean;
  result: BoardResult<string>;
  passAverage: number;
  passMinimum: number;
  /** Set when papers count unequally; the result then lists each paper with its weight. */
  weights?: Record<string, number>;
  overviewSubtitle: string;
  sections: OverviewSection[];
  day1Banner?: { title: string; body: string };
  paperSeconds: (paper: string) => number;
  dayLabel?: (paper: string) => string;
  hasSituations?: boolean;
  /** Shown instead of the paper code. */
  paperName?: string;
  /** One paper mixes subtests (Civil Service): scored per subtest, no per-paper minimum. */
  mixed?: boolean;
  /** Extra line under the result (PmLE retake rule). */
  resultNote?: (result: BoardResult<string>) => string | null;
  /** False when later boards aren't harder. */
  harder?: boolean;
}

/** Checks the board can be opened, then shows the overview, or loads one paper and shows it. */
const BoardGate: React.FC<BoardGateProps> = ({
  board,
  boardCount,
  nextAvailable,
  paper,
  lock,
  progress,
  setProgress,
  loadItems,
  nextPaper: next,
  boardDone: done,
  result,
  passAverage,
  passMinimum,
  weights,
  overviewSubtitle,
  sections,
  day1Banner,
  paperSeconds,
  dayLabel,
  hasSituations,
  paperName,
  mixed,
  resultNote,
  harder = true,
}) => {
  const [items, setItems] = useState<BoardItem[] | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    if (lock !== null || !paper) return;
    let live = true;
    setItems(null);
    setError(false);
    loadItems(board, paper)
      .then((d) => live && setItems(d))
      .catch(() => live && setError(true));
    return () => {
      live = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [board, paper, lock]);

  if (lock === 'pro') {
    return (
      <PageWrapper>
        <UpgradePrompt
          variant="modal"
          title={`Board ${board} is a Pro board`}
          message={`Board 1 is free. Pro opens all ${boardCount} mock boards${harder ? ', each one harder than the last' : ''}.`}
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
  if (!paper) {
    return (
      <BoardOverview
        board={board}
        nextAvailable={nextAvailable}
        progress={progress}
        next={next}
        done={done}
        result={result}
        passAverage={passAverage}
        passMinimum={passMinimum}
        weights={weights}
        subtitle={overviewSubtitle}
        sections={sections}
        day1Banner={day1Banner}
        mixed={mixed}
        note={resultNote?.(result)}
      />
    );
  }
  if (!items) {
    return (
      <PageWrapper>
        <div className="flex items-center justify-center min-h-[400px]">
          <p className="text-sm text-slate-400 font-bold animate-pulse">Loading Board {board} {paperName ?? paper}...</p>
        </div>
      </PageWrapper>
    );
  }
  const p = progress[board]?.[paper];
  if (paperDone(p)) {
    return <PaperReview board={board} paper={paperName ?? paper} items={items} progress={p!} passMinimum={passMinimum} mixed={mixed} />;
  }
  // Papers go in order, like the real exam.
  if (next !== paper) return <Navigate to={`/mock-boards/${board}`} replace />;
  return (
    <PaperSession
      key={`${board}-${paper}`}
      board={board}
      paper={paper}
      paperName={paperName}
      mixed={mixed}
      dayLabel={dayLabel?.(paper)}
      items={items}
      paperSeconds={paperSeconds(paper)}
      hasSituations={hasSituations}
      progress={p}
      onSave={(nextProgress) =>
        setProgress((prev) => ({ ...prev, [board]: { ...prev[board], [paper]: nextProgress } }))
      }
    />
  );
};

interface BoardOverviewProps {
  board: number;
  /** The next board has been published. */
  nextAvailable: boolean;
  progress: AnyProgress;
  next: string | null;
  done: boolean;
  result: BoardResult<string>;
  passAverage: number;
  passMinimum: number;
  weights?: Record<string, number>;
  subtitle: string;
  sections: OverviewSection[];
  day1Banner?: { title: string; body: string };
  mixed?: boolean;
  note?: string | null;
}

const BoardOverview: React.FC<BoardOverviewProps> = ({
  board,
  nextAvailable,
  progress,
  next,
  done,
  result,
  passAverage,
  passMinimum,
  weights,
  subtitle,
  sections,
  day1Banner,
  mixed,
  note,
}) => {
  const navigate = useNavigate();
  const papers = progress[board];
  const parts = mixed ? papers?.[sections[0].papers[0].code]?.parts : undefined;

  return (
    <PageWrapper>
      <BackLink to="/mock-boards" label="All boards" />
      <h1 className="font-display font-bold text-2xl text-slate-900 dark:text-slate-50">Mock Board {board}</h1>
      <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">{subtitle}</p>

      {result.average !== null && (
        <Card className={`mt-6 p-5 border-l-4 ${result.passed ? 'border-l-emerald-500' : 'border-l-red-500'}`}>
          <div className="flex items-center gap-3">
            {result.passed ? <CheckCircle2 className="w-8 h-8 text-emerald-500" /> : <XCircle className="w-8 h-8 text-red-500" />}
            <div>
              <p className="font-display font-bold text-lg text-slate-900 dark:text-slate-50">
                {result.passed ? 'Passed' : 'Not passed'} · {result.average}% {mixed ? 'score' : weights ? 'weighted average' : 'average'}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {mixed
                  ? `The passing mark is ${passAverage}%.`
                  : result.passed
                  ? `${weights ? 'Weighted average' : 'Average'} of ${passAverage}% or more and every paper at ${passMinimum}% or more.`
                  : [
                      result.average < passAverage ? `Your ${weights ? 'weighted ' : ''}average is below ${passAverage}%.` : null,
                      result.below.length
                        ? `${result.below.join(', ')} ${result.below.length > 1 ? 'are' : 'is'} below ${passMinimum}%.`
                        : null,
                    ]
                      .filter(Boolean)
                      .join(' ')}
              </p>
            </div>
          </div>
          {note && <p className="mt-3 text-xs font-semibold text-slate-700 dark:text-slate-200">{note}</p>}
          {weights && (
            <ul className="mt-3 space-y-1 text-xs text-slate-600 dark:text-slate-300">
              {Object.entries(weights).map(([code, weight]) => (
                <li key={code} className="flex justify-between gap-3">
                  <span className="font-bold">{code}</span>
                  <span className="tabular-nums">
                    {result.percents[code]}% · weight {weight}%
                  </span>
                </li>
              ))}
            </ul>
          )}
        </Card>
      )}

      {parts && <SubtestBreakdown parts={parts} />}

      {day1Banner && (
        <Card className="mt-6 p-5 bg-blue-50/60 dark:bg-blue-950/20 border border-blue-100 dark:border-blue-900/40">
          <p className="text-sm font-bold text-slate-800 dark:text-slate-100">{day1Banner.title}</p>
          <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">{day1Banner.body}</p>
        </Card>
      )}

      {sections.map((sec, sIdx) => (
        <section key={sec.title ?? sIdx} className="mt-6">
          {sec.title && (
            <h2 className="text-xs font-extrabold uppercase tracking-wider text-slate-400 mb-3">{sec.title}</h2>
          )}
          <div className="grid gap-3">
            {sec.papers.map(({ code, label, items, seconds }) => {
              const p = papers?.[code];
              const isNext = next === code;
              const percent = result.percents[code];
              const running = p && !paperDone(p);
              return (
                <Card key={code} className="p-4 flex items-center justify-between gap-4">
                  <div>
                    <p className="font-display font-extrabold text-slate-900 dark:text-slate-50">{label ?? code}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {percent !== undefined ? (
                        <span className={percent < passMinimum ? 'text-red-600 font-bold' : 'text-emerald-600 font-bold'}>
                          {p?.score}/{p?.total} · {percent}%
                        </span>
                      ) : running ? (
                        <span className="text-blue-600 font-bold">In progress</span>
                      ) : (
                        `${items} items · ${formatHours(seconds)}`
                      )}
                    </p>
                  </div>
                  {paperDone(p) ? (
                    <Button variant="secondary" onClick={() => navigate(`/mock-boards/${board}/${code.toLowerCase()}`)}>
                      Review
                    </Button>
                  ) : isNext ? (
                    <Button onClick={() => navigate(`/mock-boards/${board}/${code.toLowerCase()}`)}>
                      {running ? 'Continue' : 'Start'}
                    </Button>
                  ) : (
                    <Lock className="w-4 h-4 text-slate-300" />
                  )}
                </Card>
              );
            })}
          </div>
        </section>
      ))}

      {done && nextAvailable && (
        <Button className="mt-6" onClick={() => navigate('/mock-boards')}>
          <LockOpen className="w-4 h-4 mr-1.5" /> Board {board + 1} is open
        </Button>
      )}
    </PageWrapper>
  );
};

interface PaperSessionProps {
  board: number;
  paper: string;
  dayLabel?: string;
  items: BoardItem[];
  paperSeconds: number;
  hasSituations?: boolean;
  paperName?: string;
  mixed?: boolean;
  progress?: PaperProgress;
  onSave: (next: PaperProgress) => void;
}

const PaperSession: React.FC<PaperSessionProps> = ({
  board,
  paper,
  dayLabel,
  items,
  paperSeconds,
  hasSituations,
  paperName = paper,
  mixed,
  progress: p,
  onSave,
}) => {
  // A mixed paper's items belong to their own subtests, not to the paper.
  const subjectFor = (q: BoardItem) => (mixed ? subjectOf(q.id) : (paper as SubjectCode));
  const navigate = useNavigate();
  const [idx, setIdx] = useState(0);
  const [confirming, setConfirming] = useState(false);
  const [now, setNow] = useState(() => Date.now());

  const finish = (current: PaperProgress) => {
    const score = items.reduce((a, q, i) => a + (isCorrectAnswer(q, current.answers[i]) ? 1 : 0), 0);
    const answered = Object.keys(current.answers).length;
    const parts = mixed ? subtestScores(items, (q, i) => isCorrectAnswer(q, current.answers[i])) : undefined;
    onSave({ ...current, finishedAt: Date.now(), score, total: items.length, ...(parts ? { parts } : {}) });
    logMistakes(
      items.flatMap((q, i) => {
        const chosen = current.answers[i];
        return chosen !== undefined && !isCorrectAnswer(q, chosen) ? [{ questionId: q.id, subjectCode: subjectFor(q), userAnswer: chosen }] : [];
      }),
    );
    if (answered > 0) {
      recordStudyActivity({
        questionsAnswered: answered,
        correct: score,
        seconds: Math.min(paperSeconds, Math.round((Date.now() - current.startedAt) / 1000)),
      });
      let combo = 0;
      recordEvents(
        items.flatMap((q, i) => {
          const chosen = current.answers[i];
          if (chosen === undefined) return [];
          const correct = isCorrectAnswer(q, chosen);
          combo = correct ? combo + 1 : 0;
          return [
            {
              type: 'answer' as const,
              subject: subjectFor(q),
              category: q.category ?? 'theory',
              correct,
              combo,
              source: 'mock' as const,
            },
          ];
        }),
      );
    }
    navigate(`/mock-boards/${board}`);
  };

  const clampedLeft = p ? secondsLeft(p, now, paperSeconds) : paperSeconds;

  useEffect(() => {
    if (!p) return;
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, [p]);
  useEffect(() => {
    if (p && clampedLeft === 0) finish(p);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [clampedLeft, p]);

  if (!p) {
    return (
      <PageWrapper>
        <BackLink to={`/mock-boards/${board}`} />
        <Card className="max-w-lg mx-auto p-6 md:p-8 text-center border-t-8 border-t-blue-600">
          <Clock className="w-10 h-10 text-blue-600 mx-auto mb-3" />
          <h1 className="font-display font-bold text-xl text-slate-900 dark:text-slate-50">
            Board {board} · {paperName}
            {dayLabel ? ` · ${dayLabel}` : ''}
          </h1>
          <ul className="text-sm text-slate-600 dark:text-slate-300 mt-4 space-y-2 text-left">
            <li>
              · {items.length} items{hasSituations ? ' in 20 situations' : ''}, {formatHours(paperSeconds)}.
            </li>
            <li>· The clock keeps running if you leave the page, like the real exam. Your answers are saved as you go.</li>
            <li>· Correct answers and explanations are shown after you submit.</li>
            <li>· When time runs out, the paper is submitted for you.</li>
          </ul>
          <Button className="mt-6" fullWidth onClick={() => onSave({ answers: {}, startedAt: Date.now() })}>
            Start {paperName}
          </Button>
        </Card>
      </PageWrapper>
    );
  }

  const q = items[idx];
  const situationItems =
    q.situationNo !== undefined ? items.flatMap((x, i) => (x.situationNo === q.situationNo ? [i + 1] : [])) : [];
  const answeredCount = Object.keys(p.answers).length;
  const sata = isSata(q);
  const pick = (option: number) => {
    if (!sata) {
      onSave({ ...p, answers: { ...p.answers, [idx]: option } });
      return;
    }
    const nextMask = toggleOption(p.answers[idx], option);
    const nextAnswers = { ...p.answers };
    if (nextMask === undefined) delete nextAnswers[idx];
    else nextAnswers[idx] = nextMask;
    onSave({ ...p, answers: nextAnswers });
  };

  if (confirming) {
    return (
      <PageWrapper>
        <Card className="max-w-md w-full mx-auto p-6 md:p-8 text-center border-t-8 border-t-blue-600">
          <AlertCircle className="w-12 h-12 text-blue-600 mx-auto mb-4" />
          <h3 className="font-display font-bold text-lg text-slate-800 dark:text-slate-100 mb-2">Submit {paperName}?</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed mb-6">
            You answered {answeredCount} of {items.length} items.
            {answeredCount < items.length && ` ${items.length - answeredCount} are still blank and will count as wrong.`} You can't
            change answers after submitting.
          </p>
          <div className="flex gap-3">
            <Button variant="secondary" onClick={() => setConfirming(false)} fullWidth>
              Go back
            </Button>
            <Button variant="success" onClick={() => finish(p)} fullWidth>
              Submit
            </Button>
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
        <Timer time={clampedLeft} isCountdown totalTime={paperSeconds} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div className="lg:col-span-3 space-y-6">
          {q.situation && (
            <Card className="p-5 md:p-6 border-l-4 border-l-blue-600">
              <p className="text-[10px] font-extrabold tracking-wider text-blue-600 dark:text-blue-400 uppercase mb-2">
                {paper} · Situation {q.situationNo} · Items {situationItems[0]}&ndash;{situationItems[situationItems.length - 1]}
              </p>
              <p className="text-sm md:text-[15px] italic leading-relaxed text-slate-700 dark:text-slate-200 whitespace-pre-line">
                <RichText text={q.situation} math={q.math} />
              </p>
            </Card>
          )}
          <Card className="p-6">
            <span className="inline-block mb-4 text-[10px] font-extrabold px-2.5 py-1 rounded bg-blue-50 dark:bg-blue-950/20 text-blue-600 dark:text-blue-400">
              ITEM {idx + 1} OF {items.length}
              {mixed && ` · ${SUBJECT_NAMES[subjectOf(q.id)]}`}
            </span>
            <QuestionStem
              text={q.question}
              math={q.math}
              figure={q.figure}
              className="font-sans font-bold text-base md:text-lg text-slate-800 dark:text-slate-100 leading-relaxed mb-6"
            />
            {sata && (
              <p className="text-xs font-semibold text-blue-600 dark:text-blue-400 mb-3">Select all that apply.</p>
            )}
            <div className="grid grid-cols-1 gap-3">
              {q.options.map((option, o) => {
                const picked = isPicked(q, p.answers[idx], o);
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
                    <span
                      className={`flex items-center justify-center w-7 h-7 rounded-lg text-xs font-bold shrink-0 border ${
                        picked
                          ? 'bg-blue-600 border-blue-600 text-white'
                          : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400'
                      }`}
                    >
                      {OPTION_LETTERS[o]}
                    </span>
                    <span className="pt-0.5 leading-relaxed min-w-0"><RichText text={option} math={q.math} /></span>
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
              <Button variant="success" onClick={() => setConfirming(true)}>
                Submit {paperName} <CheckCircle2 className="w-4 h-4 ml-1.5" />
              </Button>
            ) : (
              <Button onClick={() => setIdx(idx + 1)}>
                Next <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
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
                const sameSituation = q.situationNo !== undefined && x.situationNo === q.situationNo && !current;
                return (
                  <button
                    key={i}
                    onClick={() => setIdx(i)}
                    title={x.situationNo !== undefined ? `Situation ${x.situationNo}` : undefined}
                    className={`h-8 rounded-lg ${sameSituation ? 'ring-1 ring-blue-300 dark:ring-blue-800' : ''} flex items-center justify-center text-xs font-bold border transition-all ${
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
            <Button
              variant="ghost"
              fullWidth
              onClick={() => setConfirming(true)}
              className="mt-6 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300"
            >
              Submit {paperName}
            </Button>
          </Card>
        </div>
      </div>
    </PageWrapper>
  );
};

interface PaperReviewProps {
  board: number;
  paper: string;
  items: BoardItem[];
  progress: PaperProgress;
  passMinimum: number;
  mixed?: boolean;
}

/** After a paper: every item with your answer, the key and the explanation. */
const PaperReview: React.FC<PaperReviewProps> = ({ board, paper, items, progress: p, passMinimum, mixed }) => {
  const [wrongOnly, setWrongOnly] = useState(false);
  const shown = items
    .map((q, i) => ({ q, i, correct: isCorrectAnswer(q, p.answers[i]) }))
    .filter((x) => !wrongOnly || !x.correct);
  const percent = Math.round(((p.score ?? 0) / (p.total || items.length)) * 1000) / 10;

  return (
    <PageWrapper>
      <BackLink to={`/mock-boards/${board}`} label={`Board ${board}`} />
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display font-bold text-2xl text-slate-900 dark:text-slate-50">
            Board {board} · {paper} review
          </h1>
          <p className={`text-sm font-bold mt-1 ${percent < passMinimum ? 'text-red-600' : 'text-emerald-600'}`}>
            {p.score}/{p.total} · {percent}%
          </p>
        </div>
        <label className="flex items-center gap-2 text-xs font-bold text-slate-600 dark:text-slate-300">
          <input type="checkbox" checked={wrongOnly} onChange={(e) => setWrongOnly(e.target.checked)} /> Show only wrong or blank items
        </label>
      </div>
      {mixed && <SubtestBreakdown parts={subtestScores(items, (q, i) => isCorrectAnswer(q, p.answers[i]))} />}
      <div className="mt-6 space-y-4">
        {shown.map(({ q, i, correct }) => {
          const correctSet = correctIndexes(q);
          return (
            <Card key={q.id} className={`p-5 border-l-4 ${correct ? 'border-l-emerald-500' : 'border-l-red-500'}`}>
              {q.situation && (i === 0 || items[i - 1].situationNo !== q.situationNo || wrongOnly) && (
                <p className="text-xs italic text-slate-500 dark:text-slate-400 mb-3 whitespace-pre-line">
                  <span className="not-italic font-bold">Situation {q.situationNo}:</span> <RichText text={q.situation} math={q.math} />
                </p>
              )}
              <p className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 mb-1">
                Item {i + 1} · {q.topic}
              </p>
              <QuestionStem text={q.question} math={q.math} figure={q.figure} className="font-bold text-sm text-slate-800 dark:text-slate-100 leading-relaxed mb-3" />
              <ul className="space-y-1.5 text-sm">
                {q.options.map((o, k) => {
                  const isKey = correctSet.includes(k);
                  const isMine = isPicked(q, p.answers[i], k);
                  return (
                    <li
                      key={k}
                      className={`flex gap-2 rounded-lg px-3 py-2 ${
                        isKey
                          ? 'bg-emerald-50 text-emerald-800 dark:bg-emerald-950/30 dark:text-emerald-300'
                          : isMine
                            ? 'bg-red-50 text-red-700 dark:bg-red-950/30 dark:text-red-300'
                            : 'text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      <span className="font-bold">{OPTION_LETTERS[k]}.</span>
                      <span className="flex-1 min-w-0"><RichText text={o} math={q.math} /></span>
                      {isKey && <span className="text-[10px] font-extrabold uppercase">Answer</span>}
                      {isMine && !isKey && <span className="text-[10px] font-extrabold uppercase">Yours</span>}
                    </li>
                  );
                })}
              </ul>
              {p.answers[i] === undefined && <p className="mt-2 text-xs font-bold text-red-600">Left blank</p>}
              <p className="mt-3 text-sm text-slate-600 dark:text-slate-300 leading-relaxed"><RichText text={q.explanation} math={q.math} /></p>
              <p className="mt-2 text-[11px] text-slate-400">Reference: {q.reference}</p>
            </Card>
          );
        })}
      </div>
    </PageWrapper>
  );
};

export default MockBoards;
