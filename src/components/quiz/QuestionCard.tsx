import React from 'react';
import { useCalculatorFor } from '../calculator/calcStore';
import { ReportQuestion } from './ReportQuestion';
import { Bookmark, HelpCircle } from 'lucide-react';
import { Question } from '../../types';
import { AnswerOption } from './AnswerOption';
import { Card } from '../common/Card';
import { CATEGORY_LABELS } from '../../lib/questionCategory';
import { AskOdy } from './AskOdy';
import { OPTION_LETTERS, isPicked, isSata, correctIndexes } from '../../lib/sata';
import { QuestionStem } from './QuestionStem';
import { localizeQuestion, useContentLang } from '../../lib/contentLang';
import { RichText } from '../common/RichText';

interface QuestionCardProps {
  question: Question;
  /** The pick: an option index, or a bitmask of options for select-all-that-apply (see lib/sata.ts). */
  selectedIdx?: number;
  showFeedback: boolean;
  isBookmarked: boolean;
  onBookmarkToggle: () => void;
  onSelectOption: (optionIdx: number) => void;
  /** Option indices removed by hints. */
  removedOptions?: ReadonlySet<number>;
  /** Rendered between the question and the choices (the hint bar). */
  hintSlot?: React.ReactNode;
}

export const QuestionCard: React.FC<QuestionCardProps> = ({
  question: held,
  selectedIdx,
  showFeedback,
  isBookmarked,
  onBookmarkToggle,
  onSelectOption,
  removedOptions,
  hintSlot,
}) => {
  // A question held by the page (choices already shuffled) follows the chosen language, order unchanged.
  const lang = useContentLang();
  const question = localizeQuestion(held, lang);
  const sata = isSata(question);
  const correct = correctIndexes(question);
  useCalculatorFor(question.category === 'problem');

  return (
    <div className="space-y-5">
      <Card className="p-6 relative overflow-hidden">
        {/* Topic Header & Bookmark */}
        <div className="flex justify-between items-center mb-4">
          <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
            {question.category && (
              <span
                className={
                  question.category === 'problem'
                    ? 'px-2 py-0.5 rounded bg-blue-50 text-blue-600 dark:bg-blue-950/30 dark:text-blue-400'
                    : 'px-2 py-0.5 rounded bg-teal-50 text-teal-600 dark:bg-teal-950/30 dark:text-teal-300'
                }
              >
                {CATEGORY_LABELS[question.category]}
              </span>
            )}
            <span className="bg-slate-50 dark:bg-slate-800 px-2 py-0.5 rounded text-slate-500 dark:text-slate-400">
              {question.topic}
            </span>
            {question.reference && (
              <span className="text-slate-300 dark:text-slate-600 font-normal">
                &bull; Ref: {question.reference}
              </span>
            )}
          </div>
          <button
            onClick={onBookmarkToggle}
            className="p-2 rounded-full hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-400 hover:text-amber-500 transition-colors"
            aria-label={isBookmarked ? "Remove bookmark" : "Bookmark question"}
          >
            <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-amber-500 text-amber-500' : ''}`} />
          </button>
        </div>

        {/* Question Text */}
        <QuestionStem
          text={question.question}
          math={question.math}
          figure={question.figure}
          className="font-sans font-bold text-base md:text-lg text-slate-800 dark:text-slate-100 leading-relaxed mb-6"
        />

        {sata && (
          <p className="-mt-3 mb-4 text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
            Select all that apply
          </p>
        )}

        {hintSlot && <div className="-mt-2 mb-4">{hintSlot}</div>}

        {/* Option Choices */}
        <div className="grid grid-cols-1 gap-3">
          {question.options.map((option, idx) => {
            const isSelected = isPicked(question, selectedIdx, idx);
            const isCorrect = correct.includes(idx);
            const isIncorrect = isSelected && !isCorrect;

            return (
              <AnswerOption
                key={idx}
                letter={OPTION_LETTERS[idx]}
                text={option}
                math={question.math}
                isSelected={isSelected}
                isCorrect={isCorrect}
                isIncorrect={isIncorrect}
                showFeedback={showFeedback}
                onClick={() => onSelectOption(idx)}
                disabled={showFeedback}
                removed={removedOptions?.has(idx)}
                multi={sata}
                missed={sata && isCorrect && !isSelected}
              />
            );
          })}
        </div>
      </Card>

      {/* Explanations Card */}
      {showFeedback && (
        <Card className="p-5 border-l-4 border-l-teal-500 bg-teal-50/10" borderType="accent">
          <div className="flex items-center gap-2 mb-2 text-teal-600 dark:text-teal-400">
            <HelpCircle className="w-5 h-5 shrink-0" />
            <h4 className="font-display font-bold text-xs uppercase tracking-wider">
              Educational Explanation & Citations
            </h4>
          </div>
          <div className="font-sans text-xs md:text-sm leading-relaxed text-slate-600 dark:text-slate-300 space-y-2 whitespace-pre-line">
            <RichText text={question.explanation} math={question.math} />
          </div>
          <ReportQuestion questionId={question.id} className="mt-4" />
        </Card>
      )}

      {/* Ask Ody (AI): Pro only; renders nothing while the feature is switched off */}
      {/* Ask Ody's explain API takes one picked option, so it skips select-all-that-apply items */}
      {showFeedback && !sata && <AskOdy questionId={question.id} pick={selectedIdx ?? null} math={question.math} />}
    </div>
  );
};
export default QuestionCard;
