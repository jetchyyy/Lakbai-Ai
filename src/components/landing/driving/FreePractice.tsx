import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, RotateCcw, SignpostBig, XCircle, ListChecks } from 'lucide-react';
import { AnswerOption } from '../../quiz/AnswerOption';
import { QuestionStem } from '../../quiz/QuestionStem';
import { RichText } from '../../common/RichText';
import { FigureView } from '../../figures/LazyFigure';
import { LangSwitch } from '../../common/LangToggle';
import { localizeQuestion, useContentLang } from '../../../lib/contentLang';
import { OPTION_LETTERS, shuffleChoices } from '../../../lib/sata';
import { shuffleArray } from '../../../lib/utils';
import { DL_EXAM } from '../../../data/public/dlFacts';
import type { Question } from '../../../types';

interface Sample {
  placeholder?: boolean;
  questions: Question[];
  signs: Question[];
}

type Mode = 'quiz' | 'signs';
interface Run {
  mode: Mode;
  items: Question[];
  picks: (number | undefined)[];
  at: number;
  checked: boolean;
}

const MODES: Record<Mode, { title: string; blurb: string; icon: React.ElementType }> = {
  quiz: { title: 'Mixed questions', blurb: 'Road rules, laws, signs and safe driving, with an explanation after each answer.', icon: ListChecks },
  signs: { title: 'Road sign quiz', blurb: 'Look at the sign and pick what it means.', icon: SignpostBig },
};

/**
 * Free practice on the public page, no account: reads the small static sample (dl-sample.json,
 * built by scripts/build-dl-sample.mjs), never the whole bank. Scored against the real pass mark.
 * `open`: the track's flag is on, so the invitation leads to sign-up; otherwise to the waitlist on the same page.
 */
export const FreePractice: React.FC<{ open: boolean }> = ({ open }) => {
  const [sample, setSample] = useState<Sample | null>(null);
  const [failed, setFailed] = useState(false);
  const [run, setRun] = useState<Run | null>(null);
  const lang = useContentLang();

  useEffect(() => {
    let live = true;
    import('../../../data/public/dl-sample.json')
      .then((m) => live && setSample(m.default as unknown as Sample))
      .catch(() => live && setFailed(true));
    return () => {
      live = false;
    };
  }, []);

  const start = (mode: Mode) => {
    if (!sample) return;
    const pool = mode === 'quiz' ? sample.questions : sample.signs;
    // A fresh order of items and of choices each time; the Filipino choices follow the English ones.
    setRun({ mode, items: shuffleArray(pool).map(shuffleChoices), picks: [], at: 0, checked: false });
  };

  const done = run !== null && run.at >= run.items.length;
  // On the score screen there is no current question.
  const q = run && !done ? localizeQuestion(run.items[run.at], lang) : null;

  if (failed) return <p className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-6 text-sm text-slate-600 dark:text-slate-300">The practice could not load. Check your connection and refresh the page.</p>;

  return (
    <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-4 sm:p-6 md:p-8">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-slate-600 dark:text-slate-300">
          {run && !done ? (
            <span className="font-semibold tabular-nums text-slate-900 dark:text-slate-50">
              {MODES[run.mode].title}: {run.at + 1} of {run.items.length}
            </span>
          ) : (
            'No account, no email. Your answers stay in this browser tab.'
          )}
        </p>
        <LangSwitch />
      </div>

      {!run && (
        <div className="grid gap-3 sm:grid-cols-2">
          {(Object.keys(MODES) as Mode[]).map((mode) => {
            const Icon = MODES[mode].icon;
            const count = sample ? (mode === 'quiz' ? sample.questions.length : sample.signs.length) : null;
            return (
              <button
                key={mode}
                type="button"
                disabled={!sample}
                onClick={() => start(mode)}
                className="group text-left rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 p-5 min-h-[120px] hover:border-blue-300 dark:hover:border-blue-700 active:scale-[0.99] transition disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              >
                <span className="flex items-center gap-3">
                  <span className="w-10 h-10 shrink-0 rounded-xl bg-amber-100 dark:bg-amber-500/15 flex items-center justify-center">
                    <Icon className="w-5 h-5 text-amber-700 dark:text-amber-300" aria-hidden="true" />
                  </span>
                  <span className="font-display font-bold text-lg text-slate-900 dark:text-slate-50">
                    {MODES[mode].title}
                    {count !== null && <span className="ml-2 text-sm font-semibold text-slate-500 dark:text-slate-400">{count} items</span>}
                  </span>
                </span>
                <span className="mt-3 block text-sm text-slate-600 dark:text-slate-300">{MODES[mode].blurb}</span>
                <span className="mt-3 inline-flex items-center text-sm font-semibold text-blue-600 dark:text-blue-400">
                  Start
                  <ArrowRight className="w-4 h-4 ml-1.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </button>
            );
          })}
        </div>
      )}

      {run && q && (
        <div aria-live="polite">
          <div className="mb-3 h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800" aria-hidden="true">
            <div className="h-full rounded-full bg-blue-500 transition-all" style={{ width: `${(run.at / run.items.length) * 100}%` }} />
          </div>
          <QuestionStem text={q.question} figure={q.figure} className="font-sans font-bold text-base md:text-lg text-slate-800 dark:text-slate-100 leading-relaxed mb-5" />
          <div className="grid grid-cols-1 gap-3">
            {q.options.map((option, idx) => (
              <AnswerOption
                key={idx}
                letter={OPTION_LETTERS[idx]}
                text={option}
                isSelected={run.picks[run.at] === idx}
                isCorrect={run.checked && idx === q.answer}
                isIncorrect={run.checked && run.picks[run.at] === idx && idx !== q.answer}
                showFeedback={run.checked}
                disabled={run.checked}
                onClick={() => setRun({ ...run, picks: Object.assign([...run.picks], { [run.at]: idx }), checked: true })}
              />
            ))}
          </div>
          {run.checked && (
            <div className="mt-4 rounded-2xl border-l-4 border-l-teal-500 bg-teal-50/60 dark:bg-teal-950/20 p-4">
              <p className="text-sm font-bold text-slate-800 dark:text-slate-100">{run.picks[run.at] === q.answer ? 'Correct' : `Not quite. The answer is ${OPTION_LETTERS[q.answer]}.`}</p>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                <RichText text={q.explanation} />
              </p>
              <button
                type="button"
                onClick={() => setRun({ ...run, at: run.at + 1, checked: false })}
                className="mt-4 inline-flex items-center h-11 px-5 rounded-xl bg-blue-500 hover:bg-blue-400 text-slate-900 font-semibold active:scale-[0.97] transition"
              >
                {run.at + 1 === run.items.length ? 'See my score' : 'Next'}
                <ArrowRight className="w-4 h-4 ml-2" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>
      )}

      {run && done && <Result run={run} lang={lang} open={open} onAgain={() => start(run.mode)} onOther={() => start(run.mode === 'quiz' ? 'signs' : 'quiz')} onMenu={() => setRun(null)} />}
    </div>
  );
};

const Result: React.FC<{ run: Run; lang: 'en' | 'fil'; open: boolean; onAgain: () => void; onOther: () => void; onMenu: () => void }> = ({ run, lang, open, onAgain, onOther, onMenu }) => {
  const total = run.items.length;
  const score = useMemo(() => run.items.filter((it, i) => run.picks[i] === it.answer).length, [run]);
  const need = Math.ceil((DL_EXAM.passPercent / 100) * total);
  const passed = score >= need;
  const percent = Math.round((score / total) * 100);
  const missed = run.items.map((it, i) => ({ it: localizeQuestion(it, lang), i })).filter(({ it, i }) => run.picks[i] !== it.answer);
  return (
    <div>
      <div className={`rounded-2xl p-5 sm:p-6 ${passed ? 'bg-emerald-50 dark:bg-emerald-950/30' : 'bg-amber-50 dark:bg-amber-950/20'}`}>
        <p className="flex items-center gap-2 text-sm font-semibold text-slate-600 dark:text-slate-300">
          {passed ? <CheckCircle2 className="w-5 h-5 text-emerald-600" aria-hidden="true" /> : <XCircle className="w-5 h-5 text-amber-600" aria-hidden="true" />}
          {passed ? 'You are above the pass mark' : 'Below the pass mark, keep practicing'}
        </p>
        <p className="mt-2 font-display font-bold text-5xl tabular-nums text-slate-900 dark:text-slate-50">
          {score}
          <span className="text-2xl text-slate-500 dark:text-slate-400"> / {total}</span>
        </p>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
          {percent}%. The LTO exam passes at {DL_EXAM.passPercent}%, which is {need} of {total} here.
        </p>
      </div>

      <div className="mt-5 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-800 p-5">
        <h3 className="font-display font-bold text-lg text-slate-900 dark:text-slate-50">Next: the full {DL_EXAM.items}-item mock exam</h3>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
          Make a free account to save your progress, take a full {DL_EXAM.items}-item mock exam like the real one, and practice the topics you keep missing.
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          {open ? (
            <Link to="/signup?license=dl" className="inline-flex items-center h-12 px-6 rounded-xl bg-blue-500 hover:bg-blue-400 text-slate-900 font-semibold active:scale-[0.97] transition">
              Create a free account
              <ArrowRight className="w-4 h-4 ml-2" aria-hidden="true" />
            </Link>
          ) : (
            <a href="#waitlist" className="inline-flex items-center h-12 px-6 rounded-xl bg-blue-500 hover:bg-blue-400 text-slate-900 font-semibold active:scale-[0.97] transition">
              Get notified when the mock exam opens
              <ArrowRight className="w-4 h-4 ml-2" aria-hidden="true" />
            </a>
          )}
          <button type="button" onClick={onAgain} className="inline-flex items-center h-12 px-5 rounded-xl border border-slate-300 dark:border-slate-700 font-semibold text-slate-700 dark:text-slate-200 hover:bg-white dark:hover:bg-slate-900">
            <RotateCcw className="w-4 h-4 mr-2" aria-hidden="true" />
            Try again
          </button>
          <button type="button" onClick={onOther} className="inline-flex items-center h-12 px-5 rounded-xl border border-slate-300 dark:border-slate-700 font-semibold text-slate-700 dark:text-slate-200 hover:bg-white dark:hover:bg-slate-900">
            {run.mode === 'quiz' ? 'Road sign quiz' : 'Mixed questions'}
          </button>
        </div>
      </div>

      {missed.length > 0 && (
        <div className="mt-5">
          <h3 className="font-display font-bold text-slate-900 dark:text-slate-50">What you missed</h3>
          <ul className="mt-2 space-y-2">
            {missed.map(({ it, i }) => (
              <li key={it.id}>
                <details className="group rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900">
                  <summary className="cursor-pointer list-none px-4 py-3 text-sm font-medium text-slate-800 dark:text-slate-100 [&::-webkit-details-marker]:hidden">{it.question}</summary>
                  <div className="px-4 pb-4 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {it.figure && <FigureView figure={it.figure} className="my-2" />}
                    <p>
                      <span className="font-semibold text-emerald-700 dark:text-emerald-400">Answer: </span>
                      {it.options[it.answer]}
                    </p>
                    {run.picks[i] !== undefined && (
                      <p>
                        <span className="font-semibold text-rose-700 dark:text-rose-400">You picked: </span>
                        {it.options[run.picks[i]!]}
                      </p>
                    )}
                    <p className="mt-1">{it.explanation}</p>
                  </div>
                </details>
              </li>
            ))}
          </ul>
        </div>
      )}
      <button type="button" onClick={onMenu} className="mt-5 text-sm font-semibold text-blue-600 dark:text-blue-400 underline-offset-2 hover:underline">
        Back to the practice menu
      </button>
    </div>
  );
};

export default FreePractice;
