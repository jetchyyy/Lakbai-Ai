import React from 'react';
import { Activity, BookOpen, Check, Flame, FlaskConical, Gamepad2, Home, Layers, ListChecks, Menu, Stethoscope, Timer, TriangleAlert, Award } from 'lucide-react';
import { AppMark } from '../../common/AppMark';
import { Ody } from '../../common/Ody';
import { CoinIcon } from '../../play/CoinIcon';
import { StatusBar } from '../PhoneHome';
import { Screen, card } from '../PhoneScreens';
import { NLE_PAPERS } from '../../../data/licenses';

/**
 * Stills of the Nursing (NLE) screens for the /nursing page. Laid out at 393 x 852 points
 * (IPhone scales them). Questions and cards are real items from the fact-checked NLE bank.
 */

const TABS = [
  { icon: Home, label: 'Home', active: true },
  { icon: Gamepad2, label: 'Play' },
  { icon: BookOpen, label: 'Papers' },
  { icon: Award, label: 'Cards' },
  { icon: Menu, label: 'More' },
];

const ACTIONS = [
  { icon: ListChecks, label: 'Quiz' },
  { icon: Layers, label: 'Flashcards' },
  { icon: Activity, label: 'Dosage' },
  { icon: Timer, label: 'Mock board' },
  { icon: TriangleAlert, label: 'Mistakes' },
];

export const NurseHome: React.FC = () => (
  <div className="relative h-full w-full bg-slate-50 font-sans text-slate-800 dark:bg-slate-950 dark:text-slate-100">
    <StatusBar />
    <div className="flex items-center justify-between px-5 pb-3 pt-1">
      <span className="flex items-center gap-2.5">
        <AppMark size={34} />
        <span>
          <span className="block font-display text-[17px] font-bold leading-tight text-slate-900 dark:text-slate-50">
            Lakbai <span className="text-[#b8470a] dark:text-[#ff8a3d]">AI</span>
          </span>
          <span className="block text-[11px] font-medium text-slate-500 dark:text-slate-400">Nursing · NLE</span>
        </span>
      </span>
      <span className="flex items-center gap-2">
        <span className="flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-1 text-[13px] font-bold text-amber-600 dark:bg-amber-500/15 dark:text-amber-400">
          <Flame className="h-3.5 w-3.5" /> 9
        </span>
        <span className="flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-1 text-[13px] font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-200">
          <CoinIcon className="h-4 w-4" /> 54
        </span>
      </span>
    </div>

    <div className="px-5 pt-2">
      <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-500 dark:text-slate-400">Monday, February 2</p>
      <p className="mt-1 font-display text-[25px] font-semibold tracking-tight text-slate-900 dark:text-slate-50">
        Good morning, <span className="font-bold">Bea</span>!
      </p>
    </div>

    <div className="relative mt-4 flex items-end gap-2 bg-blue-50 px-4 pt-3 dark:bg-blue-500/10">
      <Ody expression="happy" size={96} decorative className="-mb-1 shrink-0" />
      <div className="mb-4 flex-1 rounded-2xl bg-white px-3.5 py-3 shadow-sm dark:bg-slate-900">
        <p className="text-[12px] font-bold text-blue-600 dark:text-blue-400">Ody</p>
        <p className="mt-0.5 text-[12.5px] leading-snug text-slate-600 dark:text-slate-300">
          NP III is your weakest paper. Ten fluid and electrolyte items today?
        </p>
      </div>
    </div>

    <div className="mx-5 mt-4 rounded-2xl bg-navy p-4 text-warm-white">
      <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-blue-400">Daily challenge · NLE</p>
      <div className="mt-1.5 flex items-center justify-between">
        <div>
          <p className="font-display text-[18px] font-bold">10 situations</p>
          <p className="text-[12px] text-mist">NP I to NP V · about 6 min</p>
        </div>
        <span className="rounded-xl bg-blue-500 px-4 py-2 text-[13px] font-bold text-slate-900">Start</span>
      </div>
    </div>

    <div className="mt-5 px-5">
      <p className="font-display text-[15px] font-bold text-slate-900 dark:text-slate-50">Quick actions</p>
      <div className="mt-3 flex justify-between">
        {ACTIONS.map(({ icon: Icon, label }) => (
          <span key={label} className="flex w-[62px] flex-col items-center gap-1.5">
            <span className="flex h-[52px] w-[52px] items-center justify-center rounded-2xl border border-slate-100 bg-white text-blue-600 shadow-sm dark:border-slate-800 dark:bg-slate-900 dark:text-blue-400">
              <Icon className="h-[22px] w-[22px]" />
            </span>
            <span className="text-[10.5px] font-medium text-slate-600 dark:text-slate-300">{label}</span>
          </span>
        ))}
      </div>
    </div>

    <div className={`mx-5 mt-5 p-3.5 ${card}`}>
      <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">Accuracy by paper</p>
      <div className="mt-2 space-y-1.5">
        {[78, 71, 62, 74, 69].map((v, i) => (
          <div key={i} className="flex items-center gap-2 text-[11px]">
            <span className="w-10 font-bold text-slate-700 dark:text-slate-200">{NLE_PAPERS[i].code}</span>
            <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
              <span className={i === 2 ? 'block h-full rounded-full bg-amber-500' : 'block h-full rounded-full bg-blue-500'} style={{ width: `${v}%` }} />
            </span>
            <span className="w-8 text-right text-slate-500 dark:text-slate-400">{v}%</span>
          </div>
        ))}
      </div>
    </div>

    <div className="absolute inset-x-0 bottom-0 flex justify-around border-t border-slate-100 bg-white/95 px-2 pb-7 pt-2 dark:border-slate-800 dark:bg-slate-900/95">
      {TABS.map(({ icon: Icon, label, active }) => (
        <span key={label} className={active ? 'flex flex-col items-center gap-0.5 text-blue-600 dark:text-blue-400' : 'flex flex-col items-center gap-0.5 text-slate-500 dark:text-slate-400'}>
          <span className={active ? 'rounded-full bg-blue-50 px-4 py-1 dark:bg-blue-500/15' : 'px-4 py-1'}>
            <Icon className="h-5 w-5" />
          </span>
          <span className="text-[10.5px] font-semibold">{label}</span>
        </span>
      ))}
    </div>
  </div>
);

/** np4-097 from the NP IV bank. */
export const NurseQuiz: React.FC = () => (
  <Screen title="Quick Run" tag="NP IV">
    <div className="flex items-center gap-2">
      {Array.from({ length: 10 }, (_, i) => (
        <span key={i} className={i < 6 ? 'h-2 flex-1 rounded-full bg-blue-500' : 'h-2 flex-1 rounded-full bg-slate-200 dark:bg-slate-800'} />
      ))}
    </div>
    <p className="mt-5 text-[13px] font-bold uppercase tracking-[0.12em] text-blue-600 dark:text-blue-400">Situation · Neurologic</p>
    <p className="mt-2 font-display text-[19px] font-bold leading-snug text-slate-900 dark:text-slate-50">
      A client with a head injury opens the eyes only to pain, makes incomprehensible sounds and withdraws from pain. What is the GCS?
    </p>
    <div className="mt-4 space-y-2.5">
      {[
        ['A', '12'],
        ['B', '8', true],
        ['C', '10'],
        ['D', '6'],
      ].map(([k, t, ok]) => (
        <div
          key={k as string}
          className={ok ? 'flex items-center gap-3 rounded-2xl border-2 border-emerald-500 bg-emerald-50 p-3.5 dark:bg-emerald-500/10' : `flex items-center gap-3 p-3.5 ${card}`}
        >
          <span className={ok ? 'flex h-8 w-8 items-center justify-center rounded-full bg-emerald-500 text-white' : 'flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-[14px] font-bold text-slate-500 dark:bg-slate-800'}>
            {ok ? <Check className="h-5 w-5" /> : k}
          </span>
          <span className="text-[16px] font-semibold">{t}</span>
        </div>
      ))}
    </div>
    <div className={`mt-4 p-4 ${card}`}>
      <p className="text-[14px] font-bold text-emerald-600 dark:text-emerald-400">Correct · explained</p>
      <p className="mt-1 text-[14px] leading-relaxed text-slate-600 dark:text-slate-300">
        Eyes to pain 2 + incomprehensible sounds 2 + withdraws from pain 4 = 8. A GCS of 8 or less means severe injury: protect the airway.
      </p>
    </div>
  </Screen>
);

export const DosageScreen: React.FC = () => (
  <Screen title="Dosage Drill" tag="Medium">
    <div className={`p-5 ${card}`}>
      <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-blue-600 dark:text-blue-400">IV drip rate</p>
      <p className="mt-2 text-[17px] font-semibold leading-snug text-slate-900 dark:text-slate-50">
        Infuse 1,000 mL of PNSS over 8 hours. The IV set delivers 20 gtt/mL. How many drops per minute?
      </p>
      <div className="mt-4 flex items-center gap-2">
        <span className="flex h-14 flex-1 items-center rounded-2xl border-2 border-emerald-500 bg-emerald-50 px-4 font-display text-[24px] font-bold text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300">42</span>
        <span className="text-[15px] font-bold text-slate-500 dark:text-slate-400">gtt/min</span>
      </div>
    </div>
    <div className="mt-4 rounded-2xl bg-navy p-5 text-warm-white">
      <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-blue-400">Worked solution</p>
      <ol className="mt-2 space-y-1.5 text-[14px] leading-snug text-mist">
        <li>Rate = volume × drop factor ÷ minutes</li>
        <li>= 1,000 mL × 20 gtt/mL ÷ 480 min</li>
        <li>= 41.7 → <b className="text-warm-white">42 gtt/min</b></li>
      </ol>
    </div>
    <div className="mt-4 flex items-center justify-between text-[14px] font-semibold text-slate-500 dark:text-slate-400">
      <span>Problem 4 of 10</span>
      <span className="flex items-center gap-1 text-amber-600 dark:text-amber-400"><Flame className="h-4 w-4" /> 4 in a row</span>
    </div>
  </Screen>
);

export const LabScreen: React.FC = () => (
  <Screen title="Lab Values" tag="Electrolytes">
    <div className="rounded-2xl bg-navy p-5 text-center text-warm-white">
      <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-blue-400">Serum potassium</p>
      <p className="mt-2 font-display text-[52px] font-bold leading-none">6.1</p>
      <p className="mt-1 text-[14px] text-mist">mEq/L</p>
    </div>
    <p className="mt-5 text-center text-[15px] font-semibold text-slate-600 dark:text-slate-300">Low, normal or high?</p>
    <div className="mt-3 grid grid-cols-3 gap-2.5">
      {['Low', 'Normal', 'High'].map((l) => (
        <span
          key={l}
          className={
            l === 'High'
              ? 'rounded-2xl border-2 border-emerald-500 bg-emerald-50 py-4 text-center text-[16px] font-bold text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300'
              : `py-4 text-center text-[16px] font-bold text-slate-600 dark:text-slate-300 ${card}`
          }
        >
          {l}
        </span>
      ))}
    </div>
    <div className={`mt-4 p-4 ${card}`}>
      <p className="flex items-center gap-1.5 text-[14px] font-bold text-emerald-600 dark:text-emerald-400">
        <FlaskConical className="h-4 w-4" /> Normal: 3.5–5.0 mEq/L
      </p>
      <p className="mt-1 text-[14px] leading-relaxed text-slate-600 dark:text-slate-300">
        Hyperkalemia: watch for peaked T waves and check the ECG.
      </p>
    </div>
  </Screen>
);

export const PriorityScreen: React.FC = () => (
  <Screen title="Priority Call" tag="ABC">
    <p className="font-display text-[19px] font-bold leading-snug text-slate-900 dark:text-slate-50">
      Four post-op clients. Who should the nurse see first?
    </p>
    <div className="mt-4 space-y-2.5">
      {[
        ['4 hours after thyroidectomy, new stridor and hoarse voice', true],
        ['Day 1 after appendectomy, incision pain 6/10'],
        ['Day 2 after cholecystectomy, no flatus yet'],
        ['6 hours after hernia repair, mild nausea'],
      ].map(([t, ok]) => (
        <div
          key={t as string}
          className={ok ? 'flex items-start gap-3 rounded-2xl border-2 border-emerald-500 bg-emerald-50 p-3.5 dark:bg-emerald-500/10' : `flex items-start gap-3 p-3.5 ${card}`}
        >
          <Stethoscope className={ok ? 'mt-0.5 h-5 w-5 shrink-0 text-emerald-600' : 'mt-0.5 h-5 w-5 shrink-0 text-slate-400'} />
          <span className="text-[14.5px] font-medium leading-snug">{t}</span>
        </div>
      ))}
    </div>
    <div className={`mt-4 p-4 ${card}`}>
      <p className="text-[14px] font-bold text-emerald-600 dark:text-emerald-400">Airway first</p>
      <p className="mt-1 text-[14px] leading-relaxed text-slate-600 dark:text-slate-300">
        Stridor after thyroid surgery can mean airway swelling or a hematoma. It threatens the airway now.
      </p>
    </div>
  </Screen>
);

/** fc from the NP II bank (Naegele's rule). */
export const NurseFlashcard: React.FC = () => (
  <Screen title="Flashcards" tag="NP II">
    <div className="flex items-center justify-between text-[14px] font-semibold text-slate-500 dark:text-slate-400">
      <span>Normal pregnancy</span>
      <span>8 / 13</span>
    </div>
    <div className="relative mt-6 h-[440px]">
      <div className="absolute inset-x-6 top-4 h-full rounded-3xl bg-slate-200 dark:bg-slate-800" />
      <div className="absolute inset-x-3 top-2 h-full rounded-3xl bg-slate-100 dark:bg-slate-900" />
      <div className="absolute inset-0 flex flex-col items-center justify-center rounded-3xl border border-slate-100 bg-white p-8 text-center shadow-xl dark:border-slate-800 dark:bg-slate-900">
        <p className="text-[13px] font-bold uppercase tracking-[0.14em] text-blue-600 dark:text-blue-400">Naegele&rsquo;s rule</p>
        <p className="mt-4 font-display text-[26px] font-bold leading-tight text-slate-900 dark:text-slate-50">LMP October 10, 2025. What&rsquo;s the EDD?</p>
        <p className="mt-6 text-[17px] font-semibold leading-relaxed text-slate-600 dark:text-slate-300">July 17, 2026</p>
        <p className="mt-1 text-[14px] text-slate-500 dark:text-slate-400">Minus 3 months, plus 7 days, plus 1 year</p>
      </div>
    </div>
    <div className="mt-8 grid grid-cols-2 gap-3">
      <span className="rounded-2xl bg-slate-100 py-4 text-center text-[16px] font-bold text-slate-600 dark:bg-slate-800 dark:text-slate-300">Not yet</span>
      <span className="rounded-2xl bg-blue-500 py-4 text-center text-[16px] font-bold text-slate-900">Got it</span>
    </div>
  </Screen>
);

export const MockBoardScreen: React.FC = () => (
  <Screen title="Mock board exam" tag="NLE">
    <div className="rounded-2xl bg-navy p-4 text-warm-white">
      <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-blue-400">Board format</p>
      <p className="mt-1 font-display text-[20px] font-bold">100 items · 2 hours per paper</p>
      <p className="text-[13px] text-mist">Pass: 75% average, no paper below 60%</p>
    </div>
    <p className="mt-5 text-[14px] font-semibold text-slate-600 dark:text-slate-300">Pick a paper</p>
    <div className="mt-2.5 space-y-2.5">
      {NLE_PAPERS.map((p, i) => (
        <div key={p.code} className={i === 2 ? 'flex items-center gap-3 rounded-2xl border-2 border-blue-500 bg-blue-50 p-3.5 dark:bg-blue-500/10' : `flex items-center gap-3 p-3.5 ${card}`}>
          <span className="flex h-10 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 font-display text-[12px] font-extrabold text-blue-700 dark:bg-blue-500/15 dark:text-blue-300">{p.code}</span>
          <span className="line-clamp-2 text-[13px] font-medium leading-snug">{p.name}</span>
        </div>
      ))}
    </div>
  </Screen>
);

/**
 * Wide still for the iPhone Duo held sideways (1000 x 790). The left half is the question,
 * the right half the explanation and progress; nothing crosses the crease (x 470 to 530).
 */
export const NurseWide: React.FC = () => (
  <div className="relative h-full w-full bg-slate-50 font-sans text-slate-800 dark:bg-slate-950 dark:text-slate-100">
    {/* Status bar: time top right, like the inner display */}
    <div className="flex h-[44px] items-center justify-end gap-2 px-8 text-[15px] font-semibold text-slate-900 dark:text-slate-50">
      <span>9:41</span>
    </div>
    <div className="grid h-[746px] grid-cols-[470px_470px] gap-[60px] px-0">
      {/* Left half: the question */}
      <div className="pl-8 pr-4">
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-2.5">
            <AppMark size={34} />
            <span>
              <span className="block font-display text-[17px] font-bold leading-tight text-slate-900 dark:text-slate-50">
                Lakbai <span className="text-[#b8470a] dark:text-[#ff8a3d]">AI</span>
              </span>
              <span className="block text-[11px] font-medium text-slate-500 dark:text-slate-400">Nursing · NLE</span>
            </span>
          </span>
          <span className="rounded-full bg-blue-50 px-3 py-1 text-[13px] font-bold text-blue-600 dark:bg-blue-500/15 dark:text-blue-400">NP IV</span>
        </div>
        <div className="mt-5 flex items-center gap-2">
          {Array.from({ length: 10 }, (_, i) => (
            <span key={i} className={i < 6 ? 'h-2 flex-1 rounded-full bg-blue-500' : 'h-2 flex-1 rounded-full bg-slate-200 dark:bg-slate-800'} />
          ))}
        </div>
        <p className="mt-5 text-[13px] font-bold uppercase tracking-[0.12em] text-blue-600 dark:text-blue-400">Situation · Neurologic</p>
        <p className="mt-2 font-display text-[22px] font-bold leading-snug text-slate-900 dark:text-slate-50">
          A client with a head injury opens the eyes only to pain, makes incomprehensible sounds and withdraws from pain. What is the GCS?
        </p>
        <div className="mt-5 space-y-3">
          {[
            ['A', '12'],
            ['B', '8', true],
            ['C', '10'],
            ['D', '6'],
          ].map(([k, t, ok]) => (
            <div
              key={k as string}
              className={ok ? 'flex items-center gap-3 rounded-2xl border-2 border-emerald-500 bg-emerald-50 p-4 dark:bg-emerald-500/10' : `flex items-center gap-3 p-4 ${card}`}
            >
              <span className={ok ? 'flex h-8 w-8 items-center justify-center rounded-full bg-emerald-500 text-white' : 'flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-[14px] font-bold text-slate-500 dark:bg-slate-800'}>
                {ok ? <Check className="h-5 w-5" /> : k}
              </span>
              <span className="text-[17px] font-semibold">{t}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Right half: explanation and progress */}
      <div className="pl-4 pr-8 pt-1">
        <div className={`p-5 ${card}`}>
          <p className="text-[15px] font-bold text-emerald-600 dark:text-emerald-400">Correct · explained</p>
          <p className="mt-1.5 text-[15px] leading-relaxed text-slate-600 dark:text-slate-300">
            Eyes to pain 2 + incomprehensible sounds 2 + withdraws from pain 4 = 8. A GCS of 8 or less means severe injury: protect the
            airway.
          </p>
          <p className="mt-2 text-[12px] font-medium text-slate-400">Brunner &amp; Suddarth&rsquo;s Medical-Surgical Nursing</p>
        </div>

        <div className="mt-4 rounded-2xl bg-navy p-5 text-warm-white">
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-blue-400">Daily challenge · NLE</p>
          <div className="mt-1.5 flex items-center justify-between">
            <div>
              <p className="font-display text-[20px] font-bold">10 situations</p>
              <p className="text-[13px] text-mist">NP I to NP V · about 6 min</p>
            </div>
            <span className="rounded-xl bg-blue-500 px-4 py-2 text-[14px] font-bold text-slate-900">Start</span>
          </div>
        </div>

        <div className={`mt-4 p-5 ${card}`}>
          <div className="flex items-center justify-between">
            <p className="text-[13px] font-semibold text-slate-500 dark:text-slate-400">Accuracy by paper</p>
            <span className="flex items-center gap-1 text-[13px] font-bold text-amber-600 dark:text-amber-400"><Flame className="h-4 w-4" /> 9 days</span>
          </div>
          <div className="mt-3 space-y-2">
            {[78, 71, 62, 74, 69].map((v, i) => (
              <div key={i} className="flex items-center gap-3 text-[13px]">
                <span className="w-12 font-bold text-slate-700 dark:text-slate-200">{NLE_PAPERS[i].code}</span>
                <span className="h-2 flex-1 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                  <span className={i === 2 ? 'block h-full rounded-full bg-amber-500' : 'block h-full rounded-full bg-blue-500'} style={{ width: `${v}%` }} />
                </span>
                <span className="w-10 text-right text-slate-500 dark:text-slate-400">{v}%</span>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-4 flex items-end gap-3 overflow-hidden rounded-2xl bg-blue-50 px-4 pt-3 dark:bg-blue-500/10">
          <Ody expression="happy" size={80} decorative className="-mb-1 shrink-0" />
          <div className="mb-4 rounded-2xl bg-white px-4 py-2.5 shadow-sm dark:bg-slate-900">
            <p className="text-[12px] font-bold text-blue-600 dark:text-blue-400">Ody</p>
            <p className="text-[13px] leading-snug text-slate-600 dark:text-slate-300">NP III is your weakest. Try ten fluid items next.</p>
          </div>
        </div>
      </div>
    </div>
  </div>
);
