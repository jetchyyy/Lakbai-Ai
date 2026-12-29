import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Bot, Calculator, CalendarCheck, Gamepad2, Gift, Layers, ListChecks, MailCheck, Pill, ShieldCheck, Sigma, Timer } from 'lucide-react';
import { LandingShell, type ShellNavItem } from '../../components/landing/LandingShell';
import { SectionHead } from '../../components/landing/SectionHead';
import { PricingSection } from '../../components/landing/PricingSection';
import { usePageTitle, usePublicFeatures, usePublicPlans } from '../../components/landing/publicData';
import { Reveal, WordRise } from '../../components/landing/motion';
import { EASE_EXPO } from '../../components/landing/tokens';
import { PHARMACY_FACTS, PHARMACY_PASSING, PHARMACY_SAMPLE } from '../../components/landing/pharmacy/pharmacyFacts';
import { PharmacyDesktop, PharmacyProblem, PharmacyResult } from '../../components/landing/pharmacy/PharmacyScreens';
import { DeviceStage } from '../../components/landing/engineering/DeviceStage';
import { FaqList, FeatureGrid, PaperCards, PromiseList, ScoreExample, type LandingFeature } from '../../components/landing/engineering/Sections';
import { WaitlistForm } from '../../components/landing/nursing/WaitlistForm';

const { passing, minPaper } = PHARMACY_PASSING;

const NAV: ShellNavItem[] = [
  { href: '#modules', label: 'Modules' },
  { href: '#features', label: 'Features' },
  { href: '#mock-boards', label: 'Mock boards' },
  { href: '#pricing', label: 'Pricing' },
  { href: '#waitlist', label: 'Waitlist' },
];

const FORMAT_NOTE =
  "Two-day exam, 600 multiple-choice items total (100 per module). Module weights, hours and the passing rule follow RA 10918 (Sec. 17) and PRC Board of Pharmacy announcements; always check PRC's latest exam program.";

const FEATURES: LandingFeature[] = [
  { icon: Pill, title: 'Prescriptions & plots', blurb: 'Philippine prescriptions, dispensing labels, PK curves, titration curves, Beer-Lambert lines and dissolution profiles.' },
  { icon: Sigma, title: 'Worked solutions', blurb: 'Pharmaceutical calculations, PK, buffers, alligation and assay stoichiometry solved step by step.' },
  { icon: ListChecks, title: 'Practice with explanations', blurb: 'Items across all six PhLE modules, with an explanation and law or reference after every answer.', soon: true },
  { icon: Calculator, title: 'Scientific calculator', blurb: 'Logs, powers and trig inside the app. Keep practising on your PRC-allowed non-programmable model too.', soon: true },
  { icon: Timer, title: 'Timed mock boards', blurb: 'Full 600-item, two-day PhLE sets with per-module timers and the RA 10918 passing rule.', soon: true },
  { icon: Layers, title: 'Flashcards and glossary', blurb: 'Quick recall for drug classes, mechanisms, Latin sig. abbreviations and pharmacy laws.', soon: true },
  { icon: CalendarCheck, title: 'Study plan', blurb: 'Turn your exam date and daily goal into a day-by-day plan.' },
  { icon: Gamepad2, title: 'Study games', blurb: 'Short, phone-friendly rounds on drug concepts, without long computations.' },
  { icon: Bot, title: 'Ody AI study partner', blurb: 'Ask Ody to explain a calculation or mechanism more simply and suggest what to review next.', soon: true },
];

const PROMISES = [
  { icon: MailCheck, text: 'An email when the Pharmacist (PhLE) reviewer opens' },
  { icon: ShieldCheck, text: 'No account required, just your name and email' },
  { icon: Gift, text: 'Free plan to start, and one Pro plan covers every license' },
] as const;

const modulesText = PHARMACY_FACTS.map((p) => `${p.name} (${p.items} items, ${p.hours} hours, ${p.weight}%)`).join('; ');

const START_Q = 'Can I start reviewing now?';
const START_OPEN = 'Yes. Create a free account and pick Pharmacist Licensure Exam. Mock Board 1 is free, and Pro opens Boards 2 and 3.';

const FAQ: { q: string; a: string }[] = [
  { q: 'What is the format of the Pharmacist Licensure Exam (PhLE)?', a: `Six modules over two days (600 items total): ${modulesText}.` },
  { q: 'What is the passing score?', a: `Under RA 10918 (Sec. 17), you need a ${passing}% general weighted average with no rating lower than ${minPaper}% in any module. After three failed attempts, a refresher program in an accredited institution is required.` },
  { q: 'When is the next exam?', a: 'PRC administers the PhLE twice a year, typically in April and October (or November). For 2027, PRC Resolution No. 2270 schedules sittings on April 17–18 and October 25–26, 2027. Check the PRC website for official updates and filing deadlines.' },
  { q: START_Q, a: 'Not yet. We are still building the reviewer. Join the waitlist and we will email you when it opens.' },
  { q: 'Do I still need my own calculator?', a: 'Yes. PRC Commission Resolution No. 1809, s. 2024 enforces an exclusive list of allowed non-programmable calculators (models like Casio fx-991ES and fx-570ES Plus are banned). The in-app calculator is for studying.' },
];

/** Faint grid behind the hero. */
const GRID: React.CSSProperties = {
  backgroundImage:
    'linear-gradient(to right, rgba(100,116,139,0.13) 1px, transparent 1px), linear-gradient(to bottom, rgba(100,116,139,0.13) 1px, transparent 1px)',
  backgroundSize: '32px 32px',
  maskImage: 'linear-gradient(to bottom, black 40%, transparent)',
};

const cta = 'group inline-flex items-center h-12 px-6 rounded-xl bg-blue-500 hover:bg-blue-400 text-slate-900 font-semibold active:scale-[0.97] transition';

/** Public page for the Pharmacist Licensure Exam reviewer (/pharmacy). */
export const PharmacyLanding: React.FC = () => {
  const { plans, offer } = usePublicPlans();
  const features = usePublicFeatures() as unknown as Record<string, boolean | undefined>;
  const open = Boolean(features.pharmacy);
  const reduce = useReducedMotion();

  usePageTitle(open ? 'Pharmacist (PhLE) reviewer | Lakbai AI by ODC' : 'Pharmacist (PhLE) reviewer: join the waitlist | Lakbai AI by ODC');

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
          <motion.p {...enter(0.08)} className="mb-3 text-[11px] uppercase tracking-[0.14em] font-semibold text-[#b8470a] dark:text-[#ff8a3d]">
            Pharmacist Licensure Exam (PhLE) · {open ? 'Now open' : 'Coming soon'}
          </motion.p>
          <h1 className="font-display font-bold text-[2.35rem] leading-[1.08] sm:text-5xl md:text-6xl md:leading-[1.05] tracking-tight text-slate-900 dark:text-slate-50">
            <WordRise text="Pharmacy review, solved step by step" delay={0.14} />
          </h1>
          <motion.p {...enter(0.45)} className="mt-5 text-base sm:text-lg md:text-xl text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl mx-auto">
            Prescriptions, pharmacokinetics, calculations and mock boards for the Pharmacist Licensure Exam, with an AI study partner.
            {open ? '' : ' We are still building it.'}
          </motion.p>
          <motion.div {...enter(0.58)} className="mt-5 flex flex-wrap justify-center gap-3">
            {open ? (
              <Link to="/signup?license=phle" className={cta}>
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
        </div>
        <div className="relative mt-10 md:mt-14">
          <DeviceStage
            label="Lakbai AI Pharmacist (PhLE) reviewer: the six modules on a laptop, a sample mock board result on one phone and a solved pharmacokinetics problem with its curve on another"
            laptop={<PharmacyDesktop />}
            left={<PharmacyResult />}
            right={<PharmacyProblem />}
          />
        </div>
      </section>

      <section id="modules" className="scroll-mt-20 max-w-6xl mx-auto px-4 md:px-6 py-12">
        <SectionHead eyebrow="Pharmacist Licensure Exam" title="Six modules across two days" tight />
        <Reveal delay={0.08}>
          <p className="mb-6 text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-2xl">{FORMAT_NOTE}</p>
        </Reveal>
        <PaperCards facts={PHARMACY_FACTS} />
      </section>

      <section id="features" className="scroll-mt-20 max-w-6xl mx-auto px-4 md:px-6 py-12">
        <SectionHead eyebrow="What's inside" title="Built for pharmacy calculations, laws and cases" tight />
        {!open && (
          <Reveal delay={0.08}>
            <p className="mb-6 text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-2xl">Items marked Soon are still being written or tested.</p>
          </Reveal>
        )}
        <FeatureGrid features={FEATURES} open={open} />
      </section>

      <section id="mock-boards" className="scroll-mt-20 max-w-6xl mx-auto px-4 md:px-6 py-12">
        <Reveal from={{ y: 28 }}>
          <div className="grid lg:grid-cols-2 gap-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-6 md:p-10">
            <div>
              <SectionHead eyebrow={open ? 'Mock boards' : 'Mock boards · Soon'} title="Scored the way the exam is" tight />
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                To pass under RA 10918 (Sec. 17), you need a <strong>{passing}% general weighted average</strong> and{' '}
                <strong>no module below {minPaper}%</strong>. The mock boards apply both rules, with a separate timer for each module and no
                answers shown until the module is done.
              </p>
            </div>
            <ScoreExample sample={PHARMACY_SAMPLE} />
          </div>
        </Reveal>
      </section>

      <section id="pricing" className="scroll-mt-20 max-w-6xl mx-auto px-4 md:px-6 py-12">
        <SectionHead eyebrow="Pricing" title="Start free. Go Pro when you're ready." />
        <p className="-mt-4 mb-6 text-sm text-slate-500 dark:text-slate-400">One Pro plan covers every license.</p>
        <PricingSection plans={plans} />
      </section>

      {!open && (
        <section id="waitlist" className="scroll-mt-20 max-w-6xl mx-auto px-4 md:px-6 py-12">
          <Reveal from={{ y: 28 }}>
            <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-6 md:p-10">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-5 space-y-5">
                  <div>
                    <SectionHead eyebrow="Waitlist" title="Join the Pharmacy (PhLE) waitlist" tight />
                    <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                      Leave your details and we&apos;ll email you when the reviewer opens.
                    </p>
                  </div>
                  <PromiseList promises={PROMISES} />
                </div>
                <div className="lg:col-span-7 space-y-5">
                  <WaitlistForm license="phle" />
                </div>
              </div>
            </div>
          </Reveal>
        </section>
      )}

      <section id="faq" className="scroll-mt-20 max-w-6xl mx-auto px-4 md:px-6 pt-12 pb-16">
        <SectionHead eyebrow="FAQ" title="Questions & answers" />
        <FaqList items={open ? FAQ.map((f) => (f.q === START_Q ? { ...f, a: START_OPEN } : f)) : FAQ} />
      </section>
    </LandingShell>
  );
};

export default PharmacyLanding;
