import React from 'react';
import {
  BarChart3,
  BookOpen,
  CalendarCheck,
  Check,
  Flame,
  Gamepad2,
  Home,
  Languages,
  Layers,
  ListChecks,
  Timer,
  TriangleAlert,
} from 'lucide-react';
import { AppMark } from '../../common/AppMark';
import { Ody } from '../../common/Ody';
import { CoinIcon } from '../../play/CoinIcon';
import { StatusBar } from '../PhoneHome';

/**
 * Static mock screens for the /let landing page device stage.
 * LetDesktopHome is laid out at 1440 x 900 (MacBook scales it);
 * LetPhoneQuestion is laid out at 393 x 852 (IPhone scales it);
 * LetFilipinoCard is a compact card showing Filipino-language item support.
 * Sample data only.
 */

const NAV = [
  { icon: Home, label: 'Home', active: true },
  { icon: BookOpen, label: 'Subjects' },
  { icon: ListChecks, label: 'Practice' },
  { icon: Layers, label: 'Flashcards' },
  { icon: Gamepad2, label: 'Play' },
  { icon: Timer, label: 'Mock exam' },
  { icon: TriangleAlert, label: 'Mistakes' },
  { icon: BarChart3, label: 'Analytics' },
];

const SUBJECT_PROGRESS = [
  { code: 'GenEd', name: 'General Education', pct: 76 },
  { code: 'ProfEd', name: 'Professional Education', pct: 68 },
  { code: 'Major', name: 'Major: English', pct: 72 },
] as const;

const TODAY_TOPICS = [
  { subject: 'GenEd', topic: 'Purposive Communication', done: true },
  { subject: 'ProfEd', topic: 'Child & Adolescent Development', done: true },
  { subject: 'Major: English', topic: 'Stylistics & Discourse Analysis', done: false },
] as const;

const card = 'rounded-2xl border border-slate-100 bg-white dark:border-slate-800 dark:bg-slate-900';

export const LetDesktopHome: React.FC = () => (
  <div className="flex h-full w-full bg-slate-50 font-sans text-slate-800 dark:bg-slate-950 dark:text-slate-100">
    {/* Sidebar */}
    <aside className="flex w-[256px] shrink-0 flex-col border-r border-slate-100 bg-white dark:border-slate-800 dark:bg-slate-900">
      <div className="flex items-center gap-3 border-b border-slate-50 px-6 py-6 dark:border-slate-800/50">
        <AppMark size={38} />
        <div>
          <p className="font-display text-[17px] font-bold leading-tight text-slate-900 dark:text-white">
            Lakbai <span className="text-[#b8470a] dark:text-[#ff8a3d]">AI</span>
          </p>
          <p className="text-[12px] font-medium text-slate-500 dark:text-slate-400">LET · Secondary (English)</p>
        </div>
      </div>
      <nav className="flex-1 space-y-1 px-4 py-5">
        {NAV.map(({ icon: Icon, label, active }) => (
          <span
            key={label}
            className={
              active
                ? 'flex items-center gap-3 rounded-xl bg-blue-50 px-4 py-3 text-[14px] font-semibold text-blue-700 dark:bg-blue-500/15 dark:text-blue-300'
                : 'flex items-center gap-3 rounded-xl px-4 py-3 text-[14px] font-medium text-slate-600 dark:text-slate-300'
            }
          >
            <Icon className="h-[18px] w-[18px]" />
            {label}
          </span>
        ))}
      </nav>
      <div className="m-4 rounded-2xl bg-navy p-4 text-warm-white">
        <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-blue-400">Pro</p>
        <p className="mt-1 text-[13px] leading-snug text-mist">Unlimited questions, mock boards and Ody.</p>
      </div>
    </aside>

    {/* Main */}
    <main className="flex-1 overflow-hidden">
      <div className="flex h-[72px] items-center justify-between border-b border-slate-100 bg-white/80 px-10 dark:border-slate-800 dark:bg-slate-900/80">
        <p className="font-display text-[16px] font-semibold text-slate-700 dark:text-slate-200">Home</p>
        <span className="flex items-center gap-3">
          <span className="flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1.5 text-[14px] font-bold text-amber-600 dark:bg-amber-500/15 dark:text-amber-400">
            <Flame className="h-4 w-4" /> 14
          </span>
          <span className="flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1.5 text-[14px] font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-200">
            <CoinIcon className="h-4 w-4" /> 120
          </span>
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-500 text-[13px] font-bold text-slate-900">LR</span>
        </span>
      </div>

      <div className="grid grid-cols-[1fr_340px] gap-6 px-10 py-8">
        <div className="space-y-6">
          <div>
            <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-slate-500 dark:text-slate-400">
              Tuesday, January 12
            </p>
            <p className="mt-1 font-display text-[34px] font-semibold tracking-tight text-slate-900 dark:text-slate-50">
              Good evening, <span className="font-bold">Lia</span>!
            </p>
          </div>

          <div className="flex items-center justify-between rounded-2xl bg-navy px-7 py-6 text-warm-white">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-blue-400">Daily challenge · LET</p>
              <p className="mt-1.5 font-display text-[24px] font-bold">10 questions</p>
              <p className="text-[14px] text-mist">GenEd, ProfEd and Major: English · about 5 min</p>
            </div>
            <span className="rounded-xl bg-blue-500 px-6 py-3 text-[15px] font-bold text-slate-900">Start</span>
          </div>

          <div className={`${card} p-6`}>
            <div className="flex items-center justify-between">
              <p className="font-display text-[17px] font-bold text-slate-900 dark:text-slate-50">Track progress</p>
              <span className="text-[12px] font-semibold text-slate-500 dark:text-slate-400">Secondary · BSEd</span>
            </div>
            <div className="mt-4 space-y-4">
              {SUBJECT_PROGRESS.map((s) => (
                <div key={s.code}>
                  <div className="flex justify-between text-[13px]">
                    <span className="font-bold text-slate-800 dark:text-slate-100">
                      {s.name} <span className="font-medium text-slate-500 dark:text-slate-400">({s.code})</span>
                    </span>
                    <span className="font-semibold text-slate-600 dark:text-slate-300 tabular-nums">{s.pct}%</span>
                  </div>
                  <div className="mt-1.5 h-2.5 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                    <div className="h-full rounded-full bg-blue-500" style={{ width: `${s.pct}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className={`${card} p-6`}>
            <div className="flex items-center justify-between">
              <p className="flex items-center gap-2 font-display text-[16px] font-bold text-slate-900 dark:text-slate-50">
                <CalendarCheck className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                Today
              </p>
              <span className="text-[12px] font-semibold text-blue-600 dark:text-blue-400">2 of 3 done</span>
            </div>
            <ul className="mt-4 space-y-3">
              {TODAY_TOPICS.map((item) => (
                <li
                  key={item.topic}
                  className="flex items-start gap-3 rounded-xl border border-slate-100 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-950/60"
                >
                  <span
                    className={
                      item.done
                        ? 'mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-500 text-white'
                        : 'mt-0.5 h-5 w-5 shrink-0 rounded-full border-2 border-slate-300 dark:border-slate-600'
                    }
                  >
                    {item.done && <Check className="h-3 w-3" strokeWidth={3} />}
                  </span>
                  <div className="min-w-0">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      {item.subject}
                    </p>
                    <p
                      className={
                        item.done
                          ? 'text-[13px] font-medium text-slate-500 line-through dark:text-slate-400'
                          : 'text-[13px] font-semibold text-slate-800 dark:text-slate-100'
                      }
                    >
                      {item.topic}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex items-end gap-3 overflow-hidden rounded-2xl bg-blue-50 px-5 pt-4 dark:bg-blue-500/10">
            <Ody expression="happy" size={104} decorative className="-mb-1 shrink-0" />
            <div className="mb-5 rounded-2xl bg-white px-4 py-3 shadow-sm dark:bg-slate-900">
              <p className="text-[13px] font-bold text-blue-600 dark:text-blue-400">Ody</p>
              <p className="mt-0.5 text-[13px] leading-snug text-slate-600 dark:text-slate-300">
                14-day streak! One Major topic left for today.
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  </div>
);

const PROFED_ITEM = {
  topic: 'Child & Adolescent Development',
  question:
    'A kindergarten pupil insists that a tall, narrow glass holds more juice than a short, wide glass even after watching the same amount poured between them. According to Piaget, what does this illustrate?',
  choices: ['Egocentrism', 'Centration', 'Object permanence', 'Abstract reasoning'],
  correctIndex: 1,
  explanation:
    "In Piaget's preoperational stage (ages 2–7), centration is focusing on one noticeable feature—like height—while ignoring width, which prevents conservation.",
};

/** iPhone screen: Professional Education item with choices and explanation (393 x 852). */
export const LetPhoneQuestion: React.FC = () => (
  <div className="relative flex h-full w-full flex-col overflow-hidden bg-slate-50 font-sans text-slate-800 dark:bg-slate-950 dark:text-slate-100">
    <StatusBar />
    <div className="flex items-center justify-between border-b border-slate-100 bg-white/90 px-5 py-3 dark:border-slate-800 dark:bg-slate-900/90">
      <span className="text-[12px] font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
        ProfEd · Practice
      </span>
      <span className="rounded-full bg-teal-50 px-2.5 py-1 text-[11px] font-bold text-teal-700 dark:bg-teal-950/40 dark:text-teal-300">
        7 of 10
      </span>
    </div>

    <div className="flex-1 space-y-4 px-4 py-4">
      <div className={`${card} p-4`}>
        <span className="inline-block rounded-md bg-slate-100 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-slate-600 dark:bg-slate-800 dark:text-slate-300">
          {PROFED_ITEM.topic}
        </span>
        <p className="mt-2.5 text-[14.5px] font-semibold leading-snug text-slate-900 dark:text-slate-50">
          {PROFED_ITEM.question}
        </p>

        <div className="mt-3.5 space-y-2">
          {PROFED_ITEM.choices.map((choice, idx) => {
            const isCorrect = idx === PROFED_ITEM.correctIndex;
            return (
              <div
                key={choice}
                className={
                  isCorrect
                    ? 'flex items-center justify-between rounded-xl border-2 border-teal-500 bg-teal-50/70 px-3.5 py-2.5 text-[13.5px] font-semibold text-teal-900 dark:bg-teal-950/30 dark:text-teal-200'
                    : 'flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50/60 px-3.5 py-2.5 text-[13.5px] text-slate-500 dark:border-slate-800 dark:bg-slate-950/50 dark:text-slate-400'
                }
              >
                <span>
                  <span className="mr-2 font-bold">{'ABCD'[idx]}.</span>
                  {choice}
                </span>
                {isCorrect && (
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-teal-500 text-white">
                    <Check className="h-3 w-3" strokeWidth={3} />
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <div className="rounded-2xl border border-l-4 border-slate-200 border-l-teal-500 bg-white p-4 shadow-sm dark:border-slate-800 dark:border-l-teal-500 dark:bg-slate-900">
        <p className="text-[11px] font-bold uppercase tracking-wider text-teal-600 dark:text-teal-400">
          Explanation
        </p>
        <p className="mt-1.5 text-[12.5px] leading-relaxed text-slate-600 dark:text-slate-300">
          {PROFED_ITEM.explanation}
        </p>
      </div>
    </div>
  </div>
);

const FILIPINO_ITEM = {
  question: 'Sa pangungusap na "Magandang umaga po, Ginang Reyes", anong bahagi ng pananalita ang salitang maganda?',
  choices: ['Pangngalan', 'Pang-uri', 'Panghalip', 'Pandiwa'],
  correctIndex: 1,
  explanation: 'Ang "maganda" ay pang-uri dahil naglalarawan ito sa pangngalang "umaga".',
};

/** Compact floating card showing a General Education Filipino item written in Filipino. */
export const LetFilipinoCard: React.FC = () => (
  <div className="w-[300px] rounded-3xl border border-slate-200/90 bg-white p-5 shadow-2xl dark:border-slate-700 dark:bg-slate-900">
    <div className="flex items-center justify-between gap-2">
      <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-2.5 py-1 text-[11px] font-bold text-blue-700 dark:bg-blue-500/15 dark:text-blue-300">
        <Languages className="h-3.5 w-3.5" aria-hidden />
        Filipino items in Filipino
      </span>
      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">GenEd</span>
    </div>

    <p className="mt-3 text-[13.5px] font-semibold leading-snug text-slate-900 dark:text-slate-50">
      {FILIPINO_ITEM.question}
    </p>

    <div className="mt-3 grid grid-cols-2 gap-1.5">
      {FILIPINO_ITEM.choices.map((choice, idx) => {
        const isCorrect = idx === FILIPINO_ITEM.correctIndex;
        return (
          <div
            key={choice}
            className={
              isCorrect
                ? 'flex items-center justify-between rounded-xl border border-teal-500 bg-teal-50 px-2.5 py-2 text-[12px] font-bold text-teal-800 dark:bg-teal-950/40 dark:text-teal-200'
                : 'rounded-xl border border-slate-100 bg-slate-50 px-2.5 py-2 text-[12px] font-medium text-slate-600 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-400'
            }
          >
            <span>
              {'ABCD'[idx]}. {choice}
            </span>
            {isCorrect && <Check className="h-3.5 w-3.5 shrink-0 text-teal-600 dark:text-teal-400" strokeWidth={3} />}
          </div>
        );
      })}
    </div>

    <p className="mt-3 border-t border-slate-100 pt-2.5 text-[11.5px] leading-relaxed text-slate-600 dark:border-slate-800 dark:text-slate-300">
      {FILIPINO_ITEM.explanation}
    </p>
  </div>
);
