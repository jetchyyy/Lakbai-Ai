import React, { useState, useEffect, useRef, useMemo } from 'react';
import { allowUnload } from '../lib/dailyGoal';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { AlertCircle, ArrowLeft, ChevronRight } from 'lucide-react';
import { PageWrapper } from '../components/layout/PageWrapper';
import { Button } from '../components/common/Button';
import { Card } from '../components/common/Card';
import { Timer } from '../components/quiz/Timer';
import { ProgressBar } from '../components/quiz/ProgressBar';
import { QuestionCard } from '../components/quiz/QuestionCard';
import { HintBar } from '../components/play/HintBar';
import { useChoiceHints } from '../hooks/useChoiceHints';
import { ScoreModal } from '../components/quiz/ScoreModal';
import { UpgradePrompt } from '../components/plan/UpgradePrompt';
import { useQuiz } from '../hooks/useQuiz';
import { useFreeLimits } from '../lib/plan';
import { useSession } from '../lib/auth';
import { buildQuizContext } from '../lib/odySnapshot';
import { shuffleArray } from '../lib/utils';
import { LangToggle } from '../components/common/LangToggle';
import { QUESTION_TYPE_LABELS, filterByQuestionType, parseQuestionType } from '../lib/questionCategory';
import { parseTopic } from '../lib/topics';
import { useTrack } from '../lib/tracks';
import { celebrate } from '../lib/celebrate';
import { getDailyChallengeQuestions, saveDailyChallengeResult } from '../lib/dailyChallenge';
import { buildCustomQuiz, customQuizLabel, decodeConfig, type CustomQuizConfig } from '../lib/customQuiz';
import type { SubjectCode } from '../types';
import { Question } from '../types';
import { QUESTIONS_BY_SUBJECT } from '../data/questionBank';
import { isSata, shuffleChoices } from '../lib/sata';

export const Quiz: React.FC = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const customParam = searchParams.get('custom');
  const isCustom = customParam !== null;
  const customConfig = useMemo(() => (isCustom ? decodeConfig(customParam) : null), [isCustom, customParam]);
  const [retryKey, setRetryKey] = useState(0);

  if (isCustom && !customConfig) {
    return (
      <PageWrapper>
        <Card className="max-w-md w-full mx-auto p-6 md:p-8 text-center">
          <AlertCircle className="w-10 h-10 text-amber-500 mx-auto mb-3" />
          <h2 className="font-display font-bold text-lg text-slate-800 dark:text-slate-100 mb-2">
            This custom quiz link is not valid.
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mb-6">
            The link may be incomplete or corrupted. Build a new custom quiz to get started.
          </p>
          <Button variant="primary" onClick={() => navigate('/quiz/custom')}>
            Build Custom Quiz
          </Button>
        </Card>
      </PageWrapper>
    );
  }

  return (
    <QuizSessionView
      key={isCustom ? `custom:${customParam}:${retryKey}` : 'standard'}
      isCustom={isCustom}
      customConfig={customConfig}
      onRetryCustom={() => setRetryKey((k) => k + 1)}
    />
  );
};

interface QuizSessionViewProps {
  isCustom: boolean;
  customConfig: CustomQuizConfig | null;
  onRetryCustom: () => void;
}

const QuizSessionView: React.FC<QuizSessionViewProps> = ({ isCustom, customConfig, onRetryCustom }) => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { session } = useSession();
  const { isPro, remainingQuestions, dailyLimit } = useFreeLimits();
  const [allowed] = useState(() => isPro || remainingQuestions > 0);
  const initialRemainingRef = useRef(remainingQuestions);
  const [hitLimit, setHitLimit] = useState(false);
  const blocked = !isPro && (!allowed || hitLimit);
  const [subjectId, setSubjectId] = useState(() => (isCustom ? 'custom' : ''));
  const [quizQuestions, setQuizQuestions] = useState<Question[]>([]);
  const [isReady, setIsReady] = useState(false);
  const isDaily = !isCustom && searchParams.get('daily') === '1';
  const track = useTrack();
  const questionType = track.splitsQuestionTypes === false ? 'all' : parseQuestionType(searchParams.get('type'));
  const defaultSubject = track.subjects[0].toLowerCase();
  const topic = parseTopic((searchParams.get('subject') || defaultSubject).toUpperCase() as SubjectCode, searchParams.get('topic'));

  const customLabel = useMemo(() => (isCustom && customConfig ? customQuizLabel(customConfig) : undefined), [isCustom, customConfig]);
  const customTimeLimit = isCustom && customConfig?.timer ? customConfig.timer * Math.max(1, quizQuestions.length) : 0;

  useEffect(() => {
    if (isCustom && customConfig) {
      setSubjectId('custom');
      setQuizQuestions(buildCustomQuiz(customConfig));
      setIsReady(true);
      return;
    }

    if (isDaily) {
      setSubjectId('daily');
      setQuizQuestions(getDailyChallengeQuestions(track.id, track.subjects));
      setIsReady(true);
      return;
    }

    const sub = searchParams.get('subject') || defaultSubject;
    setSubjectId(sub);

    const code = sub.toUpperCase() as SubjectCode;
    const fallbackCode = defaultSubject.toUpperCase() as SubjectCode;
    const subjectPool = QUESTIONS_BY_SUBJECT[code]?.length ? QUESTIONS_BY_SUBJECT[code] : QUESTIONS_BY_SUBJECT[fallbackCode] ?? [];
    const typed = filterByQuestionType(subjectPool, questionType);
    const filtered = topic ? typed.filter((q) => q.topic === topic) : typed;
    const fullPool = filtered.length > 0 ? filtered : subjectPool;
    // For normal quiz, select 10 randomized questions
    const shuffled = shuffleArray(fullPool);
    // Choices are reshuffled; answer and select follow.
    const selected = shuffled.slice(0, 10).map(shuffleChoices);

    setQuizQuestions(selected);
    setIsReady(true);
  }, [searchParams, questionType, topic, isDaily, isCustom, customConfig, track.id, track.subjects, defaultSubject]);

  // Hook to handle states
  const {
    currentIdx,
    setCurrentIdx,
    selectedAnswers,
    selectAnswer,
    toggleBookmark,
    isBookmarked,
    finishQuiz,
    recordPartialProgress,
    isFinished,
    setIsPaused,
    timeSpent,
    timeLeft,
    score
  } = useQuiz(subjectId, quizQuestions, false, customTimeLimit, customLabel);

  useEffect(() => {
    setIsPaused(blocked);
  }, [blocked, setIsPaused]);

  useEffect(() => {
    if (isDaily && isFinished && quizQuestions.length > 0) {
      saveDailyChallengeResult(track.id, score, quizQuestions.length);
      celebrate('confetti');
    }
  }, [isDaily, isFinished, score, quizQuestions.length, track.id]);

  // Hints for the current question: off in the Daily Challenge, locked once an answer is picked.
  const hintQ = quizQuestions[currentIdx];
  const hints = useChoiceHints(hintQ ? `${currentIdx}:${hintQ.id}` : 'none', hintQ?.options.length ?? 0, hintQ?.answer ?? -1, false);
  const noHints = isDaily || (hintQ ? isSata(hintQ) : false);

  if (blocked) {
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

  if (isCustom && isReady && quizQuestions.length === 0) {
    return (
      <PageWrapper>
        <Card className="max-w-md w-full mx-auto p-6 md:p-8 text-center">
          <AlertCircle className="w-10 h-10 text-amber-500 mx-auto mb-3" />
          <h2 className="font-display font-bold text-lg text-slate-800 dark:text-slate-100 mb-2">
            No matching questions found.
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mb-6">
            Try picking more topics or changing the question type.
          </p>
          <Button variant="primary" onClick={() => navigate('/quiz/custom')}>
            Build Custom Quiz
          </Button>
        </Card>
      </PageWrapper>
    );
  }

  if (!isReady || quizQuestions.length === 0) {
    return (
      <PageWrapper>
        <div className="flex items-center justify-center min-h-[400px]">
          <p className="text-sm text-slate-400 font-bold animate-pulse">Loading question pools...</p>
        </div>
      </PageWrapper>
    );
  }

  const currentQuestion = quizQuestions[currentIdx];
  const totalQuestions = quizQuestions.length;
  const hasSelected = selectedAnswers[currentIdx] !== undefined;

  const handleNext = () => {
    const answeredSoFar = Object.keys(selectedAnswers).length;
    if (currentIdx === totalQuestions - 1) {
      finishQuiz();
    } else if (!isPro && answeredSoFar >= initialRemainingRef.current) {
      recordPartialProgress();
      setHitLimit(true);
    } else {
      setCurrentIdx(currentIdx + 1);
    }
  };

  const handleBackToSubject = () => {
    if (!isFinished) recordPartialProgress();
    navigate(isDaily ? '/' : isCustom ? '/quiz/custom' : `/subjects?code=${subjectId}`);
  };

  return (
    <PageWrapper>
      {/* Header controls */}
      <div className="flex justify-between items-center mb-6">
        <button
          onClick={handleBackToSubject}
          className="flex items-center gap-1.5 text-xs font-bold text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Exit Quiz</span>
        </button>

        <div className="flex items-center gap-3">
          {isDaily && (
            <span className="text-[10px] font-semibold uppercase tracking-wider text-orange-600 dark:text-orange-400 bg-orange-50 dark:bg-orange-950/30 px-2.5 py-1 rounded-lg">
              Daily Challenge &middot; {track.short}
            </span>
          )}
          {isCustom && customLabel && (
            <span
              className="max-w-[45vw] truncate text-[10px] font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/30 px-2.5 py-1 rounded-lg"
              title={customLabel}
            >
              Custom quiz &middot; {customLabel}
            </span>
          )}
          {!isCustom && topic && (
            <span className="max-w-[45vw] truncate text-[10px] font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 px-2.5 py-1 rounded-lg" title={topic}>
              {topic}
            </span>
          )}
          {!isCustom && questionType !== 'all' && (
            <span className="text-[10px] font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/30 px-2.5 py-1 rounded-lg">
              {QUESTION_TYPE_LABELS[questionType]}
            </span>
          )}
          {!isFinished && (
            customTimeLimit > 0
              ? <Timer time={timeLeft} isCountdown={true} totalTime={customTimeLimit} />
              : <Timer time={timeSpent} isCountdown={false} />
          )}
        </div>
      </div>

      {isFinished ? (
        <ScoreModal
          score={score}
          total={totalQuestions}
          timeSpent={timeSpent}
          onRetry={() => {
            allowUnload();
            if (isCustom) {
              onRetryCustom();
            } else {
              window.location.reload();
            }
          }}
          onHome={() => navigate('/')}
          onReviewMistakes={() => navigate('/mistakes')}
          onAskOdy={
            session?.features.odyChat
              ? () => {
                  const odySubject =
                    isCustom && customConfig?.subjects.length === 1
                      ? customConfig.subjects[0]
                      : subjectId;
                  const quiz = buildQuizContext({
                    subjectId: odySubject,
                    questions: quizQuestions,
                    userAnswers: selectedAnswers,
                    score,
                    isMock: false,
                  });
                  navigate('/ody', { state: { quiz } });
                }
              : undefined
          }
        />
      ) : (
        <div className="max-w-3xl w-full mx-auto space-y-6">
          {isCustom && customLabel && (
            <div>
              <h1 className="font-display font-bold text-lg text-slate-900 dark:text-slate-50">Custom quiz</h1>
              <p className="text-xs text-slate-500 dark:text-slate-400">{customLabel}</p>
            </div>
          )}

          {/* Progress bar */}
          <ProgressBar current={currentIdx + 1} total={totalQuestions} />
          <div className="flex justify-end"><LangToggle /></div>

          {/* Question Card */}
          <QuestionCard
            question={currentQuestion}
            selectedIdx={selectedAnswers[currentIdx]}
            showFeedback={false} // Silent mode for graded quizzes until completed
            isBookmarked={isBookmarked(currentQuestion.id)}
            onBookmarkToggle={() => toggleBookmark(currentQuestion.id)}
            onSelectOption={(idx) => selectAnswer(currentIdx, idx)}
            removedOptions={hints.removed}
            hintSlot={noHints ? undefined : <HintBar hints={hints} disabled={hasSelected} />}
          />

          {/* Next / Submit buttons */}
          <div className="flex justify-end pt-4">
            <Button
              variant={currentIdx === totalQuestions - 1 ? 'success' : 'primary'}
              disabled={!hasSelected}
              onClick={handleNext}
            >
              <span>{currentIdx === totalQuestions - 1 ? 'Finish & Grade' : 'Next Question'}</span>
              <ChevronRight className="w-4 h-4 ml-1" />
            </Button>
          </div>
        </div>
      )}
    </PageWrapper>
  );
};
export default Quiz;
