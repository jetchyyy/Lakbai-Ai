import React, { useEffect, useRef } from 'react';
import { Check, X } from 'lucide-react';
import { celebrate, originOf } from '../../lib/celebrate';
import { cn } from '../../lib/utils';
import { RichText } from '../common/RichText';

interface AnswerOptionProps {
  letter: string;
  text: string;
  math?: boolean;
  isSelected: boolean;
  isCorrect?: boolean; // defined after answer verification
  isIncorrect?: boolean; // defined after answer verification
  showFeedback: boolean;
  onClick: () => void;
  disabled?: boolean;
  /** Taken out by a hint: shown struck through and not selectable. */
  removed?: boolean;
  /** Select-all-that-apply: shown as a checkbox, several can be on. */
  multi?: boolean;
  /** Feedback only: a correct option the person left out. */
  missed?: boolean;
}

export const AnswerOption: React.FC<AnswerOptionProps> = ({
  letter,
  text,
  math,
  isSelected,
  isCorrect,
  isIncorrect,
  showFeedback,
  onClick,
  disabled = false,
  removed = false,
  multi = false,
  missed = false,
}) => {
  const buttonRef = useRef<HTMLButtonElement | null>(null);
  const wasShownRef = useRef(showFeedback);

  useEffect(() => {
    if (showFeedback && !wasShownRef.current && isSelected) {
      const el = buttonRef.current;
      if (isCorrect) {
        celebrate('correct', originOf(el));
      } else if (isIncorrect) {
        celebrate('wrong', originOf(el));
        const motionOff =
          document.documentElement.dataset.motion === 'off' ||
          (typeof window.matchMedia === 'function' &&
            window.matchMedia('(prefers-reduced-motion: reduce)').matches);
        if (!motionOff && el && typeof el.animate === 'function') {
          try {
            el.animate(
              [
                { transform: 'translateX(0)' },
                { transform: 'translateX(-6px)' },
                { transform: 'translateX(6px)' },
                { transform: 'translateX(-4px)' },
                { transform: 'translateX(4px)' },
                { transform: 'translateX(0)' },
              ],
              { duration: 300, easing: 'ease-out' },
            );
          } catch {
            // ignore environments without Web Animations API support
          }
        }
      }
    }
    wasShownRef.current = showFeedback;
  }, [showFeedback, isSelected, isCorrect, isIncorrect]);

  return (
    <button
      ref={buttonRef}
      onClick={onClick}
      disabled={disabled || removed}
      role={multi ? 'checkbox' : undefined}
      aria-checked={multi ? isSelected : undefined}
      aria-label={removed ? `${letter}: removed by hint` : undefined}
      className={cn(
        removed && "opacity-40 line-through pointer-events-none",
        "w-full text-left flex items-start gap-4 p-4 rounded-xl border font-sans text-sm font-medium transition-all duration-200 select-none",
        
        // Default Hover State
        !disabled && "hover:bg-slate-50 dark:hover:bg-slate-800/40 cursor-pointer hover:border-slate-300 dark:hover:border-slate-600",
        
        // Selected (Not yet checked)
        isSelected && !showFeedback && "border-blue-600 bg-blue-50/30 dark:border-blue-500 dark:bg-blue-950/20 text-blue-800 dark:text-blue-300",
        
        // Default Style
        !isSelected && !showFeedback && "border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200",
        
        // Correct Feedback style
        showFeedback && missed && "border-dashed",
        showFeedback && isCorrect && "border-green-500 bg-green-50/20 dark:border-green-600 dark:bg-green-950/10 text-green-800 dark:text-green-300",
        
        // Incorrect Feedback style
        showFeedback && isIncorrect && "border-red-500 bg-red-50/20 dark:border-red-600 dark:bg-red-950/10 text-red-800 dark:text-red-300",
        
        // Feedback style for other non-selected, non-correct items
        showFeedback && !isCorrect && !isIncorrect && "border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50 text-slate-400 dark:text-slate-500 opacity-60"
      )}
    >
      {/* Option Badge */}
      <span
        className={cn(
          "flex items-center justify-center w-7 h-7 text-xs font-bold shrink-0 border transition-colors",
          
          // Default styling
          multi ? "rounded-md" : "rounded-lg",
          !isSelected && !showFeedback && "bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400",
          
          // Selected
          isSelected && !showFeedback && "bg-blue-600 border-blue-600 text-white",
          
          // Correct
          showFeedback && isCorrect && "bg-green-600 border-green-600 text-white",
          
          // Incorrect
          showFeedback && isIncorrect && "bg-red-600 border-red-600 text-white"
        )}
      >
        {showFeedback && isCorrect ? (
          <Check className="w-4 h-4" />
        ) : showFeedback && isIncorrect ? (
          <X className="w-4 h-4" />
        ) : multi && isSelected && !showFeedback ? (
          <Check className="w-4 h-4" />
        ) : (
          letter
        )}
      </span>

      {/* Option Text */}
      <span className={cn("pt-0.5 leading-relaxed", math && "min-w-0")}><RichText text={text} math={math} /></span>
      {showFeedback && multi && (
        <span className="ml-auto shrink-0 pt-0.5 text-[10px] font-bold uppercase tracking-wider">
          {isCorrect && isSelected ? 'Correct pick' : isCorrect ? 'Missed' : isIncorrect ? 'Not correct' : ''}
        </span>
      )}
    </button>
  );
};
export default AnswerOption;
