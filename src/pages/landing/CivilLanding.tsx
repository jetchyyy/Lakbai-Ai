import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Bot,
  Calculator,
  CalendarCheck,
  Gamepad2,
  Gift,
  Layers,
  ListChecks,
  MailCheck,
  PencilRuler,
  ShieldCheck,
  Sigma,
  Timer,
} from 'lucide-react';
import { licenseById } from '../../data/licenses';
import { LandingShell, type ShellNavItem } from '../../components/landing/LandingShell';
import { SectionHead } from '../../components/landing/SectionHead';
import { PricingSection } from '../../components/landing/PricingSection';
import { usePageTitle, usePublicFeatures, usePublicPlans } from '../../components/landing/publicData';
import { Reveal, WordRise } from '../../components/landing/motion';
import { EASE_EXPO } from '../../components/landing/tokens';
import { CivilDesktopHome, CivilPhoneProblem, CivilPhoneResult } from '../../components/landing/civil/CivilScreens';
import { CIVIL_PAPER_FACTS, CIVIL_SAMPLE } from '../../components/landing/civil/civilFacts';
import { DeviceStage } from '../../components/landing/engineering/DeviceStage';
import { FaqList, FeatureGrid, PaperCards, PromiseList, ScoreExample, type LandingFeature } from '../../components/landing/engineering/Sections';
import { ALL_TRACKS } from '../../lib/tracks';
import { WaitlistForm } from '../../components/landing/nursing/WaitlistForm';

const civil = licenseById('civil')!;
const { passing, minPaper } = ALL_TRACKS.civil.mock;

const NAV: ShellNavItem[] = [
  { href: '#papers', label: 'Papers' },
  { href: '#features', label: 'Features' },
  { href: '#mock-boards', label: 'Mock boards' },
  { href: '#pricing', label: 'Pricing' },
  { href: '#waitlist', label: 'Waitlist' },
];

const FORMAT_NOTE = "Format as reported for the 2026 exams; always check PRC's program.";

const FEATURES: LandingFeature[] = [
  {
    icon: Sigma,
    title: 'Real formulas',
    blurb: 'Fractions, roots and exponents typeset properly, with solutions that go from given to formula to answer.',
  },
  {
    icon: PencilRuler,
    title: 'Clean drawings',
    blurb: 'Beams, trusses, sections, soil profiles and traverses drawn sharp on any screen, light or dark.',
  },
  {
    icon: ListChecks,
    title: 'Practice with explanations',
    blurb: 'Items for all three papers, with an explanation after every answer.',
    soon: true,
  },
  {
    icon: Calculator,
    title: 'Scientific calculator',
    blurb: 'Trig, logs, powers, roots and memory inside the app. Keep practising on your PRC-allowed model too.',
    soon: true,
  },
  {
    icon: Timer,
    title: 'Timed mock boards',
    blurb: 'Full three-paper sets with per-paper timers and a weighted result.',
    soon: true,
  },
  {
    icon: Layers,
    title: 'Flashcards and glossary',
    blurb: 'Quick recall for formulas, terms and definitions.',
    soon: true,
  },
  {
    icon: CalendarCheck,
    title: 'Study plan',
    blurb: 'Turn your exam date and daily goal into a day-by-day plan.',
  },
  {
    icon: Gamepad2,
    title: 'Study games',
    blurb: 'Short, phone-friendly rounds on concepts, without long computations.',
  },
  {
    icon: Bot,
    title: 'Ody AI study partner',
    blurb: 'Ask Ody to explain a solution more simply and suggest what to review next.',
    soon: true,
  },
];

const WAITLIST_PROMISES = [
  { icon: MailCheck, text: 'An email when the Civil Engineering reviewer opens' },
  { icon: ShieldCheck, text: 'No account required, just your name and email' },
  { icon: Gift, text: 'Free plan to start, and one Pro plan covers every license' },
] as const;

const START_Q = 'Can I start reviewing now?';
const START_OPEN = 'Yes. Create a free account and pick Civil Engineering. Mock Board 1 is free, and Pro opens Boards 2 and 3.';
/** Only makes sense before the track opens. */
const TARGET_Q = 'Which exam is it being built for?';

const FAQ_ITEMS: { q: string; a: React.ReactNode }[] = [
  {
    q: 'What is the format of the Civil Engineering license exam?',
    a: `Three papers: ${CIVIL_PAPER_FACTS.map((p) => `${p.name} (${p.items} items, ${p.hours} hours, ${p.weight}%)`).join('; ')}. Passing takes a ${passing}% weighted average with no paper below ${minPaper}%. ${FORMAT_NOTE}`,
  },
  {
    q: START_Q,
    a: 'Not yet. We are still building the Civil Engineering reviewer. Join the waitlist and we will email you when it opens.',
  },
  {
    q: TARGET_Q,
    a: 'Our target is the September 2027 sitting. You can tell us on the waitlist form if you plan to take the March 2027 exam instead.',
  },
  {
    q: 'Is it free to start?',
    a: 'There is a free plan to start, and one Pro plan covers every license on Lakbai AI.',
  },
  {
    q: 'Do I still need my own calculator?',
    a: 'Yes. Bring and practise on a calculator model that PRC allows. The in-app one is for studying.',
  },
];

/** Faint drafting-paper grid behind the hero. */
const GRID: React.CSSProperties = {
  backgroundImage:
    'linear-gradient(to right, rgba(100,116,139,0.13) 1px, transparent 1px), linear-gradient(to bottom, rgba(100,116,139,0.13) 1px, transparent 1px)',
  backgroundSize: '32px 32px',
  maskImage: 'linear-gradient(to bottom, black 40%, transparent)',
};

/** Civil Engineers Licensure Exam landing page (/civil). */
export const CivilLanding: React.FC = () => {
  const { plans, offer } = usePublicPlans();
  const open = Boolean(usePublicFeatures().civil);
  const reduce = useReducedMotion();

  const nav = open ? NAV.filter((n) => n.href !== '#waitlist') : NAV;

  usePageTitle(
    open
      ? 'Civil Engineering reviewer | Lakbai AI by ODC'
      : 'Civil Engineering reviewer: join the waitlist | Lakbai AI by ODC',
  );

  return (
    <LandingShell nav={nav} offer={offer}>
      {/* 1. Hero */}
      <section className="relative max-w-6xl mx-auto px-4 md:px-6 pt-8 md:pt-14 pb-10">
        <div aria-hidden className="pointer-events-none absolute inset-0" style={GRID} />
        <div className="relative text-center max-w-3xl mx-auto">
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08, ease: EASE_EXPO }}
            className="mb-3 text-[11px] uppercase tracking-[0.14em] font-semibold text-[#b8470a] dark:text-[#ff8a3d]"
          >
            {civil.exam} · {open ? 'Now open' : 'Coming soon'}
          </motion.p>

          <h1 className="font-display font-bold text-[2.35rem] leading-[1.08] sm:text-5xl md:text-6xl md:leading-[1.05] tracking-tight text-slate-900 dark:text-slate-50">
            <WordRise text="Civil Engineering review, solved step by step" delay={0.14} />
          </h1>

          <motion.p
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45, ease: EASE_EXPO }}
            className="mt-5 text-base sm:text-lg md:text-xl text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl mx-auto"
          >
            Formulas, drawings and worked solutions for all three papers of the license exam, with an AI study partner,
            on your phone or laptop.{open ? '' : ' We are still building it.'}
          </motion.p>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.58, ease: EASE_EXPO }}
            className="mt-7 flex flex-wrap justify-center gap-3"
          >
            {open ? (
              <Link
                to="/signup?license=civil"
                className="group inline-flex items-center h-12 px-6 rounded-xl bg-blue-500 hover:bg-blue-400 text-slate-900 font-semibold active:scale-[0.97] transition"
              >
                Start free
                <ArrowRight className="w-4 h-4 ml-2 transition-transform duration-200 group-hover:translate-x-1" aria-hidden />
              </Link>
            ) : (
              <a
                href="#waitlist"
                className="group inline-flex items-center h-12 px-6 rounded-xl bg-blue-500 hover:bg-blue-400 text-slate-900 font-semibold active:scale-[0.97] transition"
              >
                Join the waitlist
                <ArrowRight className="w-4 h-4 ml-2 transition-transform duration-200 group-hover:translate-x-1" aria-hidden />
              </a>
            )}
            <a
              href="#papers"
              className="inline-flex items-center h-12 px-5 rounded-xl text-slate-800 dark:text-warm-white font-semibold ring-1 ring-slate-200 dark:ring-slate-700 hover:bg-slate-100 dark:hover:bg-white/10 active:scale-[0.97] transition"
            >
              See what&apos;s inside
            </a>
          </motion.div>
        </div>

        <div className="relative mt-10 md:mt-14">
          <DeviceStage
            label="Lakbai AI Civil Engineering reviewer: the three papers on a laptop, a sample mock board result on one phone and a solved beam problem on another"
            laptop={<CivilDesktopHome />}
            left={<CivilPhoneResult />}
            right={<CivilPhoneProblem />}
          />
        </div>
      </section>

      {/* 2. The three papers */}
      <section id="papers" className="scroll-mt-20 max-w-6xl mx-auto px-4 md:px-6 py-12">
        <SectionHead eyebrow="The exam" title="Three papers, weighted 35 / 35 / 30" tight />
        <Reveal delay={0.08}>
          <p className="mb-6 text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-2xl">{FORMAT_NOTE}</p>
        </Reveal>

        <PaperCards facts={CIVIL_PAPER_FACTS} />
      </section>

      {/* 3. What's inside */}
      <section id="features" className="scroll-mt-20 max-w-6xl mx-auto px-4 md:px-6 py-12">
        <SectionHead eyebrow="What's inside" title="Built for computation, not just recall" tight />
        {!open && (
          <Reveal delay={0.08}>
            <p className="mb-6 text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-2xl">
              Items marked Soon are in testing and will open with the Civil Engineering track.
            </p>
          </Reveal>
        )}

        <FeatureGrid features={FEATURES} open={open} />
      </section>

      {/* 4. Mock boards and the passing rule */}
      <section id="mock-boards" className="scroll-mt-20 max-w-6xl mx-auto px-4 md:px-6 py-12">
        <Reveal from={{ y: 28 }}>
          <div className="grid lg:grid-cols-2 gap-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-6 md:p-10">
            <div>
              <SectionHead eyebrow={open ? 'Mock boards' : 'Mock boards · Soon'} title="Scored the way the exam is" tight />
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                To pass you need a <strong>{passing}% weighted average</strong> and{' '}
                <strong>no paper below {minPaper}%</strong>. The mock boards will apply both rules, with a separate
                timer for each paper and no answers shown until the paper is done.
              </p>
              <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">{FORMAT_NOTE}</p>
            </div>
            <ScoreExample sample={CIVIL_SAMPLE} />
          </div>
        </Reveal>
      </section>

      {/* 5. Pricing */}
      <section id="pricing" className="scroll-mt-20 max-w-6xl mx-auto px-4 md:px-6 py-12">
        <SectionHead eyebrow="Pricing" title="Start free. Go Pro when you're ready." />
        <p className="-mt-4 mb-6 text-sm text-slate-500 dark:text-slate-400">One Pro plan covers every license.</p>
        <PricingSection plans={plans} />
      </section>

      {/* 6. Waitlist form (until Civil opens to everyone) */}
      {!open && (
        <section id="waitlist" className="scroll-mt-20 max-w-6xl mx-auto px-4 md:px-6 py-12">
          <Reveal from={{ y: 28 }}>
            <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-6 md:p-10">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-5 space-y-5">
                  <div>
                    <SectionHead eyebrow="Waitlist" title="Join the Civil Engineering waitlist" tight />
                    <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                      Leave your details and we&apos;ll send you an email when the reviewer opens. Tell us your school and exam month if you like.
                    </p>
                  </div>

                  <PromiseList promises={WAITLIST_PROMISES} />
                </div>

                <div className="lg:col-span-7">
                  <WaitlistForm license="civil" />
                </div>
              </div>
            </div>
          </Reveal>
        </section>
      )}

      {/* 7. FAQ */}
      <section id="faq" className="scroll-mt-20 max-w-6xl mx-auto px-4 md:px-6 pt-12 pb-16">
        <SectionHead eyebrow="FAQ" title="Questions & answers" />

        <FaqList items={open ? FAQ_ITEMS.filter((f) => f.q !== TARGET_Q).map((f) => (f.q === START_Q ? { ...f, a: START_OPEN } : f)) : FAQ_ITEMS} />
      </section>
    </LandingShell>
  );
};

export default CivilLanding;
