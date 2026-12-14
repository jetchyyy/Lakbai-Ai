import React from 'react';
import {
  AlertCircle,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Award,
  BookOpen,
  Bookmark,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Flame,
  Gamepad2,
  Gift,
  HelpCircle,
  Home,
  Menu,
  Minus,
  Moon,
  Shuffle,
  Sun,
  TrendingUp,
  Trophy,
  X,
} from 'lucide-react';
import { AppMark, AppWordmark } from '../../common/AppMark';
import { MeanderField } from '../../common/Greek';
import { Ody } from '../../common/Ody';
import { CoinIcon } from '../../play/CoinIcon';
import { StatusBar } from '../PhoneHome';
import { NLE_PAPERS } from '../../../data/licenses';

/**
 * Stills of the Nursing (NLE) screens for the /nursing page, drawn to match the real app:
 * its top bar, tab bar, cards and colours. Laid out at 393 x 852 points (IPhone scales them).
 * Questions, cards, lab values and scenarios are real items from the NLE bank; the name,
 * streak and scores are sample data.
 */

const appCard = 'rounded-2xl border border-slate-100 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900';

/** The app's phone top bar (Navbar on small screens). */
const TopBar: React.FC = () => (
  <div className="flex h-14 shrink-0 items-center justify-between border-b border-slate-100 bg-white/80 px-4 dark:border-slate-800 dark:bg-slate-900/80">
    <div className="flex items-center gap-2.5">
      <AppMark size={32} />
      <span className="whitespace-nowrap font-display font-semibold text-slate-700 dark:text-slate-200">
        <AppWordmark />
      </span>
    </div>
    <div className="flex items-center gap-1.5">
      <span className="flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-1.5 text-xs font-bold text-amber-600 dark:bg-amber-950/20 dark:text-amber-400">
        <Flame className="h-4 w-4 fill-current text-amber-500" />9
      </span>
      <span className="flex items-center rounded-full bg-blue-50 px-2.5 py-1.5 text-blue-700 dark:bg-blue-950/30 dark:text-blue-300">
        <Gift className="h-4 w-4" />
      </span>
      <span className="p-2.5 text-slate-500">
        <Moon className="h-5 w-5 text-slate-600 dark:hidden" />
        <Sun className="hidden h-5 w-5 text-amber-400 dark:block" />
      </span>
      <span className="border-l border-slate-100 pl-1.5 dark:border-slate-800">
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-500 font-display text-xs font-bold text-slate-900">BS</span>
      </span>
    </div>
  </div>
);

const TABS = [
  { icon: Home, label: 'Home' },
  { icon: Gamepad2, label: 'Play' },
  { icon: BookOpen, label: 'Subjects' },
  { icon: Award, label: 'Cards' },
  { icon: Menu, label: 'More' },
] as const;

type Tab = (typeof TABS)[number]['label'];

/** The app's phone tab bar (BottomNav), with room for the home indicator. */
const TabBar: React.FC<{ active: Tab }> = ({ active }) => (
  <div className="absolute inset-x-0 bottom-0 z-10 flex border-t border-slate-100 bg-white pb-6 dark:border-slate-800 dark:bg-slate-900">
    {TABS.map(({ icon: Icon, label }) => (
      <span
        key={label}
        className={`flex min-h-14 flex-1 flex-col items-center justify-center gap-1 text-[11px] font-semibold ${
          label === active ? 'text-blue-600 dark:text-blue-400' : 'text-slate-500 dark:text-slate-400'
        }`}
      >
        <span className={`flex h-7 w-12 items-center justify-center rounded-full ${label === active ? 'bg-blue-50 dark:bg-slate-800' : ''}`}>
          <Icon className="h-5 w-5" />
        </span>
        {label}
      </span>
    ))}
  </div>
);

/**
 * A phone screen of the app: status bar, top bar, the page, tab bar. `scroll` shifts the page
 * up (in points) to show it scrolled, as a real screenshot taken mid-page would.
 */
export const AppScreen: React.FC<{ tab: Tab; scroll?: number; children: React.ReactNode }> = ({ tab, scroll = 0, children }) => (
  <div className="relative flex h-full w-full flex-col overflow-hidden bg-slate-50 font-sans text-slate-800 dark:bg-slate-950 dark:text-slate-100">
    <div className="relative z-10 bg-white dark:bg-slate-900">
      <StatusBar />
      <TopBar />
    </div>
    <div className="relative flex-1 overflow-hidden">
      <div className="px-4 py-6" style={scroll ? { transform: `translateY(-${scroll}px)` } : undefined}>
        {children}
      </div>
    </div>
    <TabBar active={tab} />
  </div>
);

const CoinBalance: React.FC<{ coins: number }> = ({ coins }) => (
  <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-b from-slate-800 to-slate-950 py-0.5 pl-0.5 pr-3 text-sm font-extrabold tabular-nums text-amber-300 shadow-sm ring-2 ring-amber-400/70">
    <CoinIcon className="h-6 w-6 drop-shadow" />
    {coins}
  </span>
);

/** Play's game header: back arrow, title, and the round's counters on the right. */
const GameHeader: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <div className="mb-5 flex items-center justify-between gap-3">
    <div className="flex min-w-0 items-center gap-2">
      <span className="-ml-2 p-2.5 text-slate-500">
        <ArrowLeft className="h-5 w-5" />
      </span>
      <p className="truncate font-display text-xl font-bold text-slate-900 dark:text-slate-50">{title}</p>
    </div>
    <div className="flex shrink-0 items-center gap-2">{children}</div>
  </div>
);

const Combo: React.FC<{ n: number }> = ({ n }) => (
  <span className="inline-flex items-center gap-1 text-sm font-semibold text-blue-600 dark:text-blue-400">
    <Flame className="h-4 w-4" />x{n}
  </span>
);

const Count: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <span className="text-sm font-semibold tabular-nums text-slate-600 dark:text-slate-300">{children}</span>
);

const AccentButton: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = '' }) => (
  <span className={`inline-flex h-11 items-center justify-center rounded-xl bg-blue-500 px-5 text-sm font-semibold text-slate-900 ${className}`}>
    {children}
  </span>
);

type OptionState = 'correct' | 'dim';

/** A multiple-choice option after the answer is checked (AnswerOption). */
const Option: React.FC<{ letter: string; text: string; state: OptionState; size?: 'sm' | 'md' }> = ({ letter, text, state, size = 'sm' }) => (
  <div
    className={`flex w-full items-start gap-4 rounded-xl border p-4 text-left font-medium ${size === 'md' ? 'text-[15px]' : 'text-sm'} ${
      state === 'correct'
        ? 'border-green-500 bg-green-50/20 text-green-800 dark:border-green-600 dark:bg-green-950/10 dark:text-green-300'
        : 'border-slate-100 bg-slate-50/50 text-slate-400 opacity-60 dark:border-slate-800 dark:bg-slate-900/50 dark:text-slate-500'
    }`}
  >
    <span
      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border text-xs font-bold ${
        state === 'correct' ? 'border-green-600 bg-green-600 text-white' : 'border-slate-200 bg-slate-50 text-slate-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400'
      }`}
    >
      {state === 'correct' ? <Check className="h-4 w-4" /> : letter}
    </span>
    <span className="pt-0.5 leading-relaxed">{text}</span>
  </div>
);

// ---------------------------------------------------------------------------
// Home
// ---------------------------------------------------------------------------

const STATS = [
  { title: 'Daily Streak', value: '9 Days', icon: Flame, color: 'text-orange-500', bg: 'bg-orange-50 dark:bg-orange-950/20' },
  { title: 'Questions Solved', value: '486', icon: Trophy, color: 'text-blue-500', bg: 'bg-blue-50 dark:bg-blue-950/20' },
  { title: 'Average Accuracy', value: '74%', icon: TrendingUp, color: 'text-teal-500', bg: 'bg-teal-50 dark:bg-teal-950/20' },
  { title: 'Mistakes Pool', value: '38', icon: AlertCircle, color: 'text-red-500', bg: 'bg-red-50 dark:bg-red-950/20' },
] as const;

const StatCard: React.FC<(typeof STATS)[number]> = ({ title, value, icon: Icon, color, bg }) => (
  <div className={`flex items-center gap-4 p-5 ${appCard}`}>
    <div className={`shrink-0 rounded-xl p-3 ${bg} ${color}`}>
      <Icon className="h-6 w-6" />
    </div>
    <div className="min-w-0">
      <p className="text-xs font-bold uppercase tracking-wider text-slate-400">{title}</p>
      <p className="mt-0.5 font-display text-xl font-extrabold leading-tight tabular-nums text-slate-800 dark:text-slate-100">{value}</p>
    </div>
  </div>
);

/** Home with the NLE daily challenge, as on a phone. */
export const NurseHome: React.FC = () => (
  <AppScreen tab="Home">
    <div className="relative mb-8 flex items-center overflow-hidden rounded-3xl bg-navy p-5 text-warm-white ring-1 ring-slate-800">
      <MeanderField className="text-white/[0.045]" />
      <Ody expression="happy" size={64} panel decorative className="absolute right-5 top-5 z-20" />
      <div className="relative z-10 w-full min-w-0 text-left">
        <div className="min-h-[84px] pr-24">
          <span className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-1 text-[10.5px] font-bold uppercase tracking-wider text-orange-300">
            <Flame className="h-3.5 w-3.5" />
            Daily Challenge &middot; NLE
          </span>
          <p className="mb-2 font-display text-2xl font-bold leading-tight tracking-tight">Today&rsquo;s Daily Challenge</p>
        </div>
        <p className="mb-5 text-xs font-medium leading-relaxed text-mist">10 fresh questions · keep your streak alive</p>
        <div className="flex flex-col gap-2.5">
          <AccentButton className="w-full">
            Start Daily Challenge <ArrowRight className="ml-2 h-4 w-4" />
          </AccentButton>
          <span className="inline-flex h-11 w-full items-center justify-center rounded-xl border border-white/20 text-sm font-semibold text-warm-white">
            Play &amp; Review
          </span>
        </div>
      </div>
    </div>
    <div className="space-y-6">
      {STATS.map((s) => (
        <StatCard key={s.title} {...s} />
      ))}
    </div>
  </AppScreen>
);

// ---------------------------------------------------------------------------
// Practice question with its explanation (np4-097)
// ---------------------------------------------------------------------------

const GCS = {
  topic: 'Neurologic Disorders',
  question:
    "A client with a traumatic brain injury opens their eyes only to painful stimuli, utters incomprehensible sounds, and withdraws their arm from pain. What is the client's Glasgow Coma Scale (GCS) score?",
  options: ['12', '8', '10', '6'],
  answer: 1,
  explanation:
    'GCS = Eye opening to pain (2) + Verbal incomprehensible sounds (2) + Motor withdrawal from pain (4) = 8. A score of <=8 indicates severe brain injury/coma and typically requires airway protection/intubation.',
  reference: "Brunner & Suddarth's Medical-Surgical Nursing",
};

const QuestionChips: React.FC = () => (
  <div className="mb-4 flex items-center justify-between">
    <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-400">
      <span className="rounded bg-blue-50 px-2 py-0.5 text-blue-600 dark:bg-blue-950/30 dark:text-blue-400">Problem Solving</span>
      <span className="rounded bg-slate-50 px-2 py-0.5 text-slate-500 dark:bg-slate-800 dark:text-slate-400">{GCS.topic}</span>
    </div>
    <Bookmark className="h-4 w-4 shrink-0 text-slate-400" />
  </div>
);

const ExplanationCard: React.FC = () => (
  <div className="rounded-2xl border border-l-4 border-blue-500/25 border-l-teal-500 bg-white p-5 shadow-sm dark:border-blue-500/20 dark:border-l-teal-500 dark:bg-slate-900">
    <div className="mb-2 flex items-center gap-2 text-teal-600 dark:text-teal-400">
      <HelpCircle className="h-5 w-5 shrink-0" />
      <p className="font-display text-xs font-bold uppercase tracking-wider">Educational Explanation &amp; Citations</p>
    </div>
    <p className="text-[13px] leading-relaxed text-slate-600 dark:text-slate-300">{GCS.explanation}</p>
    <p className="mt-2 text-[12px] font-medium text-slate-400">Ref: {GCS.reference}</p>
  </div>
);

/** Practice mode after "Check Answer": the right option and its explanation. */
export const NurseQuiz: React.FC = () => (
  <AppScreen tab="Subjects" scroll={190}>
    <div className="mb-6 flex items-center justify-between">
      <span className="flex items-center gap-1.5 text-xs font-bold text-slate-400">
        <ArrowLeft className="h-4 w-4" /> Exit Practice Mode
      </span>
      <span className="rounded-xl border border-teal-200/50 bg-teal-50 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-teal-600 dark:bg-teal-950/20">
        Practice Mode &bull; Graded: 6 Correct
      </span>
    </div>
    <div className="mb-6">
      <div className="mb-1.5 flex items-center justify-between text-xs font-bold uppercase tracking-wider text-slate-400">
        <span>Question progress</span>
        <span>7 of 10 (70%)</span>
      </div>
      <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
        <div className="h-full w-[70%] rounded-full bg-blue-600" />
      </div>
    </div>
    <div className="space-y-5">
      <div className={`p-6 ${appCard}`}>
        <QuestionChips />
        <p className="mb-6 text-base font-bold leading-relaxed text-slate-800 dark:text-slate-100">{GCS.question}</p>
        <div className="grid gap-3">
          {GCS.options.map((o, i) => (
            <Option key={o} letter={'ABCD'[i]} text={o} state={i === GCS.answer ? 'correct' : 'dim'} />
          ))}
        </div>
      </div>
      <ExplanationCard />
    </div>
  </AppScreen>
);

// ---------------------------------------------------------------------------
// Play: Dosage Drill, Lab Values, Priority Call
// ---------------------------------------------------------------------------

export const DosageScreen: React.FC = () => (
  <AppScreen tab="Play">
    <GameHeader title="Dosage Drill">
      <span className="inline-flex items-center gap-1 text-sm font-semibold tabular-nums text-amber-600 dark:text-amber-400">
        <Flame className="h-4 w-4" />4
      </span>
      <span className="text-sm font-semibold tabular-nums text-blue-600 dark:text-blue-400">4/10</span>
      <CoinBalance coins={54} />
    </GameHeader>
    <div className="mb-5 h-1.5 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
      <div className="h-full w-[40%] bg-blue-500" />
    </div>
    <div className={`space-y-4 p-5 ${appCard}`}>
      <div className="flex items-center justify-between gap-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
        <span className="uppercase tracking-wider">IV Drip Rate</span>
        <span className="tabular-nums">Problem 4 of 10</span>
      </div>
      <p className="text-base font-semibold leading-relaxed text-slate-900 dark:text-slate-50">
        Infuse 1000 mL of 0.9% Sodium Chloride (PNSS) over 8 hours using a tubing set with a drop factor of 20 gtt/mL. What is the drip rate in gtt/min?
        (Round to the nearest whole drop.)
      </p>
      <div className="relative flex min-h-[48px] items-center rounded-xl border border-slate-300 bg-white px-4 text-base font-semibold tabular-nums text-slate-900 opacity-75 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-50">
        42
        <span className="absolute right-3.5 text-sm font-semibold text-slate-500 dark:text-slate-400">gtt/min</span>
      </div>
      <div className="space-y-2.5 rounded-xl border border-green-200 bg-green-50/70 p-4 dark:border-green-900/60 dark:bg-green-950/30">
        <p className="flex items-center gap-2 text-sm font-bold text-green-700 dark:text-green-400">
          <CheckCircle2 className="h-5 w-5 shrink-0" /> Correct! 42 gtt/min
        </p>
        <div className="space-y-1 text-xs text-slate-700 dark:text-slate-200">
          <p className="font-semibold text-slate-800 dark:text-slate-100">Working:</p>
          <ul className="space-y-1 font-mono text-[11px] leading-snug">
            <li>Drip rate = (Volume in mL × Drop factor) ÷ Time in minutes</li>
            <li>Time = 8 hours (480 minutes)</li>
            <li>Drip rate = (1000 mL × 20 gtt/mL) ÷ 480 min = 41.67 gtt/min</li>
            <li>Rounded to nearest whole drop = 42 gtt/min</li>
          </ul>
        </div>
        <AccentButton className="w-full">Next problem</AccentButton>
      </div>
    </div>
  </AppScreen>
);

export const LabScreen: React.FC = () => (
  <AppScreen tab="Play">
    <GameHeader title="Lab Values">
      <CoinBalance coins={54} />
      <Combo n={3} />
      <Count>5/10</Count>
    </GameHeader>
    <div className="space-y-4">
      <div className={`p-5 ${appCard}`}>
        <span className="mb-3 inline-block rounded-full bg-teal-50 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-teal-700 dark:bg-teal-950/40 dark:text-teal-300">
          Electrolytes
        </span>
        <p className="font-display text-lg font-bold text-slate-900 dark:text-slate-50">Serum Potassium (K⁺)</p>
        <div className="my-5 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-5 text-center dark:border-slate-800 dark:bg-slate-900/60">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Client result</p>
          <p className="mt-1 font-display text-3xl font-bold tabular-nums text-slate-900 dark:text-slate-50">
            6.1 <span className="text-lg font-semibold text-slate-500 dark:text-slate-400">mEq/L</span>
          </p>
        </div>
        <div className="grid grid-cols-3 gap-2.5">
          {[
            { label: 'Low', icon: ArrowDown },
            { label: 'Normal', icon: Minus },
            { label: 'High', icon: ArrowUp },
          ].map(({ label, icon: Icon }) => (
            <span
              key={label}
              className={`flex min-h-[56px] flex-col items-center justify-center gap-1 rounded-xl border px-3 py-3 text-sm font-bold ${
                label === 'High'
                  ? 'border-green-600 bg-green-50 text-green-800 dark:bg-green-950/40 dark:text-green-300'
                  : 'border-slate-200 bg-white text-slate-800 opacity-60 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100'
              }`}
            >
              <Icon className="h-4 w-4" />
              {label}
            </span>
          ))}
        </div>
      </div>
      <div className="rounded-2xl border border-green-500/20 bg-white p-5 shadow-sm dark:border-green-500/10 dark:bg-slate-900">
        <p className="flex items-center gap-2 font-semibold text-green-700 dark:text-green-400">
          <CheckCircle2 className="h-5 w-5" /> Correct!
        </p>
        <p className="mt-2.5 text-sm text-slate-800 dark:text-slate-200">
          <span className="font-semibold">Normal range:</span> 3.5–5.0 mEq/L (3.5–5.0 mmol/L)
        </p>
        <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          3.5–5.0 mEq/L is the classic NLE standard. Both hypo- and hyperkalemia risk fatal arrhythmias.
        </p>
        <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">Source: Brunner &amp; Suddarth, 15th ed., Appendix A</p>
      </div>
      <div className="flex justify-end">
        <AccentButton>Next result</AccentButton>
      </div>
    </div>
  </AppScreen>
);

/** pri-01 from the Priority Call scenarios. */
export const PriorityScreen: React.FC = () => (
  <AppScreen tab="Play" scroll={64}>
    <GameHeader title="Priority Call">
      <CoinBalance coins={54} />
      <Combo n={2} />
      <Count>3/10</Count>
    </GameHeader>
    <div className="space-y-4">
      <div className={`p-5 ${appCard}`}>
        <p className="mb-5 text-base font-semibold leading-relaxed text-slate-900 dark:text-slate-50">
          A nurse receives shift report on four post-operative clients. Which client should the nurse see first?
        </p>
        <div className="grid gap-3">
          {[
            'A client 4 hours post-thyroidectomy who has inspiratory stridor and a hoarse voice',
            'A client 1 day post-appendectomy reporting incisional pain of 6/10',
            'A client 2 days post-cholecystectomy who has not passed flatus yet',
            'A client 6 hours post-herniorrhaphy with mild nausea after sipping water',
          ].map((t, i) => (
            <Option key={t} letter={'ABCD'[i]} text={t} state={i === 0 ? 'correct' : 'dim'} />
          ))}
        </div>
      </div>
      <div className="rounded-2xl border border-green-500/20 bg-white p-5 shadow-sm dark:border-green-500/10 dark:bg-slate-900">
        <div className="flex items-center justify-between gap-2">
          <p className="flex items-center gap-2 font-semibold text-green-700 dark:text-green-400">
            <CheckCircle2 className="h-5 w-5" /> Priority call right!
          </p>
          <span className="rounded-full bg-red-50 px-2.5 py-0.5 text-xs font-bold uppercase tracking-wider text-red-700 dark:bg-red-950/40 dark:text-red-300">ABC</span>
        </div>
        <p className="mt-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Inspiratory stridor after thyroidectomy indicates laryngeal edema, hematoma compression, or vocal cord paralysis threatening airway patency.
          Airway always takes top priority.
        </p>
        <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">Source: Brunner &amp; Suddarth, 15th ed., Ch. 52</p>
      </div>
    </div>
  </AppScreen>
);

// ---------------------------------------------------------------------------
// Flashcards and mock board exam
// ---------------------------------------------------------------------------

/** fc-np2-002 (Naegele's rule), flipped to its answer. */
export const NurseFlashcard: React.FC = () => (
  <AppScreen tab="Cards">
    <div className="mb-6 flex flex-col gap-4">
      <div>
        <p className="font-display text-2xl font-extrabold text-slate-800 dark:text-slate-100">Concept Flashcards</p>
        <p className="mt-0.5 text-xs font-medium text-slate-400">Active recall drills for key terms, rules and facts.</p>
      </div>
      <span className="inline-flex h-9 w-fit items-center rounded-xl bg-slate-100 px-3.5 text-xs font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-200">
        <Shuffle className="mr-1.5 h-4 w-4" /> Shuffle Cards
      </span>
    </div>
    <div className="mb-6 flex gap-1.5 overflow-hidden border-b border-slate-50 pb-3 dark:border-slate-800/80">
      {['ALL', 'NP1', 'NP2', 'NP3', 'NP4', 'NP5'].map((s) => (
        <span
          key={s}
          className={`shrink-0 rounded-xl px-4 py-2 text-xs font-bold ${
            s === 'NP2'
              ? 'bg-blue-600 text-white shadow-sm shadow-blue-500/10'
              : 'border border-slate-200/40 bg-slate-50 text-slate-500 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400'
          }`}
        >
          {s}
        </span>
      ))}
    </div>
    <div className="flex flex-col items-center gap-6">
      <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Card 2 of 13</p>
      <div className="flex h-80 w-full flex-col rounded-2xl border border-slate-100 bg-slate-50 p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="mb-4 flex items-center justify-between">
          <span className="rounded bg-teal-50 px-2.5 py-1 text-[10px] font-extrabold text-teal-600 dark:bg-teal-950/30 dark:text-teal-400">ANSWER CITATION</span>
          <Bookmark className="h-4 w-4 text-slate-400" />
        </div>
        <div className="flex flex-1 flex-col items-center justify-center px-2 text-center">
          <p className="text-[12px] font-bold uppercase tracking-wider text-slate-400">LMP October 10, 2025 · Naegele&rsquo;s rule</p>
          <p className="mt-3 text-sm font-semibold leading-relaxed text-slate-700 dark:text-slate-200">
            July 17, 2026 (October minus 3 months = July; 10 + 7 = 17; 2025 + 1 = 2026).
          </p>
        </div>
        <div className="flex justify-center gap-4 border-t border-slate-100 pt-4 dark:border-slate-800">
          <span className="flex items-center gap-1.5 rounded-lg border border-red-200 bg-red-50 px-3 py-1.5 text-xs font-bold text-red-600 dark:border-red-900/30 dark:bg-red-950/20 dark:text-red-400">
            <X className="h-3.5 w-3.5" /> Need Review
          </span>
          <span className="flex items-center gap-1.5 rounded-lg border border-green-200 bg-green-50 px-3 py-1.5 text-xs font-bold text-green-600 dark:border-green-900/30 dark:bg-green-950/20 dark:text-green-400">
            <Check className="h-3.5 w-3.5" /> Got It
          </span>
        </div>
      </div>
      <div className="flex items-center gap-4">
        <span className="inline-flex h-9 items-center rounded-xl bg-slate-100 px-3.5 text-slate-700 dark:bg-slate-800 dark:text-slate-200">
          <ChevronLeft className="h-4 w-4" />
        </span>
        <span className="flex gap-4 text-xs font-bold">
          <span className="rounded-lg bg-green-50 px-3 py-1 text-green-600 dark:bg-green-950/20">Got It: 7</span>
          <span className="rounded-lg bg-red-50 px-3 py-1 text-red-600 dark:bg-red-950/20">Review: 2</span>
        </span>
        <span className="inline-flex h-9 items-center rounded-xl bg-slate-100 px-3.5 text-slate-700 dark:bg-slate-800 dark:text-slate-200">
          <ChevronRight className="h-4 w-4" />
        </span>
      </div>
    </div>
  </AppScreen>
);

/** The NLE mock board paper picker. */
export const MockBoardScreen: React.FC = () => (
  <AppScreen tab="Subjects">
    <span className="mb-6 flex items-center gap-1.5 text-xs font-bold text-slate-400">
      <ArrowLeft className="h-4 w-4" /> Back
    </span>
    <p className="font-display text-2xl font-bold text-slate-900 dark:text-slate-50">Mock Board Exam</p>
    <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
      Pick a subject and take its paper the way the NLE runs it: 2 hours, one sitting, passing mark 75%. Every paper is freshly shuffled from the
      question bank, so no two are the same.
    </p>
    <div className="mt-6 grid gap-4">
      {NLE_PAPERS.map((p, i) => (
        <div key={p.code} className={`p-5 ${appCard} ${i === 2 ? 'border-2 border-blue-300 dark:border-blue-800' : ''}`}>
          <div className="flex items-center justify-between">
            <span className="font-display text-xl font-extrabold text-slate-900 dark:text-slate-50">NP{i + 1}</span>
            <ChevronRight className={`h-5 w-5 ${i === 2 ? 'text-blue-600' : 'text-slate-300'}`} />
          </div>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{p.name}</p>
          <p className="mt-3 flex items-center gap-3 text-xs font-bold text-slate-600 dark:text-slate-300">
            <span>100 items</span>
            <span className="flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" /> 2 hours
            </span>
          </p>
        </div>
      ))}
    </div>
  </AppScreen>
);

// ---------------------------------------------------------------------------
// Hero: iPhone Duo held sideways
// ---------------------------------------------------------------------------

/**
 * Wide still for the iPhone Duo held sideways (1000 x 790): practice mode as the app lays it
 * out on a wide screen. The left half is the question, the right half the explanation and
 * stats; nothing crosses the crease (x 470 to 530).
 */
export const NurseWide: React.FC = () => (
  <div className="relative h-full w-full bg-slate-50 font-sans text-slate-800 dark:bg-slate-950 dark:text-slate-100">
    <div className="flex h-[44px] items-center justify-end gap-2 px-8 text-[15px] font-semibold text-slate-900 dark:text-slate-50">
      <span>9:41</span>
    </div>
    <div className="grid h-[746px] grid-cols-[470px_470px] gap-[60px]">
      {/* Left half: the question */}
      <div className="pl-8 pr-4">
        <div className="mb-5 flex items-center justify-between">
          <span className="flex items-center gap-2.5">
            <AppMark size={32} />
            <span className="font-display font-semibold text-slate-700 dark:text-slate-200">
              <AppWordmark />
            </span>
          </span>
          <span className="rounded-xl border border-teal-200/50 bg-teal-50 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-teal-600 dark:bg-teal-950/20">
            Practice Mode &bull; NP IV
          </span>
        </div>
        <div className="mb-5">
          <div className="mb-1.5 flex items-center justify-between text-xs font-bold uppercase tracking-wider text-slate-400">
            <span>Question progress</span>
            <span>7 of 10 (70%)</span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
            <div className="h-full w-[70%] rounded-full bg-blue-600" />
          </div>
        </div>
        <div className={`p-6 ${appCard}`}>
          <QuestionChips />
          <p className="mb-5 text-[17px] font-bold leading-relaxed text-slate-800 dark:text-slate-100">{GCS.question}</p>
          <div className="grid grid-cols-2 gap-3">
            {GCS.options.map((o, i) => (
              <Option key={o} letter={'ABCD'[i]} text={o} state={i === GCS.answer ? 'correct' : 'dim'} size="md" />
            ))}
          </div>
        </div>
        <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-5 dark:border-slate-800">
          <span className="rounded-lg bg-green-50 px-3 py-1.5 text-xs font-bold text-green-600 dark:bg-green-950/20">Correct Answer</span>
          <span className="inline-flex h-11 items-center rounded-xl bg-slate-100 px-5 text-sm font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-200">
            Continue <ChevronRight className="ml-1 h-4 w-4" />
          </span>
        </div>
      </div>

      {/* Right half: explanation and progress */}
      <div className="space-y-4 pl-4 pr-8 pt-1">
        <ExplanationCard />
        <div className="grid grid-cols-2 gap-4">
          {STATS.slice(0, 2).map((s) => (
            <StatCard key={s.title} {...s} />
          ))}
        </div>
        <div className={`p-5 ${appCard}`}>
          <p className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-400">Accuracy by paper</p>
          <div className="space-y-2">
            {[78, 71, 62, 74, 69].map((v, i) => (
              <div key={i} className="flex items-center gap-3 text-[13px]">
                <span className="w-12 font-bold text-slate-700 dark:text-slate-200">{NLE_PAPERS[i].code}</span>
                <span className="h-2 flex-1 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                  <span className={`block h-full rounded-full ${i === 2 ? 'bg-amber-500' : 'bg-blue-600'}`} style={{ width: `${v}%` }} />
                </span>
                <span className="w-10 text-right tabular-nums text-slate-500 dark:text-slate-400">{v}%</span>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-2xl border border-l-4 border-slate-100 border-l-blue-600 bg-white p-5 shadow-sm dark:border-slate-800 dark:border-l-blue-600 dark:bg-slate-900">
          <p className="mb-2 flex items-center gap-2 font-display text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
            <Award className="h-5 w-5" /> NLE Study Tip of the Day
          </p>
          <p className="text-sm font-bold leading-snug text-slate-800 dark:text-slate-100">Read Every Rationale</p>
          <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
            After each question, read why the right choice fits and why the other three options fall short. Rationales lock in concepts faster than scores.
          </p>
        </div>
      </div>
    </div>
  </div>
);
