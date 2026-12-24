import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Bot,
  Calculator,
  CalendarCheck,
  ChevronDown,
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
import { EASE, EASE_EXPO, stagger } from '../../components/landing/tokens';
import { CivilDeviceStage } from '../../components/landing/civil/CivilDeviceStage';
import {
  CIVIL_PAPER_FACTS,
  SAMPLE_AVERAGE,
  SAMPLE_RESULT,
} from '../../components/landing/civil/CivilScreens';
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

const FEATURES: { icon: typeof Sigma; title: string; blurb: string; soon?: boolean }[] = [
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

const FAQ_ITEMS: { q: string; a: React.ReactNode }[] = [
  {
    q: 'What is the format of the Civil Engineering license exam?',
    a: `Three papers: ${CIVIL_PAPER_FACTS.map((p) => `${p.name} (${p.items} items, ${p.hours} hours, ${p.weight}%)`).join('; ')}. Passing takes a ${passing}% weighted average with no paper below ${minPaper}%. ${FORMAT_NOTE}`,
  },
  {
    q: 'Can I start reviewing now?',
    a: 'Not yet. We are still building the Civil Engineering reviewer. Join the waitlist and we will email you when it opens.',
  },
  {
    q: 'Which exam is it being built for?',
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

const ACCENT = 'text-[#b8470a] dark:text-[#ff8a3d]';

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
          <CivilDeviceStage />
        </div>
      </section>

      {/* 2. The three papers */}
      <section id="papers" className="scroll-mt-20 max-w-6xl mx-auto px-4 md:px-6 py-12">
        <SectionHead eyebrow="The exam" title="Three papers, weighted 35 / 35 / 30" tight />
        <Reveal delay={0.08}>
          <p className="mb-6 text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-2xl">{FORMAT_NOTE}</p>
        </Reveal>

        {/* Weight bar, drawn to scale */}
        <div aria-hidden className="mb-4 flex gap-1">
          {CIVIL_PAPER_FACTS.map((p) => (
            <div key={p.code} style={{ flexGrow: p.weight, flexBasis: 0 }}>
              <div className="h-2 rounded-full bg-[#ff8a3d]" />
              <p className="mt-1.5 font-mono text-xs font-semibold text-slate-500 dark:text-slate-400">
                {p.code} {p.weight}%
              </p>
            </div>
          ))}
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          {CIVIL_PAPER_FACTS.map((p, i) => (
            <Reveal key={p.code} as="article" delay={stagger(i, 0.08)} from={{ y: 36, scale: 0.96 }}>
              <div className="h-full flex flex-col rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-6">
                <p className={`font-mono text-sm font-bold ${ACCENT}`}>
                  {p.code} · {p.when}
                </p>
                <h3 className="mt-2 flex-1 font-display font-bold text-lg leading-snug text-slate-900 dark:text-slate-50">
                  {p.name}
                </h3>
                <dl className="mt-5 grid grid-cols-3 border-t border-slate-100 dark:border-slate-800 pt-4">
                  {[
                    ['Items', p.items],
                    ['Hours', p.hours],
                    ['Weight', `${p.weight}%`],
                  ].map(([label, value]) => (
                    <div key={label}>
                      <dt className="text-xs text-slate-500 dark:text-slate-400">{label}</dt>
                      <dd className="font-display font-bold text-2xl tabular-nums text-slate-900 dark:text-slate-50">
                        {value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 3. What's inside */}
      <section id="features" className="scroll-mt-20 max-w-6xl mx-auto px-4 md:px-6 py-12">
        <SectionHead eyebrow="What's inside" title="Built for computation, not just recall" tight />
        <Reveal delay={0.08}>
          <p className="mb-6 text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-2xl">
            Items marked Soon are in testing and will open with the Civil Engineering track.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {FEATURES.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <Reveal key={feature.title} delay={stagger(i)} from={{ y: 32, scale: 0.96 }}>
                <div className="h-full flex items-start gap-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-5">
                  <div className="w-12 h-12 shrink-0 rounded-xl bg-blue-50 dark:bg-blue-950/40 flex items-center justify-center">
                    <Icon className="w-6 h-6 text-blue-600 dark:text-blue-400" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-display font-semibold text-slate-900 dark:text-slate-50">
                      {feature.title}
                      {feature.soon && (
                        <span className="ml-2 inline-block rounded-full bg-amber-50 px-2 py-0.5 align-middle text-[11px] font-bold uppercase tracking-wide text-amber-700 dark:bg-amber-500/15 dark:text-amber-300">
                          Soon
                        </span>
                      )}
                    </h3>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">{feature.blurb}</p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* 4. Mock boards and the passing rule */}
      <section id="mock-boards" className="scroll-mt-20 max-w-6xl mx-auto px-4 md:px-6 py-12">
        <Reveal from={{ y: 28 }}>
          <div className="grid lg:grid-cols-2 gap-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-6 md:p-10">
            <div>
              <SectionHead eyebrow="Mock boards · Soon" title="Scored the way the exam is" tight />
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                To pass you need a <strong>{passing}% weighted average</strong> and{' '}
                <strong>no paper below {minPaper}%</strong>. The mock boards will apply both rules, with a separate
                timer for each paper and no answers shown until the paper is done.
              </p>
              <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">{FORMAT_NOTE}</p>
            </div>
            <div className="rounded-2xl bg-slate-50 dark:bg-slate-950 p-4 sm:p-6">
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">Example scores, not a prediction</p>
              <table className="mt-2 w-full text-sm tabular-nums text-slate-700 dark:text-slate-200">
                <thead>
                  <tr className="text-left text-xs text-slate-500 dark:text-slate-400">
                    <th className="py-2 font-semibold">Paper</th>
                    <th className="py-2 font-semibold">Score</th>
                    <th className="py-2 font-semibold">Weight</th>
                    <th className="py-2 text-right font-semibold">Points</th>
                  </tr>
                </thead>
                <tbody>
                  {SAMPLE_RESULT.map((p) => (
                    <tr key={p.code} className="border-t border-slate-200 dark:border-slate-800">
                      <td className="py-2 font-mono font-bold">{p.code}</td>
                      <td className="py-2">{p.score.toFixed(0)}%</td>
                      <td className="py-2">{p.weight}%</td>
                      <td className="py-2 text-right">{p.points.toFixed(1)}</td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr className="border-t-2 border-slate-300 dark:border-slate-700 font-bold text-slate-900 dark:text-slate-50">
                    <td colSpan={3} className="py-2">
                      Weighted average
                    </td>
                    <td className="py-2 text-right">{SAMPLE_AVERAGE.toFixed(1)}%</td>
                  </tr>
                </tfoot>
              </table>
            </div>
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

                  <ul className="space-y-3">
                    {WAITLIST_PROMISES.map(({ icon: Icon, text }) => (
                      <li key={text} className="flex items-start gap-3 text-sm text-slate-700 dark:text-slate-200">
                        <span className="w-8 h-8 rounded-lg bg-blue-50 dark:bg-blue-950/40 flex items-center justify-center shrink-0">
                          <Icon className="w-4 h-4 text-blue-600 dark:text-blue-400" aria-hidden="true" />
                        </span>
                        <span className="pt-1 leading-snug">{text}</span>
                      </li>
                    ))}
                  </ul>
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

        <div className="max-w-3xl space-y-3">
          {FAQ_ITEMS.map((item, i) => (
            <Reveal key={item.q} delay={0.04 * (i + 1)}>
              <details className="group rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 open:border-blue-200 dark:open:border-blue-900 transition-colors">
                <summary className="flex items-center justify-between gap-4 cursor-pointer list-none px-5 py-4 min-h-[52px] font-display font-semibold text-slate-900 dark:text-slate-50 select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-2xl [&::-webkit-details-marker]:hidden">
                  <span>{item.q}</span>
                  <ChevronDown
                    className="w-5 h-5 shrink-0 text-slate-400 transition-transform duration-200 group-open:rotate-180"
                    aria-hidden="true"
                  />
                </summary>
                <p className="px-5 pb-5 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                  {item.a}
                </p>
              </details>
            </Reveal>
          ))}
        </div>
      </section>
    </LandingShell>
  );
};

export default CivilLanding;
