import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AlertCircle, Trash2, ArrowRight, BookOpen, Check, HelpCircle } from 'lucide-react';
import { PageWrapper } from '../components/layout/PageWrapper';
import { Ody } from '../components/common/Ody';
import { Card } from '../components/common/Card';
import { Button } from '../components/common/Button';
import { AnswerOption } from '../components/quiz/AnswerOption';
import { UpgradePrompt } from '../components/plan/UpgradePrompt';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { partitionMistakes, useFreeLimits } from '../lib/plan';
import { Mistake, Question } from '../types';
import { useSubjectsLoaded } from '../data/content';
import { findQuestion, subjectOf } from '../data/questionBank';
import { loadBoardQuestions } from '../data/boardQuestions';
import { recordReview, unschedule } from '../lib/review';
import { OPTION_LETTERS, correctIndexes, isCorrectAnswer, isPicked, isSata, toggleOption } from '../lib/sata';
import { useTrack } from '../lib/tracks';
import { QuestionStem } from '../components/quiz/QuestionStem';
import { RichText } from '../components/common/RichText';
import { LangToggle } from '../components/common/LangToggle';


/** Questions shown at a time; each one is a full card. */
const PAGE_SIZE = 20;

export const Mistakes: React.FC = () => {
  const navigate = useNavigate();
  const { isPro } = useFreeLimits();
  const [mistakes, setMistakes] = useLocalStorage<Mistake[]>('cpa-mistakes', []);
  const [activeSubject, setActiveSubject] = useState('ALL');
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [checkedMistakes, setCheckedMistakes] = useState<Record<string, boolean>>({});

  const track = useTrack();
  const subjects = ['ALL', ...track.subjects];
  const inTrack = (m: Mistake) => (track.subjects as string[]).includes(m.subjectCode);

  const partitioned = partitionMistakes(mistakes, isPro);
  const allowedMistakes = partitioned.visible.filter(inTrack);
  const hiddenMistakes = partitioned.hidden.filter(inTrack);
  const mistakeSubjects = useMemo(
    () => Array.from(new Set(allowedMistakes.map((m) => subjectOf(m.questionId)))),
    [allowedMistakes],
  );
  useSubjectsLoaded(mistakeSubjects, ['quizzes']);
  const [shown, setShown] = useState(PAGE_SIZE);

  const getFilteredMistakes = () => {
    if (activeSubject === 'ALL') return allowedMistakes;
    return allowedMistakes.filter(m => m.subjectCode === activeSubject);
  };

  const filteredHiddenCount = activeSubject === 'ALL'
    ? hiddenMistakes.length
    : hiddenMistakes.filter(m => m.subjectCode === activeSubject).length;

  const getQuestionDetail = (qId: string) => {
    return findQuestion(qId);
  };

  // A select-all-that-apply pick is a bitmask of options (see lib/sata.ts); others are an option index.
  const handleSelectOption = (q: Question, optionIdx: number) => {
    if (checkedMistakes[q.id]) return;
    setSelectedAnswers(prev => {
      if (!isSata(q)) return { ...prev, [q.id]: optionIdx };
      const next = toggleOption(prev[q.id], optionIdx);
      const { [q.id]: _old, ...rest } = prev;
      return next === undefined ? rest : { ...rest, [q.id]: next };
    });
  };

  const handleCheckAnswer = (mistakeId: string) => {
    setCheckedMistakes(prev => ({ ...prev, [mistakeId]: true }));
  };

  /** Off the list by hand: a corrected one still comes back in Today's Review, a deleted one doesn't. */
  const handleRemoveMistake = (qId: string, corrected = false) => {
    if (corrected) recordReview(qId, true);
    else unschedule([qId]);
    setMistakes(prev => prev.filter(m => m.questionId !== qId));
    
    // Clear local state
    const { [qId]: _, ...newAnswers } = selectedAnswers;
    setSelectedAnswers(newAnswers);
    const { [qId]: __, ...newChecked } = checkedMistakes;
    setCheckedMistakes(newChecked);
  };

  const handleClearAll = () => {
    if (window.confirm("Are you sure you want to clear your entire mistakes history?")) {
      unschedule(mistakes.map((m) => m.questionId));
      setMistakes([]);
      setSelectedAnswers({});
      setCheckedMistakes({});
    }
  };

  const filteredMistakes = getFilteredMistakes();
  const pageMistakes = filteredMistakes.slice(0, shown);
  // Mock board items live in their own files; load the ones on screen.
  const pageKey = pageMistakes.map((m) => m.questionId).join();
  const [, redraw] = useState(0);
  useEffect(() => {
    let live = true;
    void loadBoardQuestions(pageKey ? pageKey.split(',') : []).then(() => live && redraw((n) => n + 1));
    return () => {
      live = false;
    };
  }, [pageKey]);

  return (
    <PageWrapper>
      {/* Title & Actions */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="font-display font-extrabold text-2xl text-slate-800 dark:text-slate-100">
            Incorrect Answers Pool
          </h2>
          <p className="text-xs text-slate-400 font-medium mt-0.5">
            Every question you miss is saved here and comes back in Today&rsquo;s Review.
          </p>
        </div>

        {mistakes.length > 0 && (
          <Button variant="ghost" size="sm" onClick={handleClearAll} className="text-red-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/20">
            <Trash2 className="w-4 h-4 mr-1.5" />
            Clear All Pool
          </Button>
        )}
      </div>

      <div className="mb-3 flex justify-end"><LangToggle /></div>

      {/* Filter Bar */}
      <div className="flex gap-1.5 overflow-x-auto pb-3 mb-6 scrollbar-hide border-b border-slate-50 dark:border-slate-800/80">
        {subjects.map(sub => (
          <button
            key={sub}
            onClick={() => {
              setActiveSubject(sub);
              setShown(PAGE_SIZE);
            }}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all shrink-0 ${
              activeSubject === sub
                ? 'bg-blue-600 text-white'
                : 'bg-slate-50 hover:bg-slate-100 dark:bg-slate-900 dark:hover:bg-slate-800 text-slate-500 dark:text-slate-400 border border-slate-200/40 dark:border-slate-800'
            }`}
          >
            {sub}
          </button>
        ))}
      </div>

      {filteredMistakes.length === 0 && filteredHiddenCount === 0 ? (
        <Card className="p-8 text-center max-w-md mx-auto">
          <Ody expression="celebrate" size={120} className="mx-auto mb-4" />
          <p className="text-sm font-bold text-slate-700 dark:text-slate-200">Zero mistakes logged!</p>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Excellent work. Keep practicing to maintain a clean record.</p>
        </Card>
      ) : (
        <div className="space-y-6 max-w-3xl mx-auto">
          {pageMistakes.map((m) => {
            const q = getQuestionDetail(m.questionId);
            if (!q) return null;

            const isChecked = checkedMistakes[q.id] === true;
            const chosen = selectedAnswers[q.id];
            const isCorrect = isCorrectAnswer(q, chosen);
            const sata = isSata(q);
            const correct = correctIndexes(q);

            return (
              <Card key={q.id} className="p-5 border-l-4 border-l-red-500 overflow-hidden relative">
                {/* Header info */}
                <div className="flex justify-between items-center mb-3">
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-red-50 dark:bg-red-950/20 text-red-600 dark:text-red-400">
                    {q.topic} &bull; {m.subjectCode}
                  </span>
                  <button
                    onClick={() => handleRemoveMistake(q.id)}
                    className="p-1 rounded text-slate-300 hover:text-slate-500 hover:bg-slate-50 transition-colors"
                    title="Remove from pool"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>

                {q.situation && (
                  <p className="text-xs italic leading-relaxed text-slate-500 dark:text-slate-400 mb-3 pl-3 border-l-2 border-slate-200 dark:border-slate-700 whitespace-pre-line">
                    {q.situation}
                  </p>
                )}

                {/* Question */}
                <QuestionStem
                  text={q.question}
                  math={q.math}
                  figure={q.figure}
                  className="font-sans font-bold text-sm text-slate-800 dark:text-slate-100 leading-relaxed mb-4"
                />

                {sata && (
                  <p className="-mt-2 mb-3 text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">Select all that apply</p>
                )}

                {/* Options Grid */}
                <div className="grid grid-cols-1 gap-2.5 mb-4">
                  {q.options.map((option, idx) => (
                    <AnswerOption
                      key={idx}
                      letter={OPTION_LETTERS[idx]}
                      text={option}
                      math={q.math}
                      isSelected={isPicked(q, chosen, idx)}
                      isCorrect={correct.includes(idx)}
                      isIncorrect={isPicked(q, chosen, idx) && !correct.includes(idx)}
                      showFeedback={isChecked}
                      onClick={() => handleSelectOption(q, idx)}
                      disabled={isChecked}
                      multi={sata}
                      missed={sata && correct.includes(idx) && !isPicked(q, chosen, idx)}
                    />
                  ))}
                </div>

                {/* Confirm actions */}
                <div className="flex justify-between items-center pt-3 border-t border-slate-50 dark:border-slate-800/80">
                  <div>
                    {isChecked && (
                      <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded text-xs font-bold ${
                        isCorrect
                          ? 'bg-green-50 text-green-600 dark:bg-green-950/20'
                          : 'bg-red-50 text-red-600 dark:bg-red-950/20'
                      }`}>
                        {isCorrect ? 'Corrected!' : 'Incorrect'}
                      </span>
                    )}
                  </div>
                  <div className="flex gap-2">
                    {!isChecked ? (
                      <Button
                        variant="primary"
                        size="sm"
                        disabled={chosen === undefined}
                        onClick={() => handleCheckAnswer(q.id)}
                      >
                        Check Answer
                      </Button>
                    ) : (
                      isCorrect && (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleRemoveMistake(q.id, true)}
                          className="text-green-600 hover:text-green-700 hover:bg-green-50 dark:hover:bg-green-950/20 text-xs font-bold"
                        >
                          Clear from list
                        </Button>
                      )
                    )}
                  </div>
                </div>

                {/* Explanation */}
                {isChecked && (
                  <Card className="mt-4 p-4 border-l-4 border-l-teal-500 bg-teal-50/10" borderType="accent">
                    <div className="flex items-center gap-2 mb-2 text-teal-600 dark:text-teal-400">
                      <HelpCircle className="w-4 h-4 shrink-0" />
                      <h4 className="font-display font-bold text-xs uppercase tracking-wider">
                        Explanation Citation
                      </h4>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed whitespace-pre-line">
                      <RichText text={q.explanation} math={q.math} />
                    </p>
                  </Card>
                )}
              </Card>
            );
          })}

          {filteredMistakes.length > shown && (
            <Button variant="secondary" fullWidth onClick={() => setShown((n) => n + PAGE_SIZE)}>
              Show {Math.min(PAGE_SIZE, filteredMistakes.length - shown)} more
            </Button>
          )}

          {!isPro && filteredHiddenCount > 0 && (
            <UpgradePrompt
              variant="inline"
              title="Older mistakes are saved"
              message={
                activeSubject === 'ALL'
                  ? `${filteredHiddenCount} older ${filteredHiddenCount === 1 ? 'mistake is' : 'mistakes are'} saved. Unlock ${filteredHiddenCount === 1 ? 'it' : 'them'} with Pro.`
                  : `${filteredHiddenCount} older ${activeSubject} ${filteredHiddenCount === 1 ? 'mistake is' : 'mistakes are'} saved. Unlock ${filteredHiddenCount === 1 ? 'it' : 'them'} with Pro.`
              }
            />
          )}
        </div>
      )}
    </PageWrapper>
  );
};
export default Mistakes;
