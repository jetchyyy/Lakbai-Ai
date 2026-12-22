import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronDown, Gamepad2, Layers, ListChecks, RotateCcw, Stethoscope, Timer } from 'lucide-react';
import { licenseById } from '../../data/licenses';
import { LandingShell, type ShellNavItem } from '../../components/landing/LandingShell';
import { SectionHead } from '../../components/landing/SectionHead';
import { usePageTitle, usePublicFeatures, usePublicPlans } from '../../components/landing/publicData';
import { Reveal, WordRise } from '../../components/landing/motion';
import { EASE, EASE_EXPO, stagger } from '../../components/landing/tokens';
import { EcgLine } from '../../components/landing/nursing/EcgLine';

const nclex = licenseById('nclex')!;

const NAV: ShellNavItem[] = [
  { href: '#client-needs', label: 'Client Needs' },
  { href: '#faq', label: 'FAQ' },
];

/** The four RN1–RN4 subjects, one per pair of NCSBN Client Needs categories (src/data/subjects.json). */
const CLIENT_NEEDS = [
  { code: 'RN1', name: 'Safe and Effective Care Environment', covers: 'Management of Care · Safety and Infection Control' },
  { code: 'RN2', name: 'Health Promotion and Psychosocial Integrity', covers: 'Health Promotion and Maintenance · Psychosocial Integrity' },
  { code: 'RN3', name: 'Basic Care, Comfort and Pharmacology', covers: 'Basic Care and Comfort · Pharmacological and Parenteral Therapies' },
  { code: 'RN4', name: 'Reduction of Risk and Physiological Adaptation', covers: 'Reduction of Risk Potential · Physiological Adaptation' },
] as const;

const FEATURES = [
  { icon: ListChecks, title: 'Select-all-that-apply practice', blurb: '400 practice items across the four categories, 100 of them select-all-that-apply, each with an explanation.' },
  { icon: Stethoscope, title: 'Next Gen case studies', blurb: '40 unfolding client cases, six items each, in the style of the Next Generation NCLEX.' },
  { icon: Timer, title: 'Timed practice exam', blurb: '85 items in 150 minutes, mixing case studies with standalone items from every category.' },
  { icon: Layers, title: 'Flashcards', blurb: '240 recall cards across the four Client Needs categories.' },
  { icon: RotateCcw, title: 'Mistakes list to re-drill', blurb: 'Missed items are collected for you so you can revisit weak spots until they stick.' },
  { icon: Gamepad2, title: 'Nursing study games', blurb: 'Dosage Drill, Lab Values and Priority Call for short daily sessions.' },
] as const;

const FAQ: { q: string; a: React.ReactNode }[] = [
  { q: 'Is it open now?', a: 'Yes. Sign up free and pick NCLEX-RN as your license.' },
  { q: 'Is the practice exam adaptive like the real NCLEX?', a: 'No. The real NCLEX-RN is computerized adaptive testing. Our practice exam is a fixed 85-item set, and its 65% mark is a readiness target, not an NCSBN passing standard.' },
  { q: 'Does it use US or Philippine practice?', a: 'US practice: US units, RN / LPN / UAP delegation, CDC isolation and The Joint Commission safety goals.' },
  { q: 'Is it free to start?', a: 'Yes, like CEEPA there is a free plan, and one Pro plan covers every license.' },
  {
    q: 'Reviewing for the Philippine NLE instead?',
    a: (
      <>
        Our Nursing Licensure Exam reviewer covers all five PRC papers.{' '}
        <Link to="/nursing" className="font-semibold text-blue-600 dark:text-blue-400 underline underline-offset-2 hover:text-blue-700 dark:hover:text-blue-300">
          Visit Nursing (NLE)
        </Link>
        .
      </>
    ),
  },
];

/** NCLEX-RN landing page (/nclex). Listed on the other landing pages once the `nclex_enabled` flag is on. */
export const NclexLanding: React.FC = () => {
  const { offer } = usePublicPlans();
  const open = Boolean(usePublicFeatures().nclex);
  const reduce = useReducedMotion();
  usePageTitle('NCLEX-RN reviewer | Lakbai AI by ODC');
  const faq = open ? FAQ : FAQ.filter((f) => f.q !== 'Is it open now?');

  return (
    <LandingShell nav={NAV} offer={offer}>
      {/* Hero */}
      <section className="relative max-w-6xl mx-auto px-4 md:px-6 pt-8 md:pt-14 pb-12">
        <div className="grid lg:grid-cols-[1.15fr_0.85fr] gap-8 lg:gap-12 items-center">
          <div className="text-center lg:text-left">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1, ease: EASE_EXPO }}
              className="mb-3 text-[11px] uppercase tracking-[0.14em] font-semibold text-blue-600 dark:text-blue-400"
            >
              Nursing · {nclex.exam} · {open ? 'Now open' : 'Coming soon'}
            </motion.p>
            <h1 className="font-display font-bold text-[2.35rem] leading-[1.08] sm:text-5xl md:text-6xl md:leading-[1.05] tracking-tight text-slate-900 dark:text-slate-50">
              <WordRise text="Your next license: the NCLEX-RN." delay={0.18} />
            </h1>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.5, ease: EASE_EXPO }}
              className="mt-5 text-base sm:text-lg md:text-xl text-slate-600 dark:text-slate-300 leading-relaxed max-w-xl mx-auto lg:mx-0"
            >
              {open
                ? 'Select-all-that-apply practice, Next Gen case studies, flashcards and a timed practice exam, on your phone. Free to start.'
                : 'An NCLEX-RN reviewer built on the NCSBN Client Needs categories is on the way.'}
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.62, ease: EASE_EXPO }}
              className="mt-7 flex flex-wrap justify-center lg:justify-start gap-3"
            >
              {open && (
                <a
                  href="/signup?license=nclex"
                  className="group inline-flex items-center h-12 px-6 rounded-xl bg-blue-500 hover:bg-blue-400 text-slate-900 font-semibold active:scale-[0.97] transition"
                >
                  Start free
                  <ArrowRight className="w-4 h-4 ml-2 transition-transform duration-200 group-hover:translate-x-1" />
                </a>
              )}
              <a
                href="#client-needs"
                className="inline-flex items-center h-12 px-5 rounded-xl text-slate-800 dark:text-warm-white font-semibold ring-1 ring-slate-200 dark:ring-slate-700 hover:bg-slate-100 dark:hover:bg-white/10 active:scale-[0.97] transition"
              >
                See the Client Needs categories
              </a>
            </motion.div>
          </div>

          {/* Exam at a glance */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.15, ease: EASE_EXPO }}
            className="relative mx-auto w-full max-w-[420px]"
          >
            <div aria-hidden className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[320px] h-[320px] rounded-full bg-blue-500/20 dark:bg-blue-500/15 blur-3xl" />
            <div aria-hidden className="absolute inset-x-0 top-1/2 opacity-50">
              <EcgLine className="text-blue-500" />
            </div>
            <motion.div
              animate={reduce ? undefined : { y: [0, -8, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              className="relative rounded-3xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-6 shadow-xl"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-500 dark:text-slate-400">Practice exam</p>
              <p className="mt-1 font-display font-bold text-2xl text-slate-900 dark:text-slate-50">85 items · 150 minutes</p>
              <ul className="mt-5 space-y-3 text-sm">
                {[
                  ['Next Gen case studies', '3 × 6 items'],
                  ['Standalone items', 'All four categories'],
                  ['Select-all-that-apply', 'Included'],
                  ['Readiness target', '65%'],
                ].map(([k, v]) => (
                  <li key={k} className="flex items-center justify-between gap-3 border-t border-slate-100 dark:border-slate-800 pt-3">
                    <span className="text-slate-600 dark:text-slate-300">{k}</span>
                    <span className="font-semibold text-slate-900 dark:text-slate-50 text-right">{v}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Client Needs */}
      <section id="client-needs" className="scroll-mt-20 max-w-6xl mx-auto px-4 md:px-6 py-12">
        <SectionHead eyebrow="The test plan" title="Built around the NCSBN Client Needs" tight />
        <Reveal delay={0.08}>
          <p className="mb-6 text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-2xl">
            The NCLEX-RN test plan sorts every item by client need. Our reviewer groups them into four subjects.
          </p>
        </Reveal>
        <div className="grid sm:grid-cols-2 gap-4">
          {CLIENT_NEEDS.map((c, i) => (
            <Reveal key={c.code} as="article" delay={stagger(i, 0.07)} from={{ y: 36, scale: 0.96 }}>
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ duration: 0.22, ease: EASE }}
                className="h-full flex flex-col justify-between rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-6 hover:border-blue-200 dark:hover:border-blue-900 transition-colors"
              >
                <div>
                  <span className="font-display font-extrabold text-2xl text-blue-600 dark:text-blue-400 tracking-tight">{c.code}</span>
                  <h3 className="mt-2 font-display font-semibold text-slate-900 dark:text-slate-50 leading-snug">{c.name}</h3>
                </div>
                <p className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 text-xs font-medium text-slate-500 dark:text-slate-400">{c.covers}</p>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="max-w-6xl mx-auto px-4 md:px-6 py-12">
        <SectionHead eyebrow="Features" title="What you'll get" tight />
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
                    <h3 className="font-display font-semibold text-slate-900 dark:text-slate-50">{feature.title}</h3>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">{feature.blurb}</p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="scroll-mt-20 max-w-6xl mx-auto px-4 md:px-6 pt-12 pb-16">
        <SectionHead eyebrow="FAQ" title="Questions & answers" />
        <div className="max-w-3xl space-y-3">
          {faq.map((f, i) => (
            <Reveal key={f.q} delay={0.04 * (i + 1)}>
              <details className="group rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 open:border-blue-200 dark:open:border-blue-900 transition-colors">
                <summary className="flex items-center justify-between gap-4 cursor-pointer list-none px-5 py-4 min-h-[52px] font-display font-semibold text-slate-900 dark:text-slate-50 select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-2xl [&::-webkit-details-marker]:hidden">
                  <span>{f.q}</span>
                  <ChevronDown className="w-5 h-5 shrink-0 text-slate-400 transition-transform duration-200 group-open:rotate-180" aria-hidden="true" />
                </summary>
                <p className="px-5 pb-5 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">{f.a}</p>
              </details>
            </Reveal>
          ))}
        </div>
        <p className="mt-8 max-w-3xl text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
          NCLEX®, NCLEX-RN® and Next Generation NCLEX® are registered trademarks of the National Council of State Boards of Nursing, Inc. (NCSBN). Lakbai AI is an independent study aid and is not affiliated with or endorsed by NCSBN.
        </p>
      </section>
    </LandingShell>
  );
};

export default NclexLanding;
