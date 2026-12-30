import React, { useEffect, useMemo } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, BadgeCheck, ChevronDown, Languages, MailCheck, ShieldCheck, Gift } from 'lucide-react';
import { LandingShell, type ShellNavItem } from '../../components/landing/LandingShell';
import { SectionHead } from '../../components/landing/SectionHead';
import { usePageTitle, usePublicFeatures, usePublicPlans } from '../../components/landing/publicData';
import { Reveal, WordRise } from '../../components/landing/motion';
import { EASE_EXPO, stagger } from '../../components/landing/tokens';
import { FaqList, PromiseList } from '../../components/landing/engineering/Sections';
import { WaitlistForm } from '../../components/landing/nursing/WaitlistForm';
import { FreePractice } from '../../components/landing/driving/FreePractice';
import { FigureView } from '../../components/figures/LazyFigure';
import { DL_AT_A_GLANCE, DL_EXAM, DL_FAQ, DL_FIL, DL_LEVELS, DL_TITLE } from '../../data/public/dlFacts';
import { LICENSES, isLicenseOpen } from '../../data/licenses';
import { setContentLang } from '../../lib/contentLang';
import type { Figure } from '../../types/figure';
import signData from '../../data/public/dl-signs.json';

const NAV: ShellNavItem[] = [
  { href: '#practice', label: 'Free practice' },
  { href: '#exam', label: 'The exam' },
  { href: '#levels', label: 'Non-Pro vs Pro' },
  { href: '#signs', label: 'Road signs' },
  { href: '#faq', label: 'FAQ' },
];

const PROMISES = [
  { icon: MailCheck, text: 'An email when the full 60-item mock exam opens' },
  { icon: ShieldCheck, text: 'No account needed, just your name and email' },
  { icon: Gift, text: 'The free practice above stays free' },
] as const;

/** Two real drawings from the app, so visitors see what the questions look like. */
const HERO_SCENE: Figure = {
  type: 'road', layout: 'roundabout', controls: [{ arm: 'S', kind: 'give-way' }, { arm: 'W', kind: 'give-way' }],
  vehicles: [
    { label: 'A', kind: 'car', from: 'S', move: 'straight' },
    { label: 'B', kind: 'jeepney', from: 'E', at: 'inside', move: 'right' },
    { label: 'C', kind: 'bus', from: 'W', move: 'left' },
  ],
};
const HERO_HAND: Figure = { type: 'signal', shown: { kind: 'hand', pose: 'right' } };

/** Guide order: the signs the exam asks about most come first. */
const GROUP_ORDER = ['Priority signs', 'Restrictive signs', 'Speed signs', 'Movement instruction signs', 'Parking signs', 'Pedestrian signs', 'Intersection and junction signs', 'Railroad crossing signs'];

interface SignGroup { name: string; signs: { code: string; meaning: string; src: string; alt?: string }[] }

const cta = 'group inline-flex items-center h-12 px-6 rounded-xl bg-blue-500 hover:bg-blue-400 text-slate-900 font-semibold active:scale-[0.97] transition';

/** Painted center line: a dashed rule used between sections, like the road in the drawings. */
const RoadLine: React.FC = () => (
  <div aria-hidden className="max-w-6xl mx-auto px-4 md:px-6">
    <div className="h-0 border-t-[3px] border-dashed border-amber-400/70 dark:border-amber-300/40" />
  </div>
);

/** Public page for the LTO driver's license written exam (/drivers-license). Free practice works without an account. */
export const DriversLicenseLanding: React.FC = () => {
  const { offer } = usePublicPlans();
  const features = usePublicFeatures();
  const open = Boolean(features.driversLicense);
  const reduce = useReducedMotion();
  const fil = useLocation().pathname.endsWith('/fil');

  usePageTitle(fil ? DL_FIL.title : DL_TITLE);
  // /drivers-license/fil opens in Filipino. A visitor's own choice on the page still wins afterwards.
  useEffect(() => {
    if (fil) setContentLang('fil');
  }, [fil]);

  const groups = useMemo(() => {
    const all = (signData as { groups: SignGroup[] }).groups;
    const rank = (n: string) => (GROUP_ORDER.includes(n) ? GROUP_ORDER.indexOf(n) : GROUP_ORDER.length);
    return [...all].sort((a, b) => rank(a.name) - rank(b.name));
  }, []);
  const others = useMemo(() => {
    const list = LICENSES.filter((l) => l.id !== 'drivers-license' && (!l.hiddenUntilOpen || isLicenseOpen(l, features)));
    return [...list.filter((l) => l.id === 'civil-service'), ...list.filter((l) => l.id !== 'civil-service')].slice(0, 4);
  }, [features]);

  const enter = (delay: number) => ({
    initial: reduce ? (false as const) : { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay, ease: EASE_EXPO },
  });

  return (
    <LandingShell nav={open ? NAV : [...NAV, { href: '#waitlist', label: 'Full mock exam' }]} offer={offer}>
      <section className="relative max-w-6xl mx-auto px-4 md:px-6 pt-8 md:pt-14 pb-10">
        <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_1fr]">
          <div>
            <motion.p {...enter(0.08)} className="mb-3 inline-flex items-center gap-2 rounded-full bg-amber-100 dark:bg-amber-500/15 px-3 py-1 text-[11px] uppercase tracking-[0.14em] font-bold text-amber-800 dark:text-amber-300">
              <span className="h-2 w-2 rounded-full bg-amber-500" aria-hidden />
              LTO written exam · Free practice, no account
            </motion.p>
            <h1 className="font-display font-bold text-[2.25rem] leading-[1.08] sm:text-5xl md:text-6xl md:leading-[1.05] tracking-tight text-slate-900 dark:text-slate-50">
              <WordRise text={fil ? DL_FIL.heading : 'Practice the LTO driver’s license exam'} delay={0.14} />
            </h1>
            <motion.p {...enter(0.45)} className="mt-5 text-base sm:text-lg md:text-xl text-slate-600 dark:text-slate-300 leading-relaxed max-w-xl">
              {fil
                ? 'Sagutan ang 20 tanong at quiz sa road signs, libre at walang account. May paliwanag ang bawat sagot.'
                : 'Answer 20 questions with explanations and a road sign quiz. Free, no sign-up, in English or Filipino.'}
            </motion.p>
            <motion.div {...enter(0.58)} className="mt-6 flex flex-wrap gap-3">
              <a href="#practice" className={cta}>
                {fil ? 'Simulan ang libreng practice' : 'Start free practice'}
                <ArrowRight className="w-4 h-4 ml-2 transition-transform duration-200 group-hover:translate-x-1" aria-hidden />
              </a>
              <a href="#signs" className="inline-flex items-center h-12 px-6 rounded-xl border border-slate-300 dark:border-slate-700 font-semibold text-slate-700 dark:text-slate-200 hover:bg-white dark:hover:bg-slate-900 transition">
                {fil ? 'Tingnan ang road signs' : 'Browse road signs'}
              </a>
            </motion.div>
            <motion.p {...enter(0.66)} className="mt-4 flex items-center gap-2 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
              <Languages className="w-4 h-4" aria-hidden />
              {fil ? 'English at Filipino' : 'English and Filipino'} · {DL_EXAM.items} items, {DL_EXAM.passPercent}% to pass
            </motion.p>
          </div>
          <motion.div {...enter(0.3)} className="relative mx-auto w-full max-w-sm">
            <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-2 shadow-sm">
              <FigureView figure={HERO_SCENE} />
            </div>
            <div className="absolute -bottom-6 -left-3 w-40 sm:-left-8 sm:w-48 rotate-[-4deg] rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-1.5 shadow-md">
              <FigureView figure={HERO_HAND} />
            </div>
          </motion.div>
        </div>
      </section>

      <RoadLine />

      <section id="practice" className="scroll-mt-20 max-w-4xl mx-auto px-4 md:px-6 py-12">
        <SectionHead eyebrow="Free practice" title="Try it now, no account" tight />
        <Reveal delay={0.08}>
          <p className="mb-6 text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-2xl">
            Score {DL_EXAM.passPercent}% or more to pass, like the real exam. These are original practice items, not the LTO’s own questions.
          </p>
        </Reveal>
        <FreePractice open={open} />
      </section>

      <section id="exam" className="scroll-mt-20 max-w-6xl mx-auto px-4 md:px-6 py-12">
        <SectionHead eyebrow="The exam" title="The LTO written exam at a glance" tight />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {DL_AT_A_GLANCE.map((f, i) => (
            <Reveal key={f.label} delay={stagger(i, 0.08)} from={{ y: 32, scale: 0.96 }}>
              <div className="h-full rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-5">
                <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">{f.label}</p>
                <p className="mt-1 font-display font-bold text-2xl text-slate-900 dark:text-slate-50">{f.value}</p>
                <p className="mt-2 text-sm text-slate-500 dark:text-slate-400 leading-snug">{f.note}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <p className="mt-4 max-w-3xl text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
          The LTO sets the real exam and can change it. These numbers come from recent takers and driving-course materials, so confirm with your LTO office before you go.
        </p>
      </section>

      <section id="levels" className="scroll-mt-20 max-w-6xl mx-auto px-4 md:px-6 py-12">
        <SectionHead eyebrow="Two levels" title="Non-Professional or Professional?" tight />
        <div className="overflow-x-auto rounded-2xl border border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900">
          <table className="w-full text-left text-[13px] sm:text-sm text-slate-700 dark:text-slate-200">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-950 text-[11px] sm:text-xs uppercase sm:tracking-wide text-slate-500 dark:text-slate-400">
                <th scope="col" className="px-2.5 sm:px-4 py-3 font-semibold"><span className="sr-only">Topic</span></th>
                <th scope="col" className="px-2.5 sm:px-4 py-3 font-semibold">Non-Professional</th>
                <th scope="col" className="px-2.5 sm:px-4 py-3 font-semibold">Professional</th>
              </tr>
            </thead>
            <tbody>
              {DL_LEVELS.map((r) => (
                <tr key={r.row} className="border-t border-slate-100 dark:border-slate-800 align-top">
                  <th scope="row" className="px-2.5 sm:px-4 py-3 font-semibold text-slate-900 dark:text-slate-50">{r.row}</th>
                  <td className="px-2.5 sm:px-4 py-3">{r.nonpro}</td>
                  <td className="px-2.5 sm:px-4 py-3">{r.pro}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-3xl">
          How many items come from each topic is not published. Our practice mix is our own estimate.
        </p>
      </section>

      <RoadLine />

      <section id="signs" className="scroll-mt-20 max-w-6xl mx-auto px-4 md:px-6 py-12">
        <SectionHead eyebrow="Road signs guide" title="Road signs and what they mean" tight />
        <Reveal delay={0.08}>
          <p className="mb-6 text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-2xl">
            Signs follow the Philippine road sign standards of the DPWH. Open a group to see its signs. Then test yourself with the road sign quiz above.
          </p>
        </Reveal>
        <div className="space-y-3">
          {groups.map((g, i) => (
            <details key={g.name} open={i < 2} className="group rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800">
              <summary className="flex items-center justify-between gap-4 cursor-pointer list-none px-5 py-4 min-h-[52px] font-display font-semibold text-slate-900 dark:text-slate-50 select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-2xl [&::-webkit-details-marker]:hidden">
                <span>
                  {g.name} <span className="ml-1 text-sm font-medium text-slate-500 dark:text-slate-400">{g.signs.length}</span>
                </span>
                <ChevronDown className="w-5 h-5 shrink-0 text-slate-400 transition-transform duration-200 group-open:rotate-180" aria-hidden="true" />
              </summary>
              <ul className="grid grid-cols-2 gap-3 px-4 pb-5 sm:grid-cols-3 lg:grid-cols-4">
                {g.signs.map((s) => (
                  <li key={s.code} className="flex flex-col items-center rounded-xl bg-slate-50 dark:bg-slate-950 p-3 text-center">
                    <img src={s.src} alt={s.alt ?? s.meaning} loading="lazy" decoding="async" className="h-20 w-20 object-contain" />
                    <span className="mt-2 text-sm font-semibold leading-snug text-slate-800 dark:text-slate-100">{s.meaning}</span>
                    <span className="mt-0.5 font-mono text-[11px] text-slate-500 dark:text-slate-400">{s.code}</span>
                  </li>
                ))}
              </ul>
            </details>
          ))}
        </div>
        <p className="mt-4 text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-3xl">
          Most sign drawings are public domain files from Wikimedia Commons, and some we drew ourselves. They are not official LTO or DPWH images.
        </p>
      </section>

      {!open && (
        <section id="waitlist" className="scroll-mt-20 max-w-6xl mx-auto px-4 md:px-6 py-12">
          <Reveal from={{ y: 28 }}>
            <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-6 md:p-10">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-5 space-y-5">
                  <div>
                    <SectionHead eyebrow="Full mock exam" title="Get the 60-item mock exam" tight />
                    <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                      The full mock exam, progress tracking and weak-topic practice are being finished. Leave your details and we will email you when they open.
                    </p>
                  </div>
                  <PromiseList promises={PROMISES} />
                </div>
                <div className="lg:col-span-7 space-y-5">
                  <WaitlistForm license="dl" />
                </div>
              </div>
            </div>
          </Reveal>
        </section>
      )}
      {open && (
        <section className="max-w-6xl mx-auto px-4 md:px-6 py-12">
          <Reveal from={{ y: 28 }}>
            <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-6 md:p-10 flex flex-wrap items-center justify-between gap-5">
              <div className="max-w-xl">
                <h2 className="font-display font-bold text-2xl text-slate-900 dark:text-slate-50">Ready for the full {DL_EXAM.items}-item mock exam?</h2>
                <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-300">Free account. Non-Professional and Professional, in English and Filipino.</p>
              </div>
              <Link to="/signup?license=dl" className={cta}>
                Create a free account
                <ArrowRight className="w-4 h-4 ml-2 transition-transform duration-200 group-hover:translate-x-1" aria-hidden />
              </Link>
            </div>
          </Reveal>
        </section>
      )}

      <section id="faq" className="scroll-mt-20 max-w-6xl mx-auto px-4 md:px-6 pt-12 pb-10">
        <SectionHead eyebrow="FAQ" title="Questions & answers" />
        <FaqList items={DL_FAQ} />
      </section>

      <section id="other-licenses" className="scroll-mt-20 max-w-6xl mx-auto px-4 md:px-6 py-10">
        <SectionHead eyebrow="Preparing for another exam?" title="Other license exams" tight />
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {others.map((l) => (
            <Link key={l.id} to={l.path} className="group rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-5 hover:border-blue-300 dark:hover:border-blue-700 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500">
              <p className="font-display font-bold text-slate-900 dark:text-slate-50">{l.exam}</p>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400 leading-snug">{l.audience}</p>
              <span className="mt-3 inline-flex items-center text-sm font-semibold text-blue-600 dark:text-blue-400">
                See the reviewer
                <ArrowRight className="w-4 h-4 ml-1.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
        <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">
          The Civil Service exam also needs no particular degree. <Link to="/welcome" className="font-semibold text-blue-600 dark:text-blue-400 hover:underline">See all licenses</Link>
        </p>
        <p className="mt-8 flex max-w-3xl items-start gap-2 text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
          <BadgeCheck className="w-4 h-4 shrink-0 mt-0.5" aria-hidden />
          <span>Lakbai AI is an independent reviewer and is not affiliated with the Land Transportation Office (LTO). Check the LTO’s own channels for official rules, fees and schedules.</span>
        </p>
      </section>
    </LandingShell>
  );
};

export default DriversLicenseLanding;
