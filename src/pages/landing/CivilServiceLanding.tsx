import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  Calculator,
  CalendarCheck,
  FileText,
  Gamepad2,
  Gift,
  Layers,
  ListChecks,
  MailCheck,
  ShieldCheck,
  Timer,
} from 'lucide-react';
import { LandingShell, type ShellNavItem } from '../../components/landing/LandingShell';
import { SectionHead } from '../../components/landing/SectionHead';
import { PricingSection } from '../../components/landing/PricingSection';
import { usePageTitle, usePublicFeatures, usePublicPlans } from '../../components/landing/publicData';
import { Reveal, WordRise } from '../../components/landing/motion';
import { EASE_EXPO } from '../../components/landing/tokens';
import { IPhone } from '../../components/landing/IPhone';
import { DeviceStage } from '../../components/landing/engineering/DeviceStage';
import { FaqList, FeatureGrid, PromiseList, type LandingFeature } from '../../components/landing/engineering/Sections';
import { WaitlistForm } from '../../components/landing/nursing/WaitlistForm';
import { CSE_LEVELS, CSE_PASSING, CSE_SAMPLE_RESULT } from '../../components/landing/civil-service/civilServiceFacts';
import {
  CivilServiceDataInterpretation,
  CivilServiceDesktop,
  CivilServiceNumerical,
  CivilServiceResult,
} from '../../components/landing/civil-service/CivilServiceScreens';

const NAV: ShellNavItem[] = [
  { href: '#levels', label: 'Levels' },
  { href: '#features', label: 'Features' },
  { href: '#mock-exams', label: 'Mock exams' },
  { href: '#pricing', label: 'Pricing' },
  { href: '#waitlist', label: 'Waitlist' },
];

const FEATURES: LandingFeature[] = [
  {
    icon: Calculator,
    title: 'Hand-method solutions',
    blurb: 'No calculator is allowed on exam day. Every numerical solution shows the mental or paper method step by step.',
    soon: true,
  },
  {
    icon: BarChart3,
    title: 'Charts, tables & logic',
    blurb: 'Data interpretation items with bar charts, tables, word analogies, assumptions and abstract patterns.',
    soon: true,
  },
  {
    icon: BookOpen,
    title: 'English & Filipino Verbal',
    blurb: 'Verbal practice covers both English and Filipino, from word meaning to paragraph organization.',
    soon: true,
  },
  {
    icon: FileText,
    title: 'Clerical & General Info',
    blurb: 'Filing and spelling drills for Subprofessional, plus Constitution, RA 6713, human rights and environment items.',
    soon: true,
  },
  {
    icon: ListChecks,
    title: 'Practice with explanations',
    blurb: 'Clear explanations after every answer so you know why a choice works and why the others do not.',
    soon: true,
  },
  {
    icon: Timer,
    title: 'Timed mock exams',
    blurb: 'Full Professional and Subprofessional mock papers with a percent for each subtest and an 80% readiness target.',
    soon: true,
  },
  {
    icon: Layers,
    title: 'Flashcards and glossary',
    blurb: 'Quick recall for key constitutional articles, RA 6713 rules, filing rules and common vocabulary.',
    soon: true,
  },
  {
    icon: CalendarCheck,
    title: 'Study plan',
    blurb: 'Turn your target exam date and daily goal into a steady day-by-day schedule.',
  },
  {
    icon: Gamepad2,
    title: 'Study games & Ody AI',
    blurb: 'Short phone-friendly recall rounds, plus Ody AI to explain tricky items more simply.',
    soon: true,
  },
];

const PROMISES = [
  { icon: MailCheck, text: 'An email when the Civil Service Exam reviewer opens' },
  { icon: ShieldCheck, text: 'No account required, just your name and email' },
  { icon: Gift, text: 'Free plan to start, and one Pro plan covers every track' },
] as const;

const START_Q = 'Can I start reviewing now?';
const START_OPEN =
  'Yes. Create a free account and pick Professional or Subprofessional. Mock Board 1 is free, and Pro opens Boards 2 and 3.';

const FAQ: { q: string; a: string }[] = [
  {
    q: 'What is the reported format of the Civil Service Exam?',
    a: 'The reported format is 170 items in 3 h 10 min for Professional, and 165 items in 2 h 40 min for Subprofessional, both in one sitting. The Civil Service Commission (CSC) does not publish how many items each subtest has.',
  },
  {
    q: 'What score do I need to pass?',
    a: `You need a general rating of ${CSE_PASSING} to pass, with no separate minimum per subtest. Passing gives an eligibility, not a license.`,
  },
  {
    q: 'When are the next exams?',
    a: 'The next scheduled Civil Service Exam sittings are 14 March 2027 and 8 August 2027. Check csc.gov.ph for official announcements and filing deadlines.',
  },
  {
    q: 'Are calculators allowed?',
    a: 'No. Calculators are not allowed during the Civil Service Exam. Our numerical explanations teach the hand and mental methods you can use on exam day.',
  },
  {
    q: START_Q,
    a: 'Not yet. Content is still being written and checked. Join the waitlist and we will email you when the Civil Service Exam reviewer opens.',
  },
];

/** Faint grid behind the hero. */
const GRID: React.CSSProperties = {
  backgroundImage:
    'linear-gradient(to right, rgba(16,185,129,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(16,185,129,0.12) 1px, transparent 1px)',
  backgroundSize: '32px 32px',
  maskImage: 'linear-gradient(to bottom, black 40%, transparent)',
};

const cta =
  'group inline-flex items-center h-12 px-6 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold active:scale-[0.97] transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-950';

/** Public landing page for the Philippine Civil Service Exam reviewer (/civil-service). */
export const CivilServiceLanding: React.FC = () => {
  const { plans, offer } = usePublicPlans();
  const features = usePublicFeatures() as unknown as Record<string, boolean | undefined>;
  const open = Boolean(features.civilService);
  const reduce = useReducedMotion();

  usePageTitle(
    open
      ? 'Civil Service Exam (CSE) reviewer | Lakbai AI by ODC'
      : 'Civil Service Exam (CSE) reviewer: join the waitlist | Lakbai AI by ODC',
  );

  const enter = (delay: number) => ({
    initial: reduce ? (false as const) : { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay, ease: EASE_EXPO },
  });

  return (
    <LandingShell nav={open ? NAV.filter((n) => n.href !== '#waitlist') : NAV} offer={offer}>
      <section className="relative max-w-6xl mx-auto px-4 md:px-6 pt-8 md:pt-14 pb-10">
        <div aria-hidden className="pointer-events-none absolute inset-0" style={GRID} />
        <div className="relative text-center max-w-3xl mx-auto">
          <motion.p
            {...enter(0.08)}
            className="mb-3 text-[11px] uppercase tracking-[0.14em] font-semibold text-emerald-700 dark:text-emerald-400"
          >
            Civil Service Exam (CSE) · {open ? 'Now open' : 'Coming soon'}
          </motion.p>
          <h1 className="font-display font-bold text-[2.35rem] leading-[1.08] sm:text-5xl md:text-6xl md:leading-[1.05] tracking-tight text-slate-900 dark:text-slate-50">
            <WordRise text="Civil Service review, built for no-calculator day" delay={0.14} />
          </h1>
          <motion.p
            {...enter(0.45)}
            className="mt-5 text-base sm:text-lg md:text-xl text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl mx-auto"
          >
            Hand-method numerical solutions, English and Filipino verbal practice, data interpretation and mock exams for Professional and Subprofessional takers.
            {open ? '' : ' We are still writing the content.'}
          </motion.p>
          <motion.div {...enter(0.58)} className="mt-5 flex flex-wrap justify-center gap-3">
            {open ? (
              <Link to="/signup?license=cse" className={cta}>
                Start free
                <ArrowRight className="w-4 h-4 ml-2 transition-transform duration-200 group-hover:translate-x-1" aria-hidden />
              </Link>
            ) : (
              <a href="#waitlist" className={cta}>
                Join the waitlist
                <ArrowRight className="w-4 h-4 ml-2 transition-transform duration-200 group-hover:translate-x-1" aria-hidden />
              </a>
            )}
          </motion.div>
          <motion.p {...enter(0.66)} className="mt-4 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            Next sittings: 14 March 2027 and 8 August 2027 · Rating of 80 to pass · Passing gives an eligibility, not a license
          </motion.p>
        </div>

        <div className="relative mt-10 md:mt-14">
          <DeviceStage
            label="Lakbai AI Civil Service Exam reviewer: Professional and Subprofessional subtests on a laptop, a sample 150-item Professional result on one phone, and a no-calculator numerical problem solved by hand on another"
            laptop={<CivilServiceDesktop />}
            left={<CivilServiceResult />}
            right={<CivilServiceNumerical />}
          />
        </div>
      </section>

      <section id="levels" className="scroll-mt-20 max-w-6xl mx-auto px-4 md:px-6 py-12">
        <SectionHead eyebrow="Two levels" title="Professional and Subprofessional, side by side" tight />
        <Reveal delay={0.08}>
          <p className="mb-6 text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-3xl">
            Both levels are taken in one sitting with no calculator, Verbal in English and Filipino, and a general rating of {CSE_PASSING} to pass. Passing gives an eligibility, not a license. The CSC does not publish how many items each subtest has.
          </p>
        </Reveal>
        <div className="grid gap-4 md:grid-cols-2">
          {CSE_LEVELS.map((lvl, i) => (
            <Reveal key={lvl.id} delay={0.08 * (i + 1)} from={{ y: 24 }}>
              <article className="h-full flex flex-col rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-6">
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="font-display font-bold text-xl text-slate-900 dark:text-slate-50">{lvl.title}</h3>
                  <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800 dark:bg-emerald-500/15 dark:text-emerald-300">
                    Reported format
                  </span>
                </div>
                <dl className="mt-4 grid grid-cols-3 gap-3 border-y border-slate-100 dark:border-slate-800 py-4">
                  <div>
                    <dt className="text-xs text-slate-500 dark:text-slate-400">Items</dt>
                    <dd className="font-display font-bold text-2xl tabular-nums text-slate-900 dark:text-slate-50">{lvl.items}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-slate-500 dark:text-slate-400">Time</dt>
                    <dd className="font-display font-bold text-lg sm:text-xl tabular-nums text-slate-900 dark:text-slate-50">{lvl.duration}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-slate-500 dark:text-slate-400">To pass</dt>
                    <dd className="font-display font-bold text-2xl tabular-nums text-slate-900 dark:text-slate-50">{CSE_PASSING}</dd>
                  </div>
                </dl>
                <ul className="mt-4 space-y-2.5 text-sm">
                  {lvl.subtests.map((s) => (
                    <li key={s.code} className="flex items-center justify-between gap-3">
                      <span>
                        <span className="font-mono font-bold text-emerald-700 dark:text-emerald-400 mr-2">{s.code}</span>
                        <span className="font-medium text-slate-800 dark:text-slate-100">{s.name}</span>
                      </span>
                      <span className="text-xs text-slate-500 dark:text-slate-400 shrink-0">{s.note}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="features" className="scroll-mt-20 max-w-6xl mx-auto px-4 md:px-6 py-12">
        <SectionHead eyebrow="What's inside" title="Built for hand math, data charts and both languages" tight />
        {!open && (
          <Reveal delay={0.08}>
            <p className="mb-6 text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-2xl">
              Items marked Soon are still being written or checked.
            </p>
          </Reveal>
        )}
        <FeatureGrid features={open ? FEATURES.map((f) => ({ ...f, soon: false })) : FEATURES} />
      </section>

      <section id="mock-exams" className="scroll-mt-20 max-w-6xl mx-auto px-4 md:px-6 py-12">
        <Reveal from={{ y: 28 }}>
          <div className="grid lg:grid-cols-12 gap-8 items-center rounded-3xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-6 md:p-10">
            <div className="lg:col-span-7 space-y-5">
              <div>
                <SectionHead
                  eyebrow={open ? 'Mock exams' : 'Mock exams · Soon'}
                  title="Data interpretation & 150-item mock papers"
                  tight
                />
                <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                  You need a general rating of <strong>{CSE_PASSING} to pass</strong>, with no separate minimum per subtest. Because the CSC does not publish how many items each subtest has, our sample 150-item Professional paper uses an estimated split and reports a percent for each subtest.
                </p>
              </div>
              <div className="rounded-2xl bg-slate-50 dark:bg-slate-950 p-4 sm:p-5">
                <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  Sample 150-item Professional paper (estimated subtest split)
                </p>
                <table className="mt-2 w-full text-sm tabular-nums text-slate-700 dark:text-slate-200">
                  <thead>
                    <tr className="text-left text-xs text-slate-500 dark:text-slate-400">
                      <th className="py-2 font-semibold">Subtest</th>
                      <th className="py-2 font-semibold">Items (est.)</th>
                      <th className="py-2 text-right font-semibold">Score</th>
                    </tr>
                  </thead>
                  <tbody>
                    {CSE_SAMPLE_RESULT.subtests.map((s) => (
                      <tr key={s.code} className="border-t border-slate-200 dark:border-slate-800">
                        <td className="py-2">
                          <span className="font-mono font-bold mr-2">{s.code}</span>
                          {s.name}
                        </td>
                        <td className="py-2">{s.items}</td>
                        <td className="py-2 text-right font-semibold">{s.percent}%</td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot>
                    <tr className="border-t-2 border-slate-300 dark:border-slate-700 font-bold text-slate-900 dark:text-slate-50">
                      <td colSpan={2} className="py-2">
                        Overall ({CSE_PASSING} to pass)
                      </td>
                      <td className="py-2 text-right">{CSE_SAMPLE_RESULT.overallPercent.toFixed(1)}%</td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            </div>
            <div className="lg:col-span-5 flex justify-center">
              <IPhone width={250}>
                <CivilServiceDataInterpretation />
              </IPhone>
            </div>
          </div>
        </Reveal>
      </section>

      <section id="pricing" className="scroll-mt-20 max-w-6xl mx-auto px-4 md:px-6 py-12">
        <SectionHead eyebrow="Pricing" title="Start free. Go Pro when you're ready." />
        <p className="-mt-4 mb-6 text-sm text-slate-500 dark:text-slate-400">One Pro plan covers every track.</p>
        <PricingSection plans={plans} />
      </section>

      {!open && (
        <section id="waitlist" className="scroll-mt-20 max-w-6xl mx-auto px-4 md:px-6 py-12">
          <Reveal from={{ y: 28 }}>
            <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-6 md:p-10">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-5 space-y-5">
                  <div>
                    <SectionHead eyebrow="Waitlist" title="Join the Civil Service Exam waitlist" tight />
                    <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                      Leave your details and we&apos;ll email you when the reviewer opens for the March 2027 and August 2027 sittings.
                    </p>
                  </div>
                  <PromiseList promises={PROMISES} />
                </div>
                <div className="lg:col-span-7 space-y-5">
                  <WaitlistForm license="cse" />
                </div>
              </div>
            </div>
          </Reveal>
        </section>
      )}

      <section id="faq" className="scroll-mt-20 max-w-6xl mx-auto px-4 md:px-6 pt-12 pb-10">
        <SectionHead eyebrow="FAQ" title="Questions & answers" />
        <FaqList items={open ? FAQ.map((f) => (f.q === START_Q ? { ...f, a: START_OPEN } : f)) : FAQ} />
        <p className="mt-8 max-w-3xl text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
          Lakbai AI is an independent reviewer and is not affiliated with the Civil Service Commission. Check csc.gov.ph for official announcements.
        </p>
      </section>
    </LandingShell>
  );
};

export default CivilServiceLanding;
