import React from 'react';
import {
  ArrowUpRight,
  BarChart3,
  BookOpen,
  CalendarCheck,
  Check,
  Gamepad2,
  Home,
  Layers,
  ListChecks,
  MessageCircle,
  Plus,
  Send,
  Timer,
  TriangleAlert,
} from 'lucide-react';
import { AppMark } from '../../common/AppMark';
import { Ody } from '../../common/Ody';
import { AppScreen } from '../nursing/NursingScreens';

/**
 * Stills of the AI features for the "Meet your AI study partner" section, drawn to match the
 * real app (Ask Ody panel, Chat with Ody, study plan). The question is far-260 from the bank and
 * Ody's answer is a real reply from our Claude Haiku test run; names and scores are sample data.
 * OdyChatDesktop is laid out at 1440 x 900 (MacBook); the phone screens at 393 x 852 (IPhone).
 */

const card = 'rounded-2xl border border-slate-100 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900';

const OdyHead: React.FC<{ size?: number }> = ({ size = 64 }) => <Ody expression="happy" size={size} decorative className="shrink-0" />;

const UserBubble: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = '' }) => (
  <p className={`ml-auto w-fit max-w-[80%] rounded-2xl rounded-br-md bg-blue-50 px-4 py-2.5 font-medium text-blue-800 dark:bg-blue-950/40 dark:text-blue-200 ${className}`}>
    {children}
  </p>
);

const OdyBubble: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = '' }) => (
  <div className={`max-w-[88%] whitespace-pre-line rounded-2xl rounded-bl-md bg-slate-50 px-4 py-3 leading-relaxed text-slate-700 dark:bg-slate-800/60 dark:text-slate-200 ${className}`}>
    {children}
  </div>
);

const ActionChip: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = '' }) => (
  <span className={`inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 ${className}`}>
    {children}
    <ArrowUpRight className="h-3.5 w-3.5 text-slate-400" />
  </span>
);

// ---------------------------------------------------------------------------
// iPhone: Ask Ody on a checked question
// ---------------------------------------------------------------------------

const EPS_OPTIONS = ['P2.97', 'P3.30', 'P3.63', 'P3.00'];

export const AskOdyPhone: React.FC = () => (
  <AppScreen tab="Subjects" scroll={70}>
    <div className={`p-5 ${card}`}>
      <div className="mb-3 flex flex-wrap gap-1.5 text-[11px] font-bold uppercase tracking-wider">
        <span className="rounded bg-blue-50 px-2 py-0.5 text-blue-600 dark:bg-blue-950/30 dark:text-blue-400">Problem Solving</span>
        <span className="rounded bg-slate-50 px-2 py-0.5 text-slate-500 dark:bg-slate-800 dark:text-slate-400">FAR · EPS</span>
      </div>
      <p className="mb-4 text-[15px] font-bold leading-relaxed text-slate-800 dark:text-slate-100">
        Cainta Corp. reported 2025 basic EPS of P3.30 on 1,000,000 shares. In 2026 it issued a 10% share dividend. What 2025 EPS should be presented?
      </p>
      <div className="grid gap-2.5">
        {EPS_OPTIONS.map((o, i) => {
          const correct = i === 3;
          const wrong = i === 2;
          return (
            <div
              key={o}
              className={`flex items-center gap-3 rounded-xl border p-3 text-sm font-medium ${
                correct
                  ? 'border-green-500 bg-green-50/20 text-green-800 dark:border-green-600 dark:text-green-300'
                  : wrong
                    ? 'border-red-500 bg-red-50/20 text-red-800 dark:border-red-600 dark:text-red-300'
                    : 'border-slate-100 bg-slate-50/50 text-slate-400 opacity-60 dark:border-slate-800 dark:bg-slate-900/50'
              }`}
            >
              <span
                className={`flex h-7 w-7 items-center justify-center rounded-lg text-xs font-bold ${
                  correct ? 'bg-green-600 text-white' : wrong ? 'bg-red-600 text-white' : 'border border-slate-200 bg-slate-50 text-slate-500 dark:border-slate-700 dark:bg-slate-800'
                }`}
              >
                {correct ? <Check className="h-4 w-4" /> : wrong ? '×' : 'ABCD'[i]}
              </span>
              {o}
            </div>
          );
        })}
      </div>
    </div>

    <div className="mt-4 rounded-2xl border border-blue-500/25 bg-white p-4 shadow-sm dark:border-blue-500/20 dark:bg-slate-900">
      <div className="flex items-center justify-between">
        <p className="flex items-center gap-2 font-display text-sm font-bold text-slate-900 dark:text-slate-50">
          <OdyHead /> Ask Ody
        </p>
        <span className="text-[11px] font-semibold text-slate-400">27 of 30 left today</span>
      </div>
      <UserBubble className="mt-3 text-[13px]">Why?</UserBubble>
      <OdyBubble className="mt-2 text-[13px]">
        {`Your answer, P3.63, comes from multiplying the EPS by 1.10. That's the wrong direction: a share dividend adds shares without adding resources.

1. Profit: P3.30 x 1,000,000 = P3,300,000
2. Restated shares: 1,000,000 x 1.10 = 1,100,000
3. EPS: P3,300,000 / 1,100,000 = P3.00`}
      </OdyBubble>
      <div className="mt-3 flex flex-wrap gap-2 text-[12px]">
        {['Explain it simpler', 'Show the steps', 'Memory tip'].map((c) => (
          <span key={c} className="rounded-full border border-slate-200 px-3 py-1.5 font-semibold text-slate-700 dark:border-slate-700 dark:text-slate-200">
            {c}
          </span>
        ))}
      </div>
    </div>
  </AppScreen>
);

// ---------------------------------------------------------------------------
// iPhone: the study plan
// ---------------------------------------------------------------------------

const TODAY = [
  { label: 'Practice: Shareholders’ Equity & EPS', meta: '20 questions', done: true },
  { label: 'Review my mistakes', meta: '12 in FAR', done: true },
  { label: 'FAR flashcards', meta: '15 cards', done: false },
];
const TOMORROW = [
  { label: 'Practice: Corporate Income Taxation', meta: '20 questions' },
  { label: 'Daily challenge', meta: '10 questions' },
];

const Task: React.FC<{ label: string; meta: string; done?: boolean }> = ({ label, meta, done }) => (
  <div className="flex items-center gap-3 border-b border-slate-100 py-3 last:border-0 dark:border-slate-800">
    <span
      className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border ${
        done ? 'border-blue-500 bg-blue-500 text-slate-900' : 'border-slate-300 dark:border-slate-600'
      }`}
    >
      {done && <Check className="h-3.5 w-3.5" strokeWidth={3} />}
    </span>
    <span className="min-w-0 flex-1">
      <span className={`block text-[13.5px] font-medium leading-snug ${done ? 'text-slate-400 line-through' : 'text-slate-800 dark:text-slate-100'}`}>{label}</span>
      <span className="text-[11.5px] text-slate-400">{meta}</span>
    </span>
    {!done && <span className="text-[12px] font-semibold text-blue-600 dark:text-blue-400">Start →</span>}
  </div>
);

export const StudyPlanPhone: React.FC = () => (
  <AppScreen tab="Home">
    <p className="font-display text-[26px] font-bold tracking-tight text-slate-900 dark:text-slate-50">Your study plan</p>
    <div className="mt-2 flex items-center gap-2">
      <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">Exam: May 2027</span>
      <span className="rounded-full bg-blue-50 px-2.5 py-1 text-[11px] font-semibold text-blue-700 dark:bg-blue-950/40 dark:text-blue-300">Made by Ody</span>
    </div>
    <p className="mt-3 text-[13.5px] leading-relaxed text-slate-600 dark:text-slate-300">
      Focus on Shareholders’ Equity &amp; EPS and Corporate Income Taxation this week.
    </p>
    <div className={`mt-4 p-4 ${card}`}>
      <div className="flex justify-between text-[12.5px] font-semibold text-slate-600 dark:text-slate-300">
        <span>Overall progress</span>
        <span>5 of 16 done</span>
      </div>
      <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
        <div className="h-full w-[31%] rounded-full bg-blue-500" />
      </div>
    </div>
    <div className="mt-4 rounded-2xl border border-blue-500/40 bg-white px-4 pt-3 shadow-sm dark:bg-slate-900">
      <div className="flex items-center justify-between">
        <p className="font-display text-[15px] font-bold text-slate-900 dark:text-slate-50">Wednesday, Dec 16</p>
        <span className="rounded-full bg-blue-500 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-slate-900">Today</span>
      </div>
      {TODAY.map((t) => (
        <Task key={t.label} {...t} />
      ))}
    </div>
    <div className={`mt-4 px-4 pt-3 ${card}`}>
      <p className="font-display text-[15px] font-bold text-slate-900 dark:text-slate-50">Thursday, Dec 17</p>
      {TOMORROW.map((t) => (
        <Task key={t.label} {...t} />
      ))}
    </div>
  </AppScreen>
);

// ---------------------------------------------------------------------------
// MacBook: Chat with Ody (desktop)
// ---------------------------------------------------------------------------

const NAV = [
  { icon: Home, label: 'Home' },
  { icon: MessageCircle, label: 'Chat with Ody', active: true },
  { icon: BookOpen, label: 'Subjects' },
  { icon: ListChecks, label: 'Practice' },
  { icon: Layers, label: 'Flashcards' },
  { icon: Gamepad2, label: 'Play' },
  { icon: Timer, label: 'Mock exam' },
  { icon: TriangleAlert, label: 'Mistakes' },
  { icon: BarChart3, label: 'Analytics' },
];

export const OdyChatDesktop: React.FC = () => (
  <div className="flex h-full w-full bg-slate-50 font-sans text-slate-800 dark:bg-slate-950 dark:text-slate-100">
    <aside className="flex w-[256px] shrink-0 flex-col border-r border-slate-100 bg-white dark:border-slate-800 dark:bg-slate-900">
      <div className="flex items-center gap-3 border-b border-slate-50 px-6 py-6 dark:border-slate-800/50">
        <AppMark size={38} />
        <div>
          <p className="font-display text-[17px] font-bold leading-tight text-slate-900 dark:text-white">
            Lakbai <span className="text-[#b8470a] dark:text-[#ff8a3d]">AI</span>
          </p>
          <p className="text-[12px] font-medium text-slate-500 dark:text-slate-400">CEEPA · CPALE</p>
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
    </aside>

    <main className="flex min-w-0 flex-1 flex-col">
      <div className="flex h-[72px] shrink-0 items-center justify-between border-b border-slate-100 bg-white/80 px-10 dark:border-slate-800 dark:bg-slate-900/80">
        <p className="font-display text-[16px] font-semibold text-slate-700 dark:text-slate-200">Chat with Ody</p>
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-500 font-display text-[13px] font-bold text-slate-900">BS</span>
      </div>

      <div className="flex min-h-0 flex-1 gap-8 p-8">
        {/* Conversation */}
        <div className={`flex min-w-0 flex-1 flex-col p-7 ${card}`}>
          <div className="flex items-center justify-between border-b border-slate-100 pb-4 dark:border-slate-800">
            <p className="flex items-center gap-3 font-display text-[18px] font-bold text-slate-900 dark:text-slate-50">
              <OdyHead size={72} /> Chat with Ody
            </p>
            <span className="flex items-center gap-3">
              <span className="text-[13px] font-semibold text-slate-400">24 of 30 left today</span>
              <span className="flex items-center gap-1.5 rounded-xl border border-slate-200 px-3.5 py-2 text-[13px] font-semibold text-slate-600 dark:border-slate-700 dark:text-slate-300">
                <Plus className="h-4 w-4" /> New chat
              </span>
            </span>
          </div>

          <div className="flex-1 space-y-4 overflow-hidden py-6 text-[15px]">
            <UserBubble>I scored 6/10 on my FAR quiz. What should I practice to improve?</UserBubble>
            <OdyBubble>
              Nice work finishing it! Your clearest gap is Shareholders’ Equity &amp; EPS: 45% over your last 20 answers, with 9 in your mistakes list.
              Review those mistakes first, then do a short practice set on the topic.
            </OdyBubble>
            <div className="flex flex-wrap gap-2 text-[13px]">
              <ActionChip>Practice: Shareholders’ Equity &amp; EPS</ActionChip>
              <ActionChip>Review my mistakes</ActionChip>
            </div>
            <UserBubble>Plan my week please, my exam is in May.</UserBubble>
            <OdyBubble>
              Done! Your 7-day plan puts EPS and Corporate Income Taxation first, with a mistakes review every few days and a FAR mock on Sunday.
            </OdyBubble>
            <div className="flex flex-wrap gap-2 text-[13px]">
              <ActionChip>Open my study plan</ActionChip>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="flex h-[52px] flex-1 items-center rounded-xl border border-slate-200 px-4 text-[14px] text-slate-400 dark:border-slate-700">
              Ask Ody what to practice next…
            </span>
            <span className="flex h-[52px] w-[52px] items-center justify-center rounded-xl bg-blue-500 text-slate-900">
              <Send className="h-5 w-5" />
            </span>
          </div>
        </div>

        {/* Today's plan */}
        <div className="w-[330px] shrink-0 space-y-5">
          <div className={`p-5 ${card}`}>
            <p className="flex items-center gap-2 font-display text-[16px] font-bold text-slate-900 dark:text-slate-50">
              <CalendarCheck className="h-5 w-5 text-blue-600 dark:text-blue-400" /> Today’s plan
              <span className="ml-auto rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-slate-500 dark:bg-slate-800 dark:text-slate-400">2 of 3</span>
            </p>
            <div className="mt-2">
              {TODAY.map((t) => (
                <Task key={t.label} {...t} />
              ))}
            </div>
          </div>
          <div className={`p-5 ${card}`}>
            <p className="text-[12px] font-bold uppercase tracking-wider text-slate-400">Weakest topics</p>
            {[
              ['Shareholders’ Equity & EPS', 45],
              ['Corporate Income Taxation', 52],
              ['Leases (PFRS 16)', 58],
            ].map(([t, v]) => (
              <div key={t as string} className="mt-3">
                <div className="flex justify-between text-[13px]">
                  <span className="truncate font-medium text-slate-700 dark:text-slate-200">{t}</span>
                  <span className="text-slate-400">{v}%</span>
                </div>
                <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                  <div className="h-full rounded-full bg-amber-500" style={{ width: `${v}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  </div>
);
