import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ChevronDown,
  Flame,
  Gamepad2,
  Layers,
  ListChecks,
  Quote,
  MailCheck,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Timer,
} from 'lucide-react';
import { licenseById, NLE_PAPERS } from '../../data/licenses';
import { LandingShell, type ShellNavItem } from '../../components/landing/LandingShell';
import { SectionHead } from '../../components/landing/SectionHead';
import { usePageTitle, usePublicFeatures, usePublicPlans, useTestimonials } from '../../components/landing/publicData';
import { Reveal, WordRise } from '../../components/landing/motion';
import { EASE, EASE_EXPO, stagger } from '../../components/landing/tokens';
import { EcgLine } from '../../components/landing/nursing/EcgLine';
import { IPhoneDuoWide } from '../../components/landing/IPhoneDuo';
import { NurseWide } from '../../components/landing/nursing/NursingScreens';
import { NursingShowcase } from '../../components/landing/nursing/NursingShowcase';
import { WaitlistForm } from '../../components/landing/nursing/WaitlistForm';

const nursing = licenseById('nursing')!;

const NAV: ShellNavItem[] = [
  { href: '#papers', label: 'Papers' },
  { href: '#waitlist', label: 'Waitlist' },
  { href: '#faq', label: 'FAQ' },
];

const PLANNED_FEATURES = [
  {
    icon: ListChecks,
    title: 'Board-style practice by paper',
    blurb: 'Drill questions organized across NP I to NP V, with clear explanations after every item.',
  },
  {
    icon: Layers,
    title: 'Flashcards',
    blurb: 'Bite-sized recall cards for nursing concepts, clinical priorities, and high-yield terms.',
  },
  {
    icon: Timer,
    title: 'Timed mock board exams',
    blurb: 'Timed practice sets modeled on the structure of the PRC Nursing Licensure Exam.',
  },
  {
    icon: RotateCcw,
    title: 'Mistakes list to re-drill',
    blurb: 'Missed questions collected automatically so you can revisit weak spots until they stick.',
  },
  {
    icon: Gamepad2,
    title: 'Study games',
    blurb: 'Short, phone-friendly review games to keep daily sessions light and engaging.',
  },
  {
    icon: Flame,
    title: 'Streaks and ranks',
    blurb: 'Daily streaks and milestone ranks designed to help you stay consistent through review season.',
  },
] as const;

const WAITLIST_PROMISES = [
  { icon: MailCheck, text: 'First notice by email when the Nursing reviewer opens' },
  { icon: ShieldCheck, text: 'No account required — just your name and email' },
  { icon: Sparkles, text: 'Free plan to start, just like CEEPA' },
] as const;

/** Nursing (NLE) waitlist landing page (/nursing). */
export const NursingLanding: React.FC = () => {
  const { offer } = usePublicPlans();
  // Once admins open Nursing to everyone, this page invites sign-ups instead of waitlist joins.
  const open = usePublicFeatures().nursing;
  const testimonials = useTestimonials('nle');
  const reduce = useReducedMotion();
  // Open iPhone Duo width: fits a 390px phone screen, larger from tablet up.
  const [duoW, setDuoW] = useState(() => (typeof window !== 'undefined' && window.innerWidth >= 768 ? 520 : 340));
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)');
    const on = () => setDuoW(mq.matches ? 520 : 340);
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  const nav = [
    ...(open ? NAV.filter((n) => n.href !== '#waitlist') : NAV).filter((n) => n.href !== '#faq'),
    ...(testimonials.length ? [{ href: '#feedback', label: 'Feedback' }] : []),
    { href: '#faq', label: 'FAQ' },
  ];
  usePageTitle(open ? 'Nursing (NLE) reviewer | Lakbai AI by ODC' : 'Nursing (NLE) reviewer: join the waitlist | Lakbai AI by ODC');

  return (
    <LandingShell nav={nav} offer={offer}>
      {/* 1. Hero */}
      <section className="relative max-w-6xl mx-auto px-4 md:px-6 pt-8 md:pt-14 pb-12">
        <div className="grid lg:grid-cols-[1.15fr_0.85fr] gap-8 lg:gap-12 items-center">
          {/* Copy */}
          <div className="text-center lg:text-left">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1, ease: EASE_EXPO }}
              className="mb-3 text-[11px] uppercase tracking-[0.14em] font-semibold text-blue-600 dark:text-blue-400"
            >
              {nursing.brand} · {nursing.exam} · {open ? 'Now open' : 'Coming soon'}
            </motion.p>

            <h1 className="font-display font-bold text-[2.35rem] leading-[1.08] sm:text-5xl md:text-6xl md:leading-[1.05] tracking-tight text-slate-900 dark:text-slate-50">
              <WordRise text="Future RNs, this one's for you." delay={0.18} />
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.5, ease: EASE_EXPO }}
              className="mt-5 text-base sm:text-lg md:text-xl text-slate-600 dark:text-slate-300 leading-relaxed max-w-xl mx-auto lg:mx-0"
            >
              {open ? (
                <>A {nursing.exam} reviewer with board-style practice, flashcards, mock boards and study games, on your phone. Free to start.</>
              ) : (
                <>
                  A {nursing.exam} reviewer is on the way: board-style practice and study games, on your phone. Join the
                  waitlist and we&apos;ll tell you first when it opens.
                </>
              )}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.62, ease: EASE_EXPO }}
              className="mt-7 flex flex-wrap justify-center lg:justify-start gap-3"
            >
              <a
                href={open ? '/signup?license=nle' : '#waitlist'}
                className="group inline-flex items-center h-12 px-6 rounded-xl bg-blue-500 hover:bg-blue-400 text-slate-900 font-semibold active:scale-[0.97] transition"
              >
                {open ? 'Start free' : 'Join the waitlist'}
                <ArrowRight className="w-4 h-4 ml-2 transition-transform duration-200 group-hover:translate-x-1" />
              </a>
              <a
                href="#papers"
                className="inline-flex items-center h-12 px-5 rounded-xl text-slate-800 dark:text-warm-white font-semibold ring-1 ring-slate-200 dark:ring-slate-700 hover:bg-slate-100 dark:hover:bg-white/10 active:scale-[0.97] transition"
              >
                See the 5 {nursing.short} papers
              </a>
            </motion.div>
          </div>

          {/* iPhone Duo held sideways, inner display open as one wide screen (like Apple's product shots) */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.15, ease: EASE_EXPO }}
            className="relative mx-auto flex w-full max-w-[520px] flex-col items-center"
            role="img"
            aria-label="The Nursing reviewer on a foldable phone held sideways: an NLE situational question with its explanation and progress by paper"
          >
            <div aria-hidden className="absolute left-1/2 top-[45%] -translate-x-1/2 -translate-y-1/2 w-[340px] h-[340px] md:w-[460px] md:h-[460px] rounded-full bg-blue-500/20 dark:bg-blue-500/15 blur-3xl" />
            <div aria-hidden className="absolute inset-x-0 top-[44%] opacity-60">
              <EcgLine className="text-blue-500" />
            </div>
            <motion.div
              className="relative"
              animate={reduce ? undefined : { y: [0, -10, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            >
              <IPhoneDuoWide width={duoW} screen={<NurseWide />} />
            </motion.div>
            <span className="relative mt-6 whitespace-nowrap rounded-full bg-navy px-4 py-2 text-[13px] font-bold text-warm-white shadow-lg dark:ring-1 dark:ring-white/10">
              {open ? '✓ Now open' : 'Preview · Coming soon'}
            </span>
          </motion.div>
        </div>
      </section>

      {/* Inside the app: phone screenshots marquee (like the CEEPA page) */}
      <section className="py-10">
        <div className="max-w-6xl mx-auto px-4 md:px-6 mb-6">
          <SectionHead eyebrow={open ? 'Inside the app' : 'A look inside'} title="Everything you need for the NLE, in one app" />
          {!open && (
            <p className="-mt-4 text-sm text-slate-500 dark:text-slate-400">A preview of the Nursing reviewer we&rsquo;re building. Sample screens.</p>
          )}
        </div>
        <NursingShowcase />
      </section>

      {/* 2. Five NLE papers */}
      <section id="papers" className="scroll-mt-20 max-w-6xl mx-auto px-4 md:px-6 py-12">
        <SectionHead eyebrow={open ? 'The papers' : 'In development'} title="Built around the five NLE papers" tight />

        <Reveal delay={0.08}>
          <p className="mb-6 text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-2xl">
            {open ? (
              <>Each paper on the board exam has 100 items. Our {nursing.short} reviewer covers all five official PRC papers, with mock boards that follow the PRC table of specifications.</>
            ) : (
              <>Each paper on the board exam has 100 items. We are organizing our upcoming {nursing.short} reviewer around all five official PRC papers.</>
            )}
          </p>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {NLE_PAPERS.map((paper, i) => (
            <Reveal key={paper.code} as="article" delay={stagger(i, 0.07)} from={{ y: 36, scale: 0.96 }}>
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ duration: 0.22, ease: EASE }}
                className="h-full flex flex-col justify-between rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-6 hover:border-blue-200 dark:hover:border-blue-900 transition-colors"
              >
                <div>
                  <div className="flex items-baseline justify-between gap-2 mb-2.5">
                    <span className="font-display font-extrabold text-2xl text-blue-600 dark:text-blue-400 tracking-tight">
                      {paper.code}
                    </span>
                    <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 tabular-nums">
                      100 items on exam
                    </span>
                  </div>
                  <h3 className="font-display font-semibold text-slate-900 dark:text-slate-50 leading-snug">
                    {paper.name}
                  </h3>
                </div>
                <p className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 text-xs font-medium text-slate-500 dark:text-slate-400">
                  {open ? 'Practice, flashcards and mock boards' : 'Planned track · In development'}
                </p>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 3. Planned features */}
      <section className="max-w-6xl mx-auto px-4 md:px-6 py-12">
        <SectionHead eyebrow={open ? 'Features' : 'Planned features'} title="What you'll get" tight />
        <Reveal delay={0.08}>
          <p className="mb-6 text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-2xl">
            {open
              ? <>Everything in the {nursing.brand} reviewer, with the same phone-first experience as CEEPA.</>
              : <>These tools are planned for the {nursing.brand} reviewer as we build it, following the same phone-first experience as CEEPA.</>}
          </p>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {PLANNED_FEATURES.map((feature, i) => {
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

      {/* 4. Waitlist form (until Nursing opens to everyone) */}
      {!open && (
      <section id="waitlist" className="scroll-mt-20 max-w-6xl mx-auto px-4 md:px-6 py-12">
        <Reveal from={{ y: 28 }}>
          <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-6 md:p-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-5 space-y-5">
                <div>
                  <SectionHead eyebrow="Waitlist" title="Join the Nursing waitlist" tight />
                  <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                    Leave your details and we&apos;ll send you an email as soon as the {nursing.short} reviewer opens.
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
                <WaitlistForm />
              </div>
            </div>
          </div>
        </Reveal>
      </section>
      )}

      {/* Testimonials from NLE reviewees (admin dashboard > Feedback) */}
      {testimonials.length > 0 && (
        <section id="feedback" className="scroll-mt-20 max-w-6xl mx-auto px-4 md:px-6 py-12">
          <SectionHead eyebrow="Feedback" title="From reviewees" />
          <div className="grid md:grid-cols-3 gap-4">
            {testimonials.map((t, i) => (
              <Reveal as="figure" key={i} delay={stagger(i, 0.1)} from={{ y: 50, rotate: i % 2 ? 3 : -3 }} duration={0.9}>
                <motion.div
                  whileHover={reduce ? undefined : { y: -4, rotate: i % 2 ? 0.6 : -0.6 }}
                  className="h-full flex flex-col rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-6"
                >
                  <Quote className="w-7 h-7 text-blue-500 mb-3" aria-hidden />
                  <blockquote className="text-lg font-medium text-slate-800 dark:text-slate-100 leading-snug flex-1">{t.quote}</blockquote>
                  <figcaption className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800">
                    <p className="font-semibold text-sm text-slate-900 dark:text-slate-50">{t.name}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{t.role}</p>
                  </figcaption>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </section>
      )}

      {/* 5. FAQ */}
      <section id="faq" className="scroll-mt-20 max-w-6xl mx-auto px-4 md:px-6 pt-12 pb-16">
        <SectionHead eyebrow="FAQ" title="Questions & answers" />

        <div className="max-w-3xl space-y-3">
          <Reveal delay={0.04}>
            <details className="group rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 open:border-blue-200 dark:open:border-blue-900 transition-colors">
              <summary className="flex items-center justify-between gap-4 cursor-pointer list-none px-5 py-4 min-h-[52px] font-display font-semibold text-slate-900 dark:text-slate-50 select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-2xl [&::-webkit-details-marker]:hidden">
                <span>{open ? 'Is it open now?' : 'When will it open?'}</span>
                <ChevronDown
                  className="w-5 h-5 shrink-0 text-slate-400 transition-transform duration-200 group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <p className="px-5 pb-5 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                {open ? 'Yes. Sign up free and pick Nursing (NLE) as your license.' : 'No date yet. Waitlist members hear first, by email.'}
              </p>
            </details>
          </Reveal>

          <Reveal delay={0.08}>
            <details className="group rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 open:border-blue-200 dark:open:border-blue-900 transition-colors">
              <summary className="flex items-center justify-between gap-4 cursor-pointer list-none px-5 py-4 min-h-[52px] font-display font-semibold text-slate-900 dark:text-slate-50 select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-2xl [&::-webkit-details-marker]:hidden">
                <span>Will it be free to start?</span>
                <ChevronDown
                  className="w-5 h-5 shrink-0 text-slate-400 transition-transform duration-200 group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <p className="px-5 pb-5 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                {open
                  ? 'Yes, like CEEPA there is a free plan, and one Pro plan covers every license.'
                  : 'Yes, like CEEPA there will be a free plan, and one Pro plan covers every license.'}
              </p>
            </details>
          </Reveal>

          {!open && (
          <Reveal delay={0.12}>
            <details className="group rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 open:border-blue-200 dark:open:border-blue-900 transition-colors">
              <summary className="flex items-center justify-between gap-4 cursor-pointer list-none px-5 py-4 min-h-[52px] font-display font-semibold text-slate-900 dark:text-slate-50 select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-2xl [&::-webkit-details-marker]:hidden">
                <span>Do I need an account to join?</span>
                <ChevronDown
                  className="w-5 h-5 shrink-0 text-slate-400 transition-transform duration-200 group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <p className="px-5 pb-5 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                No, just your name and email.
              </p>
            </details>
          </Reveal>
          )}

          <Reveal delay={0.16}>
            <details className="group rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 open:border-blue-200 dark:open:border-blue-900 transition-colors">
              <summary className="flex items-center justify-between gap-4 cursor-pointer list-none px-5 py-4 min-h-[52px] font-display font-semibold text-slate-900 dark:text-slate-50 select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-2xl [&::-webkit-details-marker]:hidden">
                <span>Reviewing for the CPALE instead?</span>
                <ChevronDown
                  className="w-5 h-5 shrink-0 text-slate-400 transition-transform duration-200 group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <p className="px-5 pb-5 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                Our CPA Licensure Exam reviewer is already live.{' '}
                <Link
                  to="/cpa"
                  className="font-semibold text-blue-600 dark:text-blue-400 underline underline-offset-2 hover:text-blue-700 dark:hover:text-blue-300"
                >
                  Visit CEEPA (/cpa)
                </Link>
                .
              </p>
            </details>
          </Reveal>
        </div>
      </section>
    </LandingShell>
  );
};

export default NursingLanding;
