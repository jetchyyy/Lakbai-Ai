import React from 'react';
import { Check, ChevronLeft, Crown, Dices, Flame, Layers, PenLine, Puzzle, Timer, TrendingDown, Zap } from 'lucide-react';
import { SITE_GAMES } from '../../data/siteStats';
import { CoinIcon } from '../play/CoinIcon';
import { StatusBar } from './PhoneHome';

/**
 * Stills of Lakbai AI screens for the landing showcase. Each is laid out at 393 x 852
 * points (IPhone scales it) and uses sample data only.
 */
export const Screen: React.FC<{ title: string; tag?: string; children: React.ReactNode }> = ({ title, tag, children }) => (
  <div className="h-full w-full bg-slate-50 font-sans text-slate-800 dark:bg-slate-950 dark:text-slate-100">
    <StatusBar />
    <div className="flex items-center gap-2 px-5 pb-4 pt-1">
      <ChevronLeft className="h-6 w-6 text-slate-400" />
      <p className="flex-1 font-display text-[20px] font-bold text-slate-900 dark:text-slate-50">{title}</p>
      {tag && <span className="rounded-full bg-blue-50 px-3 py-1 text-[13px] font-bold text-blue-600 dark:bg-blue-500/15 dark:text-blue-400">{tag}</span>}
    </div>
    <div className="px-5">{children}</div>
  </div>
);

export const card = 'rounded-2xl border border-slate-100 bg-white dark:border-slate-800 dark:bg-slate-900';

export const QuizScreen: React.FC = () => (
  <Screen title="Quick Run" tag="FAR">
    <div className="flex items-center gap-2">
      {Array.from({ length: 10 }, (_, i) => (
        <span key={i} className={i < 4 ? 'h-2 flex-1 rounded-full bg-blue-500' : 'h-2 flex-1 rounded-full bg-slate-200 dark:bg-slate-800'} />
      ))}
    </div>
    <p className="mt-5 text-[13px] font-bold uppercase tracking-[0.12em] text-blue-600 dark:text-blue-400">PFRS 16 · Leases</p>
    <p className="mt-2 font-display text-[21px] font-bold leading-snug text-slate-900 dark:text-slate-50">
      At commencement, a lessee measures the lease liability at:
    </p>
    <div className="mt-5 space-y-3">
      {[
        ['A', 'Fair value of the underlying asset'],
        ['B', 'Present value of lease payments not yet paid', true],
        ['C', 'Total undiscounted lease payments'],
        ['D', 'Cost of the right-of-use asset'],
      ].map(([k, t, ok]) => (
        <div
          key={k as string}
          className={
            ok
              ? 'flex items-center gap-3 rounded-2xl border-2 border-emerald-500 bg-emerald-50 p-4 dark:bg-emerald-500/10'
              : `flex items-center gap-3 p-4 ${card}`
          }
        >
          <span className={ok ? 'flex h-8 w-8 items-center justify-center rounded-full bg-emerald-500 text-white' : 'flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-[14px] font-bold text-slate-500 dark:bg-slate-800'}>
            {ok ? <Check className="h-5 w-5" /> : k}
          </span>
          <span className="text-[15px] font-medium leading-snug">{t}</span>
        </div>
      ))}
    </div>
    <div className={`mt-4 p-4 ${card}`}>
      <p className="text-[14px] font-bold text-emerald-600 dark:text-emerald-400">Correct · explained</p>
      <p className="mt-1 text-[14px] leading-relaxed text-slate-600 dark:text-slate-300">
        PFRS 16.26: measure it at the present value of the lease payments not paid at that date, discounted at the rate implicit in the lease.
      </p>
    </div>
  </Screen>
);

const GAME_ICONS = [Zap, Layers, Puzzle, Timer, PenLine, Dices];

export const GamesScreen: React.FC = () => (
  <Screen title="Play">
    <div className="rounded-2xl bg-navy p-4 text-warm-white">
      <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-blue-400">Today's pick</p>
      <p className="mt-1 font-display text-[22px] font-bold">Crossword · Tax rates</p>
      <p className="text-[13px] text-mist">12 clues · earn 2x coins</p>
    </div>
    <div className="mt-4 grid grid-cols-2 gap-3">
      {SITE_GAMES.map((g, i) => {
        const Icon = GAME_ICONS[i % GAME_ICONS.length];
        return (
          <div key={g.name} className={`p-4 ${card}`}>
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 dark:bg-blue-500/15 dark:text-blue-400">
              <Icon className="h-6 w-6" />
            </span>
            <p className="mt-3 font-display text-[16px] font-bold text-slate-900 dark:text-slate-50">{g.name}</p>
            <p className="mt-0.5 text-[12.5px] leading-snug text-slate-500 dark:text-slate-400">{g.blurb}</p>
          </div>
        );
      })}
    </div>
  </Screen>
);

export const FlashcardScreen: React.FC = () => (
  <Screen title="Flashcards" tag="RFBT">
    <div className="flex items-center justify-between text-[14px] font-semibold text-slate-500 dark:text-slate-400">
      <span>Obligations</span>
      <span>12 / 40</span>
    </div>
    <div className="relative mt-6 h-[440px]">
      <div className="absolute inset-x-6 top-4 h-full rounded-3xl bg-slate-200 dark:bg-slate-800" />
      <div className="absolute inset-x-3 top-2 h-full rounded-3xl bg-slate-100 dark:bg-slate-850" />
      <div className="absolute inset-0 flex flex-col items-center justify-center rounded-3xl border border-slate-100 bg-white p-8 text-center shadow-xl dark:border-slate-800 dark:bg-slate-900">
        <p className="text-[13px] font-bold uppercase tracking-[0.14em] text-blue-600 dark:text-blue-400">Civil Code · Art. 1207</p>
        <p className="mt-4 font-display text-[30px] font-bold leading-tight text-slate-900 dark:text-slate-50">Solidary obligation</p>
        <p className="mt-6 text-[16px] leading-relaxed text-slate-500 dark:text-slate-400">
          Each debtor can be made to pay the whole obligation.
        </p>
      </div>
    </div>
    <div className="mt-8 grid grid-cols-2 gap-3">
      <span className="rounded-2xl bg-slate-100 py-4 text-center text-[16px] font-bold text-slate-600 dark:bg-slate-800 dark:text-slate-300">Not yet</span>
      <span className="rounded-2xl bg-blue-500 py-4 text-center text-[16px] font-bold text-slate-900">Got it</span>
    </div>
  </Screen>
);

export const StreakScreen: React.FC = () => (
  <Screen title="Rewards">
    <div className={`flex flex-col items-center p-6 ${card}`}>
      <Flame className="h-20 w-20 fill-blue-500 text-blue-500" />
      <p className="mt-2 font-display text-[44px] font-bold leading-none text-slate-900 dark:text-slate-50">12</p>
      <p className="font-display text-[18px] font-bold text-blue-600 dark:text-blue-400">day streak!</p>
      <div className="mt-5 flex gap-2">
        {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => (
          <span key={i} className="flex flex-col items-center gap-1 text-[12px] font-semibold text-slate-400">
            <span className={i < 5 ? 'flex h-8 w-8 items-center justify-center rounded-full bg-blue-500 text-white' : 'h-8 w-8 rounded-full border-2 border-dashed border-slate-200 dark:border-slate-700'}>
              {i < 5 && <Check className="h-4 w-4" />}
            </span>
            {d}
          </span>
        ))}
      </div>
    </div>
    <div className="mt-4 grid grid-cols-2 gap-3">
      <div className={`p-4 ${card}`}>
        <p className="text-[13px] font-semibold text-slate-500 dark:text-slate-400">Coins</p>
        <p className="mt-2 flex items-center gap-2 font-display text-[26px] font-bold text-slate-900 dark:text-slate-50">
          <CoinIcon className="h-7 w-7" /> 86
        </p>
      </div>
      <div className={`flex items-center gap-3 p-4 ${card}`}>
        <span
          className="h-14 w-14 shrink-0 rounded-full border-4 border-white shadow dark:border-slate-900"
          style={{ background: 'conic-gradient(#FF6F07 0 60deg,#FCD34D 0 120deg,#152839 0 180deg,#FF8A2A 0 240deg,#DCE1E8 0 300deg,#22374B 0)' }}
        />
        <p className="text-[13px] font-bold leading-snug">Daily spin ready</p>
      </div>
    </div>
    <div className={`mt-4 p-4 ${card}`}>
      <p className="text-[14px] font-bold text-slate-900 dark:text-slate-50">30-day check-in</p>
      <p className="text-[13px] text-slate-500 dark:text-slate-400">Check in 30 days to unlock Pro</p>
      <div className="mt-3 h-3 rounded-full bg-slate-100 dark:bg-slate-800">
        <div className="h-full w-[40%] rounded-full bg-blue-500" />
      </div>
      <p className="mt-1.5 text-right text-[12px] font-semibold text-slate-500">12 / 30</p>
    </div>
  </Screen>
);

const SUBJECT_ACC = [
  ['FAR', 78],
  ['AFAR', 61],
  ['AUD', 70],
  ['TAX', 64],
  ['RFBT', 82],
  ['MAS', 58],
] as const;

export const AnalyticsScreen: React.FC = () => (
  <Screen title="Analytics">
    <div className="grid grid-cols-2 gap-3">
      <div className={`p-4 ${card}`}>
        <p className="text-[13px] font-semibold text-slate-500 dark:text-slate-400">Accuracy</p>
        <p className="mt-1 font-display text-[30px] font-bold text-slate-900 dark:text-slate-50">72%</p>
      </div>
      <div className={`p-4 ${card}`}>
        <p className="text-[13px] font-semibold text-slate-500 dark:text-slate-400">Answered</p>
        <p className="mt-1 font-display text-[30px] font-bold text-slate-900 dark:text-slate-50">1,486</p>
      </div>
    </div>
    <div className={`mt-4 p-4 ${card}`}>
      <p className="font-display text-[16px] font-bold text-slate-900 dark:text-slate-50">By subject</p>
      <div className="mt-3 space-y-3">
        {SUBJECT_ACC.map(([s, v]) => (
          <div key={s} className="flex items-center gap-3">
            <span className="w-12 text-[13px] font-bold">{s}</span>
            <span className="h-3 flex-1 rounded-full bg-slate-100 dark:bg-slate-800">
              <span className={v < 65 ? 'block h-full rounded-full bg-blue-500' : 'block h-full rounded-full bg-navy dark:bg-slate-300'} style={{ width: `${v}%` }} />
            </span>
            <span className="w-10 text-right text-[13px] font-semibold text-slate-500">{v}%</span>
          </div>
        ))}
      </div>
    </div>
    <div className="mt-4 flex items-center gap-3 rounded-2xl bg-blue-50 p-4 dark:bg-blue-500/10">
      <TrendingDown className="h-6 w-6 shrink-0 text-blue-600 dark:text-blue-400" />
      <p className="text-[14px] leading-snug">
        <b>Weakest topic:</b> Business Combinations (AFAR). Practice 10 now?
      </p>
    </div>
  </Screen>
);

const BOARD = [
  ['Bea R.', 2480],
  ['Miguel T.', 2315],
  ['Jasmine C.', 2190],
  ['Paolo D.', 1980],
  ['Ana M.', 1875, true],
  ['Kyle S.', 1720],
] as const;

export const LeaderboardScreen: React.FC = () => (
  <Screen title="Leaderboard" tag="Weekly">
    <div className="flex items-end justify-center gap-3 pt-2">
      {[1, 0, 2].map((i) => (
        <div key={i} className="flex w-[100px] flex-col items-center">
          {i === 0 && <Crown className="mb-1 h-6 w-6 fill-amber-400 text-amber-400" />}
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-navy text-[16px] font-bold text-warm-white ring-4 ring-white dark:ring-slate-900">
            {BOARD[i][0].slice(0, 1)}
            {BOARD[i][0].split(' ')[1][0]}
          </span>
          <p className="mt-1 text-[13px] font-bold">{BOARD[i][0]}</p>
          <div
            className={i === 0 ? 'mt-2 flex h-[110px] w-full items-start justify-center rounded-t-2xl bg-blue-500 pt-3 font-display text-[24px] font-bold text-slate-900' : 'mt-2 flex h-[80px] w-full items-start justify-center rounded-t-2xl bg-slate-200 pt-3 font-display text-[22px] font-bold dark:bg-slate-800'}
            style={i === 2 ? { height: 64 } : undefined}
          >
            {i + 1}
          </div>
        </div>
      ))}
    </div>
    <div className={`overflow-hidden ${card}`}>
      {BOARD.slice(3).map(([n, xp, me], k) => (
        <div key={n} className={me ? 'flex items-center gap-3 bg-blue-50 px-4 py-3.5 dark:bg-blue-500/10' : 'flex items-center gap-3 px-4 py-3.5'}>
          <span className="w-6 text-[15px] font-bold text-slate-400">{k + 4}</span>
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-[13px] font-bold dark:bg-slate-800">
            {n[0]}
            {n.split(' ')[1][0]}
          </span>
          <span className="flex-1 text-[15px] font-semibold">{me ? 'You' : n}</span>
          <span className="text-[14px] font-bold text-slate-500">{xp.toLocaleString()} XP</span>
        </div>
      ))}
    </div>
  </Screen>
);
