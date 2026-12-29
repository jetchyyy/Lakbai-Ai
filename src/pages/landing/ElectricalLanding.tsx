import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, Bot, Calculator, CalendarCheck, CircuitBoard, Gamepad2, Gift, Layers, ListChecks, MailCheck, ShieldCheck, Sigma, Timer } from 'lucide-react';
import { LandingShell, type ShellNavItem } from '../../components/landing/LandingShell';
import { SectionHead } from '../../components/landing/SectionHead';
import { PricingSection } from '../../components/landing/PricingSection';
import { usePageTitle, usePublicFeatures, usePublicPlans } from '../../components/landing/publicData';
import { Reveal, WordRise } from '../../components/landing/motion';
import { EASE_EXPO } from '../../components/landing/tokens';
import { ELECTRICAL, type ElectricalExam } from '../../components/landing/electrical/electricalFacts';
import { ElectricalDesktop, ElectricalProblem, ElectricalResult } from '../../components/landing/electrical/ElectricalScreens';
import { DeviceStage } from '../../components/landing/engineering/DeviceStage';
import { FaqList, FeatureGrid, PaperCards, PromiseList, ScoreExample, type LandingFeature } from '../../components/landing/engineering/Sections';
import { WaitlistForm } from '../../components/landing/nursing/WaitlistForm';
import { ALL_TRACKS } from '../../lib/tracks';
import { cn } from '../../lib/utils';

const { passing, minPaper } = ALL_TRACKS.ree.mock;

const NAV: ShellNavItem[] = [
  { href: '#papers', label: 'Papers' },
  { href: '#features', label: 'Features' },
  { href: '#mock-boards', label: 'Mock boards' },
  { href: '#pricing', label: 'Pricing' },
  { href: '#waitlist', label: 'Waitlist' },
];

const FORMAT_NOTE = "Hours and weights follow PRC's September 2026 program, and items follow the board's 2024 table of specifications. Always check PRC's latest program.";

const features = (exam: ElectricalExam): LandingFeature[] => [
  {
    icon: CircuitBoard,
    title: exam === 'ree' ? 'Circuits you can read' : 'Diagrams you can read',
    blurb:
      exam === 'ree'
        ? 'Circuits, phasors, single-line diagrams and control blocks drawn sharp on any screen, light or dark.'
        : 'Motor control ladders, circuits and wiring diagrams drawn sharp on any screen, light or dark.',
  },
  { icon: Sigma, title: 'Worked solutions', blurb: 'Formulas typeset properly, with steps that go from given to formula to answer.' },
  { icon: ListChecks, title: 'Practice with explanations', blurb: `Items for ${exam === 'ree' ? 'all three papers' : 'both papers'}, with an explanation after every answer.`, soon: true },
  { icon: Calculator, title: 'Calculator with complex numbers', blurb: 'Trig, logs, powers and phasors inside the app. Keep practising on your PRC-allowed model too.', soon: true },
  { icon: Timer, title: 'Timed mock boards', blurb: `Full ${exam === 'ree' ? 'three-paper' : 'two-paper'} sets that follow the official item count for every topic.`, soon: true },
  { icon: Layers, title: 'Flashcards and glossary', blurb: 'Quick recall for formulas, terms and code rules.', soon: true },
  { icon: CalendarCheck, title: 'Study plan', blurb: 'Turn your exam date and daily goal into a day-by-day plan.' },
  { icon: Gamepad2, title: 'Study games', blurb: 'Short, phone-friendly rounds on concepts, without long computations.' },
  { icon: Bot, title: 'Ody AI study partner', blurb: 'Ask Ody to explain a solution more simply and suggest what to review next.', soon: true },
];

const PROMISES = [
  { icon: MailCheck, text: 'An email when your electrical reviewer opens' },
  { icon: ShieldCheck, text: 'No account required, just your name and email' },
  { icon: Gift, text: 'Free plan to start, and one Pro plan covers every license' },
] as const;

const papersText = (exam: ElectricalExam) => ELECTRICAL[exam].facts.map((p) => `${p.name} (${p.items} items, ${p.hours} hours, ${p.weight}%)`).join('; ');

const START_Q = 'Can I start reviewing now?';
const START_OPEN = 'Yes. Create a free account and pick Electrical Engineer or Master Electrician. Mock Board 1 is free, and Pro opens Boards 2 and 3.';

const FAQ: { q: string; a: string }[] = [
  { q: 'What is the format of the Electrical Engineer exam?', a: `Three papers over two days: ${papersText('ree')}.` },
  { q: 'What is the format of the Master Electrician exam?', a: `Two papers in one day: ${papersText('rme')}.` },
  { q: START_Q, a: 'Not yet. We are still building both reviewers. Join the waitlist and we will email you when yours opens.' },
  { q: 'Can I review for both exams?', a: 'They are separate licenses in the app, and one Pro plan covers both. You can switch your license once every 30 days.' },
  { q: 'Do I still need my own calculator?', a: 'Yes. Bring and practise on a calculator model that PRC allows. The in-app one is for studying.' },
];

/** Faint drafting-paper grid behind the hero. */
const GRID: React.CSSProperties = {
  backgroundImage:
    'linear-gradient(to right, rgba(100,116,139,0.13) 1px, transparent 1px), linear-gradient(to bottom, rgba(100,116,139,0.13) 1px, transparent 1px)',
  backgroundSize: '32px 32px',
  maskImage: 'linear-gradient(to bottom, black 40%, transparent)',
};

const cta = 'group inline-flex items-center h-12 px-6 rounded-xl bg-blue-500 hover:bg-blue-400 text-slate-900 font-semibold active:scale-[0.97] transition';

/** One landing page for both electrical licenses (/electrical, ?exam=rme for Master Electrician). */
export const ElectricalLanding: React.FC = () => {
  const { plans, offer } = usePublicPlans();
  const open = Boolean(usePublicFeatures().electrical);
  const reduce = useReducedMotion();
  const [params, setParams] = useSearchParams();
  const exam: ElectricalExam = params.get('exam') === 'rme' ? 'rme' : 'ree';
  const { name, facts, sample } = ELECTRICAL[exam];

  usePageTitle(open ? 'Electrical reviewers | Lakbai AI by ODC' : 'Electrical reviewers: join the waitlist | Lakbai AI by ODC');

  const enter = (delay: number) => ({
    initial: reduce ? (false as const) : { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay, ease: EASE_EXPO },
  });
  const switcher = (
    <div role="group" aria-label="Choose your exam" className="inline-flex rounded-xl bg-slate-100 p-1 dark:bg-slate-800">
      {(['ree', 'rme'] as const).map((id) => (
        <button
          key={id}
          type="button"
          aria-pressed={exam === id}
          onClick={() => setParams(id === 'rme' ? { exam: 'rme' } : {}, { replace: true, preventScrollReset: true })}
          className={cn(
            'h-11 rounded-lg px-3.5 text-sm font-semibold transition sm:px-5',
            exam === id ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-950 dark:text-slate-50' : 'text-slate-600 dark:text-slate-300',
          )}
        >
          {ELECTRICAL[id].name}
        </button>
      ))}
    </div>
  );

  return (
    <LandingShell nav={open ? NAV.filter((n) => n.href !== '#waitlist') : NAV} offer={offer}>
      <section className="relative max-w-6xl mx-auto px-4 md:px-6 pt-8 md:pt-14 pb-10">
        <div aria-hidden className="pointer-events-none absolute inset-0" style={GRID} />
        <div className="relative text-center max-w-3xl mx-auto">
          <motion.p {...enter(0.08)} className="mb-3 text-[11px] uppercase tracking-[0.14em] font-semibold text-[#b8470a] dark:text-[#ff8a3d]">
            Electrical license exams · {open ? 'Now open' : 'Coming soon'}
          </motion.p>
          <h1 className="font-display font-bold text-[2.35rem] leading-[1.08] sm:text-5xl md:text-6xl md:leading-[1.05] tracking-tight text-slate-900 dark:text-slate-50">
            <WordRise text="Electrical review, one circuit at a time" delay={0.14} />
          </h1>
          <motion.p {...enter(0.45)} className="mt-5 text-base sm:text-lg md:text-xl text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl mx-auto">
            Diagrams, worked solutions and mock boards for the Registered Electrical Engineer and Registered Master Electrician exams, with
            an AI study partner.{open ? '' : ' We are still building it.'}
          </motion.p>
          <motion.div {...enter(0.52)} className="mt-6">
            {switcher}
          </motion.div>
          <motion.div {...enter(0.58)} className="mt-5 flex flex-wrap justify-center gap-3">
            {open ? (
              <Link to={`/signup?license=${exam}`} className={cta}>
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
            label={`Lakbai AI ${name} reviewer: the papers on a laptop, a sample mock board result on one phone and a solved problem with its diagram on another`}
            laptop={<ElectricalDesktop exam={exam} />}
            left={<ElectricalResult exam={exam} />}
            right={<ElectricalProblem exam={exam} />}
          />
        </div>
      </section>

      <section id="papers" className="scroll-mt-20 max-w-6xl mx-auto px-4 md:px-6 py-12">
        <SectionHead eyebrow={`${name} exam`} title={`${facts.length === 2 ? 'Two' : 'Three'} papers, weighted ${facts.map((p) => p.weight).join(' / ')}`} tight />
        <Reveal delay={0.08}>
          <p className="mb-6 text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-2xl">{FORMAT_NOTE}</p>
        </Reveal>
        <PaperCards key={exam} facts={facts} />
      </section>

      <section id="features" className="scroll-mt-20 max-w-6xl mx-auto px-4 md:px-6 py-12">
        <SectionHead eyebrow="What's inside" title={exam === 'ree' ? 'Built for computation, not just recall' : 'Built around the work you do'} tight />
        {!open && (
          <Reveal delay={0.08}>
            <p className="mb-6 text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-2xl">Items marked Soon are still being written or tested.</p>
          </Reveal>
        )}
        <FeatureGrid key={exam} features={features(exam)} open={open} />
      </section>

      <section id="mock-boards" className="scroll-mt-20 max-w-6xl mx-auto px-4 md:px-6 py-12">
        <Reveal from={{ y: 28 }}>
          <div className="grid lg:grid-cols-2 gap-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-6 md:p-10">
            <div>
              <SectionHead eyebrow={open ? 'Mock boards' : 'Mock boards · Soon'} title="Scored the way the exam is" tight />
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                To pass you need a <strong>{passing}% weighted average</strong> and <strong>no paper below {minPaper}%</strong>. The mock boards
                apply both rules, with a separate timer for each paper and no answers shown until the paper is done.
              </p>
            </div>
            <ScoreExample sample={sample} />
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
                    <SectionHead eyebrow="Waitlist" title={`Join the ${name} waitlist`} tight />
                    <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                      Pick your exam, leave your details and we&apos;ll email you when the reviewer opens.
                    </p>
                  </div>
                  <PromiseList promises={PROMISES} />
                </div>
                <div className="lg:col-span-7 space-y-5">
                  {switcher}
                  <WaitlistForm key={exam} license={exam} />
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

export default ElectricalLanding;
