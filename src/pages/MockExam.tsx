import React, { useState, useEffect } from 'react';
import { isEngineeringBoardId } from '../lib/engineeringBoards';
import { useCalculatorFor } from '../components/calculator/calcStore';
import { allowUnload } from '../lib/dailyGoal';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Clock, AlertCircle, ArrowLeft, ChevronLeft, ChevronRight, CheckCircle2, Bookmark, Check, Trophy } from 'lucide-react';
import { PageWrapper } from '../components/layout/PageWrapper';
import { Button } from '../components/common/Button';
import { Card } from '../components/common/Card';
import { Timer } from '../components/quiz/Timer';
import { ScoreModal } from '../components/quiz/ScoreModal';
import { UpgradePrompt } from '../components/plan/UpgradePrompt';
import { useQuiz } from '../hooks/useQuiz';
import { useFreeLimits } from '../lib/plan';
import nleBlueprint from '../data/nursing/nleBlueprint.json';
import { buildCasePaper, buildMockPaper, buildSectionPaper, buildSituationPaper, paperMinutesFor, papersFor, type MixedItem } from '../lib/mockExam';
import { OPTION_LETTERS, isCorrectAnswer, isPicked, isSata } from '../lib/sata';
import { Question, SubjectCode } from '../types';
import subjectsData from '../data/subjects.json';

import { CSE_ESTIMATE_NOTE } from '../lib/civilService';
import { DL_ESTIMATE_NOTE } from '../lib/driversLicense';
import { subtestScores } from '../lib/civilServiceBoards';
import { SubtestBreakdown } from '../components/quiz/SubtestBreakdown';
import { getPool, subjectOf } from '../data/questionBank';
import { situationsOf } from '../data/content';
import { useTrack } from '../lib/tracks';
import { QuestionStem } from '../components/quiz/QuestionStem';
import { RichText } from '../components/common/RichText';
import { LangToggle } from '../components/common/LangToggle';
import { localizeQuestion, useContentLang } from '../lib/contentLang';

export const MockExam: React.FC = () => {
  const { isPro, canTakeMock, mockLimit } = useFreeLimits();
  // Latch eligibility on mount so finishing the 1 free mock exam still shows the score report.
  const [allowed] = useState(() => isPro || canTakeMock);

  const track = useTrack();
  const [params] = useSearchParams();
  const papers = papersFor(track);
  const picked = params.get('subject')?.toUpperCase() as SubjectCode | undefined;
  const subject = papers && picked && papers[picked] ? picked : undefined;

  if (!isPro && !allowed) {
    return (
      <PageWrapper>
        <UpgradePrompt
          variant="modal"
          title="Free mock exam used"
          message={`Free accounts include ${mockLimit} full mock ${track.id === 'dl' ? 'exam' : 'board exam'} — unlock unlimited mock exams with Pro.`}
        />
      </PageWrapper>
    );
  }

  // Board style: pick one subject paper first.
  if (papers && !subject) return <MockPaperPicker papers={papers} freeLeft={isPro ? null : mockLimit} />;
  return <MockExamSession key={subject ?? 'all'} subject={subject} />;
};

/** NLE papers: items per syllabus topic from the PRC Table of Specifications (keys starting with _ are notes). */
const NLE_BLUEPRINT = nleBlueprint as unknown as Partial<Record<SubjectCode, Record<string, number>>>;

const SUBJECT_NAMES = Object.fromEntries((subjectsData as { code: string; name: string }[]).map((s) => [s.code, s.name]));

/** Choose which board exam paper to take, like one CPALE session. */
const MockPaperPicker: React.FC<{ papers: Partial<Record<SubjectCode, number>>; freeLeft: number | null }> = ({ papers, freeLeft }) => {
  const navigate = useNavigate();
  const track = useTrack();
  const hours = track.mock.minutes / 60;
  return (
    <PageWrapper>
      <button
        onClick={() => navigate('/')}
        className="flex items-center gap-1.5 text-xs font-bold text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors mb-6"
      >
        <ArrowLeft className="w-4 h-4" /> Back
      </button>
      <h1 className="font-display font-bold text-2xl text-slate-900 dark:text-slate-50">{track.id === 'dl' ? 'Mock Exam' : 'Mock Board Exam'}</h1>
      <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 max-w-xl">
        {track.mock.paperMinutes ? (
          <>
            Pick a subject and take its paper the way the {track.short} runs it: one sitting, passing mark {track.mock.passing}%
            {track.mock.minPaper !== undefined ? `, no test below ${track.mock.minPaper}%` : ''}. Every paper is freshly shuffled from the
            question bank, so no two are the same.
          </>
        ) : (
          <>
            Pick a subject and take its paper the way the {track.short} runs it: {hours} hours, one sitting, passing mark {track.mock.passing}%. Every
            paper is freshly shuffled from the question bank, so no two are the same.
          </>
        )}
      </p>
      {freeLeft !== null && (
        <p className="mt-3 inline-block text-xs font-semibold rounded-lg bg-amber-50 dark:bg-amber-950/30 text-amber-700 dark:text-amber-300 px-3 py-1.5">
          Free plan: {freeLeft} mock paper included. Pro unlocks unlimited papers.
        </p>
      )}
      {(track.id === 'nle' || track.id === 'let' || isEngineeringBoardId(track.id)) && (
        <button type="button" onClick={() => navigate('/mock-boards')} className="group mt-6 w-full text-left">
          <Card className="p-5 flex items-center justify-between gap-4 border-2 border-indigo-100 dark:border-indigo-900/40 group-hover:border-indigo-300 dark:group-hover:border-indigo-700 transition-colors">
            <div className="flex items-center gap-3">
              <Trophy className="w-6 h-6 text-indigo-600" />
              <div>
                <p className="font-display font-bold text-slate-900 dark:text-slate-50">Full mock boards</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {isEngineeringBoardId(track.id)
                    ? `3 fixed boards: ${track.subjects.join(', ')}, weighted ${track.subjects.map((c) => track.mock.weights![c]).join('/')}. Board 1 is free.`
                    : track.id === 'let'
                    ? '15 fixed boards: GenEd, ProfEd and your major, scored by the LET rule. Board 1 is free.'
                    : '15 fixed boards, all five papers each, scored by the NLE rule. Board 1 is free.'}
                </p>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-indigo-600 group-hover:translate-x-1 transition-all" />
          </Card>
        </button>
      )}
      {(track.id === 'nle' || track.id === 'let' || isEngineeringBoardId(track.id)) && (
        <h2 className="mt-8 text-xs font-extrabold uppercase tracking-wider text-slate-400">Quick mock: one paper, freshly shuffled</h2>
      )}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-3">
        {(Object.entries(papers) as [SubjectCode, number][]).map(([code, items]) => {
          const paperHours = paperMinutesFor(track.mock, code) / 60;
          return (
          <button
            key={code}
            type="button"
            onClick={() => navigate(`/mock-exam?subject=${code}`)}
            className="group text-left"
          >
            <Card className="p-5 h-full border-2 border-transparent group-hover:border-blue-300 dark:group-hover:border-blue-800 transition-colors">
              <div className="flex items-center justify-between">
                <span className="font-display font-extrabold text-xl text-slate-900 dark:text-slate-50">{code}</span>
                <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-blue-600 group-hover:translate-x-1 transition-all" />
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 min-h-[2rem]">{SUBJECT_NAMES[code] ?? code}</p>
              <p className="flex items-center gap-3 mt-3 text-xs font-bold text-slate-600 dark:text-slate-300">
                <span>{items} items</span>
                <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {paperHours} hours</span>
              </p>
            </Card>
          </button>
          );
        })}
      </div>
    </PageWrapper>
  );
};

const MockExamSession: React.FC<{ subject?: SubjectCode }> = ({ subject }) => {
  const navigate = useNavigate();
  const lang = useContentLang();
  const [examQuestions, setExamQuestions] = useState<MixedItem[]>([]);
  const [isReady, setIsReady] = useState(false);
  const [isConfirmingSubmit, setIsConfirmingSubmit] = useState(false);
  const track = useTrack();
  const { mock } = track;
  const TIME_LIMIT = paperMinutesFor(mock, subject) * 60;

  useEffect(() => {
    // Board style (CPA): one subject's paper. Otherwise the track's whole pool (certifications: their exam length).
    // Situational boards (NLE): 20 situations x 5 items, when the paper has enough situations.
    const situations = subject && mock.situations ? situationsOf([subject]) : [];
    // Mixed paper (NCLEX-RN): case studies spread among standalone items from every subject, SATA included.
    // Civil Service: one mixed paper, a set number of items per subtest.
    const paper = mock.sections
      ? buildSectionPaper(track.subjects.map((s) => ({ pool: getPool(s, 'all', null, undefined, true), items: mock.sections![s] ?? 0 })))
      : subject && mock.situations && situations.length >= mock.situations
      ? buildSituationPaper(situations, mock.situations, NLE_BLUEPRINT[subject])
      : subject
        ? buildMockPaper(getPool(subject, 'all', null, undefined, true), mock.papers?.[subject] ?? mock.items)
        : mock.caseStudies
          ? buildCasePaper(situationsOf(track.subjects), getPool('ALL', 'all', null, track.subjects, true), Number(mock.items), mock.caseStudies)
          : buildMockPaper(getPool('ALL', 'all', null, track.subjects, true), mock.items);
    setExamQuestions(paper);
    setIsReady(true);
  }, [track, mock.items, mock.papers, subject]);

  const {
    currentIdx,
    setCurrentIdx,
    selectedAnswers,
    selectAnswer,
    toggleBookmark,
    isBookmarked,
    finishQuiz,
    isFinished,
    timeSpent,
    timeLeft,
    score
  } = useQuiz('MOCK_EXAM', examQuestions, true, TIME_LIMIT);

  // before the early return below: hooks must run on every render
  useCalculatorFor(examQuestions[currentIdx]?.category === 'problem');

  if (!isReady || examQuestions.length === 0) {
    return (
      <PageWrapper>
        <div className="flex items-center justify-center min-h-[400px]">
          <p className="text-sm text-slate-400 font-bold animate-pulse">Generating mock exam items...</p>
        </div>
      </PageWrapper>
    );
  }

  const currentQuestion = localizeQuestion(examQuestions[currentIdx], lang);
  const totalQuestions = examQuestions.length;
  // Item range of the current situation, e.g. items 6-10.
  const situationNo = currentQuestion.situationNo;
  const situationItems = situationNo
    ? examQuestions.flatMap((q, i) => (q.situationNo === situationNo ? [i + 1] : []))
    : [];

  const handleNext = () => {
    if (currentIdx < totalQuestions - 1) {
      setCurrentIdx(currentIdx + 1);
    }
  };

  const handlePrev = () => {
    if (currentIdx > 0) {
      setCurrentIdx(currentIdx - 1);
    }
  };

  const handleSubmitClick = () => {
    setIsConfirmingSubmit(true);
  };

  const handleConfirmSubmit = () => {
    setIsConfirmingSubmit(false);
    finishQuiz();
  };

  const unansweredCount = totalQuestions - Object.keys(selectedAnswers).length;

  return (
    <PageWrapper>
      {/* Header controls */}
      <div className="flex justify-between items-center mb-6">
        <button
          onClick={() => {
            if (window.confirm("Are you sure you want to exit the mock exam? Your progress will be lost.")) {
              navigate('/');
            }
          }}
          className="flex items-center gap-1.5 text-xs font-bold text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Exit Exam</span>
        </button>

        {!isFinished && (
          <div className="flex items-center gap-3">
            <LangToggle />
            <Timer time={timeLeft} isCountdown={true} totalTime={TIME_LIMIT} />
          </div>
        )}
      </div>

      {isFinished ? (
        <>
        <ScoreModal
          score={score}
          total={totalQuestions}
          timeSpent={timeSpent}
          isMock={true}
          passing={mock.passing}
          examLabel={subject ? `${track.short} ${subject}` : track.short}
          onRetry={() => { allowUnload(); window.location.reload(); }}
          onHome={() => navigate('/')}
        />
        {mock.sections && (
          <SubtestBreakdown
            parts={subtestScores(examQuestions, (q, i) => isCorrectAnswer(q, selectedAnswers[i]))}
            note={track.id === 'dl' ? DL_ESTIMATE_NOTE : CSE_ESTIMATE_NOTE}
          />
        )}
        </>
      ) : isConfirmingSubmit ? (
        <Card className="max-w-md w-full mx-auto p-6 md:p-8 text-center border-t-8 border-t-blue-600">
          <AlertCircle className="w-12 h-12 text-blue-600 mx-auto mb-4" />
          <h3 className="font-display font-bold text-lg text-slate-800 dark:text-slate-100 mb-2">
            Submit Examination?
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed mb-6">
            You are about to submit your simulated {track.short}{subject ? ` ${subject}` : ''} mock exam. You have completed {totalQuestions - unansweredCount} of {totalQuestions} questions.
            {unansweredCount > 0 && ` You still have ${unansweredCount} unanswered questions.`}
          </p>
          <div className="flex gap-3">
            <Button variant="secondary" onClick={() => setIsConfirmingSubmit(false)} fullWidth>
              Go Back
            </Button>
            <Button variant="success" onClick={handleConfirmSubmit} fullWidth>
              Submit & Grade
            </Button>
          </div>
        </Card>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          {/* Question panel (Left 3 columns) */}
          <div className="lg:col-span-3 space-y-6">
            {currentQuestion.situation && (
              <Card className="p-5 md:p-6 border-l-4 border-l-blue-600">
                <p className="text-[10px] font-extrabold tracking-wider text-blue-600 dark:text-blue-400 uppercase mb-2">
                  {mock.caseStudies ? 'Case study' : 'Situation'} {situationNo} &bull; Items {situationItems[0]}&ndash;{situationItems[situationItems.length - 1]}
                </p>
                <p className="text-sm md:text-[15px] italic leading-relaxed text-slate-700 dark:text-slate-200 whitespace-pre-line">
                  {currentQuestion.situation}
                </p>
              </Card>
            )}
            <Card className="p-6 relative">
              {/* Question metadata */}
              <div className="flex justify-between items-center mb-4">
                <span className="text-[10px] font-extrabold px-2.5 py-1 rounded bg-blue-50 dark:bg-blue-950/20 text-blue-600 dark:text-blue-400">
                  ITEM {currentIdx + 1} OF {totalQuestions} &bull; {mock.sections ? `${SUBJECT_NAMES[subjectOf(currentQuestion.id)]} · ` : ''}{currentQuestion.topic}
                </span>
                <button
                  onClick={() => toggleBookmark(currentQuestion.id)}
                  className="p-1.5 rounded-full hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-400 hover:text-amber-500 transition-colors"
                >
                  <Bookmark className={`w-4 h-4 ${isBookmarked(currentQuestion.id) ? 'fill-amber-500 text-amber-500' : ''}`} />
                </button>
              </div>

              {/* Question stem */}
              <QuestionStem
                text={currentQuestion.question}
                math={currentQuestion.math}
                figure={currentQuestion.figure}
                className="font-sans font-bold text-base md:text-lg text-slate-800 dark:text-slate-100 leading-relaxed mb-6"
              />

              {isSata(currentQuestion) && (
                <p className="-mt-3 mb-4 text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">Select all that apply</p>
              )}

              {/* Option list */}
              <div className="grid grid-cols-1 gap-3">
                {currentQuestion.options.map((option, idx) => {
                  const picked = isPicked(currentQuestion, selectedAnswers[currentIdx], idx);
                  const multi = isSata(currentQuestion);
                  return (
                  <button
                    key={idx}
                    role={multi ? 'checkbox' : undefined}
                    aria-checked={multi ? picked : undefined}
                    onClick={() => selectAnswer(currentIdx, idx)}
                    className={`w-full text-left flex items-start gap-4 p-4 rounded-xl border font-sans text-sm font-medium transition-all ${
                      picked
                        ? 'border-blue-600 bg-blue-50/20 text-blue-800 dark:border-blue-500 dark:bg-blue-950/10 dark:text-blue-300'
                        : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800/40'
                    }`}
                  >
                    <span className={`flex items-center justify-center w-7 h-7 ${multi ? 'rounded-md' : 'rounded-lg'} text-xs font-bold shrink-0 border ${
                      picked
                        ? 'bg-blue-600 border-blue-600 text-white'
                        : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400'
                    }`}>
                      {multi && picked ? <Check className="w-4 h-4" /> : OPTION_LETTERS[idx]}
                    </span>
                    <span className="pt-0.5 leading-relaxed min-w-0"><RichText text={option} math={currentQuestion.math} /></span>
                  </button>
                  );
                })}
              </div>
            </Card>

            {/* Bottom navigation */}
            <div className="flex justify-between items-center">
              <Button
                variant="secondary"
                disabled={currentIdx === 0}
                onClick={handlePrev}
              >
                <ChevronLeft className="w-4 h-4 mr-1" />
                Previous
              </Button>
              
              {currentIdx === totalQuestions - 1 ? (
                <Button variant="success" onClick={handleSubmitClick}>
                  Submit Exam
                  <CheckCircle2 className="w-4 h-4 ml-1.5" />
                </Button>
              ) : (
                <Button variant="primary" onClick={handleNext}>
                  Next
                  <ChevronRight className="w-4 h-4 ml-1" />
                </Button>
              )}
            </div>
          </div>

          {/* Navigation Matrix Panel (Right 1 column) */}
          <div className="space-y-6">
            <Card className="p-5">
              <h4 className="font-display font-bold text-xs text-slate-800 dark:text-slate-100 uppercase tracking-wider pb-3 border-b border-slate-100 dark:border-slate-800/80 mb-4">
                Questions Grid
              </h4>

              <div className="grid grid-cols-5 gap-2 max-h-[250px] overflow-y-auto pr-1">
                {examQuestions.map((q, idx) => {
                  const isAnswered = selectedAnswers[idx] !== undefined;
                  const isCurrent = idx === currentIdx;
                  const inCurrentSituation = !!situationNo && q.situationNo === situationNo;

                  return (
                    <button
                      key={idx}
                      onClick={() => setCurrentIdx(idx)}
                      title={q.situationNo ? `${mock.caseStudies ? 'Case study' : 'Situation'} ${q.situationNo}` : undefined}
                      className={`h-8 rounded-lg ${inCurrentSituation && !isCurrent ? 'ring-1 ring-blue-300 dark:ring-blue-800' : ''} flex items-center justify-center text-xs font-bold border transition-all ${
                        isCurrent
                          ? 'border-blue-600 bg-blue-600 text-white shadow-sm'
                          : isAnswered
                            ? 'border-blue-200 bg-blue-50 text-blue-600 dark:border-blue-900/50 dark:bg-blue-950/20 dark:text-blue-400'
                            : 'border-slate-200 dark:border-slate-800 text-slate-400 dark:text-slate-500 bg-transparent hover:bg-slate-50 dark:hover:bg-slate-800'
                      }`}
                    >
                      {idx + 1}
                    </button>
                  );
                })}
              </div>

              {/* Legend details */}
              <div className="space-y-2 pt-4 border-t border-slate-100 dark:border-slate-800 mt-4 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                <div className="flex items-center gap-2">
                  <span className="w-3.5 h-3.5 rounded border border-blue-600 bg-blue-600"></span>
                  <span>Active Item</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-3.5 h-3.5 rounded border border-blue-200 bg-blue-50 dark:border-blue-900/50 dark:bg-blue-950/20"></span>
                  <span>Answered</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-3.5 h-3.5 rounded border border-slate-200 bg-transparent"></span>
                  <span>Unanswered</span>
                </div>
              </div>

              {/* Submit CTA */}
              <Button
                variant="ghost"
                onClick={handleSubmitClick}
                fullWidth
                className="mt-6 border border-slate-200 dark:border-slate-850 hover:bg-slate-50 text-slate-600 dark:text-slate-300"
              >
                Finish Exam
              </Button>
            </Card>
          </div>

        </div>
      )}
    </PageWrapper>
  );
};
export default MockExam;
