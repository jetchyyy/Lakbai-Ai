import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Bot, Calculator, CalendarCheck, Gamepad2, Gift, Layers, ListChecks, MailCheck, ShieldCheck, Sigma, Timer } from 'lucide-react';
import { LandingShell, type ShellNavItem } from '../../components/landing/LandingShell';
import { SectionHead } from '../../components/landing/SectionHead';
import { PricingSection } from '../../components/landing/PricingSection';
import { usePageTitle, usePublicFeatures, usePublicPlans } from '../../components/landing/publicData';
import { Reveal, WordRise } from '../../components/landing/motion';
import { EASE_EXPO } from '../../components/landing/tokens';
import {
  PSYCHOMETRICIAN_DATES,
  PSYCHOMETRICIAN_FACTS,
  PSYCHOMETRICIAN_PASSING,
  PSYCHOMETRICIAN_SAMPLE,
} from '../../components/landing/psychometrician/psychometricianFacts';
import { DeviceStage } from '../../components/landing/engineering/DeviceStage';
import { DashboardScreen, ProblemScreen, ResultScreen } from '../../components/landing/engineering/Screens';
import { FaqList, FeatureGrid, PaperCards, PromiseList, ScoreExample, type LandingFeature } from '../../components/landing/engineering/Sections';
import { WaitlistForm } from '../../components/landing/nursing/WaitlistForm';

const { passing, minPaper } = PSYCHOMETRICIAN_PASSING;
const { exam, filing } = PSYCHOMETRICIAN_DATES;

const NAV: ShellNavItem[] = [
  { href: '#subjects', label: 'Subjects' },
  { href: '#features', label: 'Features' },
  { href: '#mock-boards', label: 'Mock boards' },
  { href: '#pricing', label: 'Pricing' },
  { href: '#waitlist', label: 'Waitlist' },
];

const FEATURES: LandingFeature[] = [
  { icon: ListChecks, title: 'Practice with explanations', blurb: 'Items across all four PmLE subjects, with an explanation after every answer.', soon: true },
  { icon: Sigma, title: 'Assessment statistics', blurb: 'Reliability, standard error and standard scores worked out step by step.', soon: true },
  { icon: Timer, title: 'Timed mock boards', blurb: 'Full 430-item, two-day sets with a 3-hour timer per subject and the RA 10029 passing rule.', soon: true },
  { icon: Calculator, title: 'Scientific calculator', blurb: 'Inside the app. On exam day you bring one non-programmable calculator.', soon: true },
  { icon: Layers, title: 'Flashcards and glossary', blurb: 'Quick recall for theorists, disorders, organization theory and test properties.', soon: true },
  { icon: CalendarCheck, title: 'Study plan', blurb: 'Turn your exam date and daily goal into a day-by-day plan.' },
  { icon: Gamepad2, title: 'Study games', blurb: 'Short, phone-friendly rounds on key concepts.', soon: true },
  { icon: Bot, title: 'Ody AI study partner', blurb: 'Ask Ody to explain an idea more simply and suggest what to review next.', soon: true },
];

const PROMISES = [
  { icon: MailCheck, text: 'An email when the Psychometrician (PmLE) reviewer opens' },
  { icon: ShieldCheck, text: 'No account required, just your name and email' },
  { icon: Gift, text: 'Free plan to start, and one Pro plan covers every license' },
] as const;

const subjectsText = PSYCHOMETRICIAN_FACTS.map((p) => `${p.name} (${p.items} items, ${p.hours} hours, ${p.weight}%)`).join('; ');

const START_Q = 'Can I start reviewing now?';
const START_OPEN = 'Yes. Create a free account and pick Psychometricians Licensure Exam. Mock Board 1 is free, and Pro opens Boards 2 and 3.';

const FAQ: { q: string; a: string }[] = [
  { q: 'What is the format of the Psychometricians Licensure Exam?', a: `Four subjects over two days, 430 items in all: ${subjectsText}.` },
  { q: 'What is the passing score?', a: `Under RA 10029 (Sec. 18), you need a weighted average of at least ${passing}% with no subject below ${minPaper}%. If your average is ${passing}% or higher but a subject is below ${minPaper}%, you retake that subject within two years and need at least ${passing}% in it.` },
  { q: 'When is the next exam?', a: `PRC's 2027 schedule sets it on ${exam}, with filing from ${filing}. It appears once in that schedule. Dates can move, so check the PRC website.` },
  { q: 'Who can take it?', a: 'Under RA 10029 (Sec. 13): holders of a bachelor’s degree in psychology with enough credits in the exam subjects, who are Filipino citizens, permanent residents or citizens of a country with reciprocity, of good moral character and not convicted of an offense involving moral turpitude.' },
  { q: 'Can I bring a calculator?', a: 'PRC Commission Resolution No. 1809, s. 2024 allows one non-programmable calculator. Check PRC’s current rules on allowed models.' },
  { q: START_Q, a: 'Not yet. We are still building the reviewer. Join the waitlist and we will email you when it opens.' },
];

const REVIEW_NEXT = [
  { code: 'PSAS', topic: 'Reliability, validity, utility and norms' },
  { code: 'ABNP', topic: 'Personality disorders' },
  { code: 'IOPS', topic: 'Team dynamics' },
];

/** A score with its error band on a normal curve, for the solved sample card. */
const ErrorBand: React.FC = () => (
  <svg
    viewBox="0 0 280 100"
    className="w-full h-auto rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-800"
    aria-label="Normal curve with a band of one standard error around a score"
  >
    <rect x="125" y="18" width="30" height="62" fill="#0d9488" opacity="0.2" />
    <path d="M 20 80 C 90 80, 105 18, 140 18 S 190 80, 260 80" fill="none" stroke="#3b82f6" strokeWidth="2.5" />
    <line x1="20" y1="80" x2="260" y2="80" stroke="currentColor" strokeOpacity="0.25" />
    <text x="140" y="94" textAnchor="middle" fontSize="9" fontFamily="monospace" fill="currentColor">score ± 1 SEM</text>
  </svg>
);

/** Faint grid behind the hero. */
const GRID: React.CSSProperties = {
  backgroundImage:
    'linear-gradient(to right, rgba(100,116,139,0.13) 1px, transparent 1px), linear-gradient(to bottom, rgba(100,116,139,0.13) 1px, transparent 1px)',
  backgroundSize: '32px 32px',
  maskImage: 'linear-gradient(to bottom, black 40%, transparent)',
};

const cta = 'group inline-flex items-center h-12 px-6 rounded-xl bg-blue-500 hover:bg-blue-400 text-slate-900 font-semibold active:scale-[0.97] transition';

/** Public page for the Psychometricians Licensure Exam reviewer (/psychometrician). */
export const PsychometricianLanding: React.FC = () => {
  const { plans, offer } = usePublicPlans();
  const features = usePublicFeatures() as unknown as Record<string, boolean | undefined>;
  const open = Boolean(features.psychometrician);
  const reduce = useReducedMotion();

  usePageTitle(open ? 'Psychometrician (PmLE) reviewer | Lakbai AI by ODC' : 'Psychometrician (PmLE) reviewer: join the waitlist | Lakbai AI by ODC');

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
            Psychometricians Licensure Exam (PmLE) · {open ? 'Now open' : 'Coming soon'}
          </motion.p>
          <h1 className="font-display font-bold text-[2.35rem] leading-[1.08] sm:text-5xl md:text-6xl md:leading-[1.05] tracking-tight text-slate-900 dark:text-slate-50">
            <WordRise text="Psychometrician review, built on the official blueprint" delay={0.14} />
          </h1>
          <motion.p {...enter(0.45)} className="mt-5 text-base sm:text-lg md:text-xl text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl mx-auto">
            Developmental, Abnormal, Industrial-Organizational and Assessment practice with mock boards and an AI study partner.
            {open ? '' : ' We are still building it.'}
          </motion.p>
          <motion.div {...enter(0.58)} className="mt-5 flex flex-wrap justify-center gap-3">
            {open ? (
              <Link to="/signup?license=pmle" className={cta}>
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
            Next exam: {exam} · Filing {filing}
          </motion.p>
        </div>
        <div className="relative mt-10 md:mt-14">
          <DeviceStage
            label="Lakbai AI Psychometrician reviewer: the four subjects on a laptop, a sample mock board result on one phone and a solved standard error problem on another"
            laptop={<DashboardScreen license="Psychometrician (PmLE)" facts={PSYCHOMETRICIAN_FACTS} accuracy={[78, 74, 81, 69]} review={REVIEW_NEXT} />}
            left={<ResultScreen sample={PSYCHOMETRICIAN_SAMPLE} passing={passing} />}
            right={
              <ProblemScreen
                code="PSAS"
                question="A test has a standard deviation of 15 and a reliability of .91. What is its standard error of measurement?"
                figure={<ErrorBand />}
                options={['1.35', '4.5', '9.0', '13.65']}
                answer={1}
                steps={[
                  ['Formula', 'SEM = SD × √(1 − r)'],
                  ['Inside', '1 − .91 = .09'],
                  ['Root', '√.09 = .30'],
                  ['Answer', '15 × .30 = 4.5'],
                ]}
              />
            }
          />
        </div>
      </section>

      <section id="subjects" className="scroll-mt-20 max-w-6xl mx-auto px-4 md:px-6 py-12">
        <SectionHead eyebrow="Psychometricians Licensure Exam" title="Four subjects across two days" tight />
        <Reveal delay={0.08}>
          <p className="mb-6 text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-2xl">
            Items and weights follow the Board of Psychology table of specifications (Resolution No. 02, s. 2023). Times follow the
            September 2026 program; always check PRC&apos;s latest one.
          </p>
        </Reveal>
        <PaperCards facts={PSYCHOMETRICIAN_FACTS} />
      </section>

      <section id="features" className="scroll-mt-20 max-w-6xl mx-auto px-4 md:px-6 py-12">
        <SectionHead eyebrow="What's inside" title="Built for concepts, cases and test statistics" tight />
        {!open && (
          <Reveal delay={0.08}>
            <p className="mb-6 text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-2xl">Items marked Soon are still being written or checked.</p>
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
                To pass under RA 10029 (Sec. 18), you need a <strong>{passing}% weighted average</strong> and{' '}
                <strong>no subject below {minPaper}%</strong>. The mock boards apply both rules, with a separate timer for each subject
                and no answers shown until the subject is done.
              </p>
            </div>
            <ScoreExample sample={PSYCHOMETRICIAN_SAMPLE} />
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
                    <SectionHead eyebrow="Waitlist" title="Join the Psychometrician waitlist" tight />
                    <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                      Leave your details and we&apos;ll email you when the reviewer opens.
                    </p>
                  </div>
                  <PromiseList promises={PROMISES} />
                </div>
                <div className="lg:col-span-7 space-y-5">
                  <WaitlistForm license="pmle" />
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
          Lakbai AI is an independent reviewer and is not affiliated with PRC. Check prc.gov.ph for official announcements.
        </p>
      </section>
    </LandingShell>
  );
};

export default PsychometricianLanding;
