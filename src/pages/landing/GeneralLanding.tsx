import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Brain,
  MessageCircle,
  MessageCircleQuestion,
  ShieldCheck,
  Sparkles,
  Target,
  Check,
  Compass,
  Flame,
  Gamepad2,
  Layers,
  ListChecks,
  Quote,
  RotateCcw,
  Smartphone,
  Timer,
  Trophy,
} from 'lucide-react';
import { visibleLicenses, isLicenseOpen, licenseCopy } from '../../data/licenses';
import type { Features } from '../../shared/sync-keys';
import { SITE_GAMES, SITE_STATS } from '../../data/siteStats';
import { APP_NAME } from '../../lib/brand';
import { cn } from '../../lib/utils';
import { Laurel, MeanderField } from '../../components/common/Greek';
import { LandingShell } from '../../components/landing/LandingShell';
import { CountUp, Reveal, WordRise } from '../../components/landing/motion';
import { DeviceStage } from '../../components/landing/general/DeviceStage';
import { AiStage } from '../../components/landing/general/AiStage';
import { PricingSection } from '../../components/landing/PricingSection';
import { usePageTitle, usePublicFeatures, usePublicPlans, useTestimonials } from '../../components/landing/publicData';
import { SectionHead } from '../../components/landing/SectionHead';
import { EASE, EASE_EXPO, stagger } from '../../components/landing/tokens';
import { PartnerInquirySection } from '../../components/plans/PartnerInquirySection';

const NAV = [
  { href: '#ai', label: 'AI' },
  { href: '#licenses', label: 'Licenses' },
  { href: '#features', label: 'Features' },
  { href: '#pricing', label: 'Pricing' },
  { href: '#partner', label: 'For schools' },
];

/** Inline highlight in the hero copy (same as the CEEPA hero). */
const HeroChip: React.FC<{ icon: React.ComponentType<{ className?: string }>; children: React.ReactNode }> = ({ icon: Icon, children }) => (
  <span className="inline-flex items-center gap-1.5 align-middle whitespace-nowrap rounded-full bg-blue-50 text-blue-700 dark:bg-blue-500/15 dark:text-blue-300 px-3 py-0.5 leading-normal font-medium">
    <Icon className="w-[0.9em] h-[0.9em]" />
    {children}
  </span>
);

const statsFor = (features: Features): { value: number; label: string; suffix?: string }[] => {
  const shown = visibleLicenses(features);
  const live = shown.filter((l) => isLicenseOpen(l, features)).length;
  const soon = shown.length - live;
  return [
    { value: live, label: live === 1 ? 'License live' : 'Licenses live', suffix: soon ? `+${soon} coming soon` : undefined },
    { value: SITE_STATS.questions, label: 'Practice questions' },
    { value: SITE_STATS.flashcards, label: 'Flashcards' },
    { value: SITE_GAMES.length, label: 'Study games' },
  ];
};

const FOCUS_RING =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-950';

const CARD_FOCUS_RING =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-900';

const CORE_FEATURES = [
  {
    icon: ListChecks,
    title: 'Exam-style questions with explanations',
    desc: 'Practice with items written like the real exam, each with an explanation of the answer and its source.',
  },
  {
    icon: Layers,
    title: 'Flashcards',
    desc: 'Drill key terms, concepts, and rules in quick sessions designed to help important details stick.',
  },
  {
    icon: Timer,
    title: 'Timed mock exams',
    desc: 'Simulate exam-day pacing and stamina with full timed practice tests before the real thing.',
  },
  {
    icon: RotateCcw,
    title: 'Mistakes list to re-drill',
    desc: 'Questions you get wrong go to a mistakes list, so you can come back and re-drill your weak topics.',
  },
  {
    icon: Gamepad2,
    title: `${SITE_GAMES.length} study games`,
    desc: `Turn daily recall into a habit with ${SITE_GAMES.length} quick study games when you want a break from long drills.`,
  },
  {
    icon: Flame,
    title: 'Streaks, ranks and daily rewards',
    desc: 'Stay consistent through review season with study streaks, progression ranks, and daily rewards for showing up.',
  },
] as const;

/**
 * The AI study partner. `soon: true` shows a "Soon" tag; flip it to false when the feature ships.
 */
const AI_FEATURES: { icon: React.ComponentType<{ className?: string }>; title: string; desc: string; soon: boolean }[] = [
  {
    icon: ShieldCheck,
    title: 'Built by AI, checked by the books',
    desc: 'Every question is drafted with AI, then fact-checked against the textbook, law or manual it cites.',
    soon: false,
  },
  {
    icon: Target,
    title: 'Finds your weak spots',
    desc: 'Lakbai AI tracks your accuracy topic by topic and points you to what needs work next.',
    soon: false,
  },
  {
    icon: MessageCircleQuestion,
    title: 'Ask Ody why',
    desc: 'Stuck on an answer? Ask Ody, your AI study partner, to explain it simpler, show the steps or give you a memory tip. Included with Pro.',
    soon: false,
  },
  {
    icon: MessageCircle,
    title: 'Chat with Ody, your coach',
    desc: 'Tell Ody your score and it tells you what to practice next, then builds a day-by-day study plan around your weakest topics. Included with Pro.',
    soon: false,
  },
  {
    icon: Brain,
    title: 'Mock exams that adapt to you',
    desc: 'AI-built mock exams that lean on the topics you miss most, so every sitting counts.',
    soon: true,
  },
];

/** General public landing page (/welcome) for Lakbai AI by ODC across all licenses. */
export const GeneralLanding: React.FC = () => {
  const reduce = useReducedMotion();
  const testimonials = useTestimonials();
  const { plans, offer } = usePublicPlans();
  const features = usePublicFeatures();
  usePageTitle('Lakbai AI by ODC | AI-guided reviewer for Philippine license exams');

  return (
    <LandingShell nav={NAV} offer={offer}>
      {/* Hero: headline, then the laptop and two phones (same language as the CEEPA hero) */}
      <section className="relative max-w-6xl mx-auto px-4 md:px-6 pt-8 md:pt-14 pb-10">
        <div className="text-center max-w-3xl mx-auto">
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.06, ease: EASE_EXPO }}
            className="mb-3 text-[11px] uppercase tracking-[0.14em] font-semibold text-blue-600 dark:text-blue-400"
          >
            {APP_NAME} by ODC · Your AI study partner
          </motion.p>
          <h1 className="font-display font-bold text-[2.5rem] leading-[1.08] md:text-6xl md:leading-[1.05] tracking-tight text-slate-900 dark:text-slate-50">
            <WordRise text="Your journey to become a professional," delay={0.14} />{' '}
            <motion.span
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.45, ease: EASE_EXPO }}
              className="inline-block align-middle -mt-[0.12em] rounded-full bg-slate-900 text-warm-white dark:bg-blue-500 dark:text-slate-900 px-[0.42em] py-[0.08em] text-[0.82em]"
            >
              guided by AI.
            </motion.span>
          </h1>
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6, ease: EASE_EXPO }}
            className="mt-5 text-lg md:text-xl text-slate-500 dark:text-slate-300 leading-[1.9]"
          >
            An <HeroChip icon={Sparkles}>AI study partner</HeroChip> that learns how you review, finds your weak spots and
            tells you what to study next. With <HeroChip icon={ListChecks}>practice questions</HeroChip>,{' '}
            <HeroChip icon={Layers}>flashcards</HeroChip>, <HeroChip icon={Timer}>mock exams</HeroChip> and{' '}
            <HeroChip icon={Gamepad2}>study games</HeroChip> for Philippine license exams, on your phone or laptop.
          </motion.p>
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.72, ease: EASE_EXPO }}
            className="mt-7 flex flex-wrap justify-center gap-3"
          >
            <a
              href="#licenses"
              className={cn(
                'group inline-flex items-center justify-center h-12 px-6 rounded-xl bg-blue-500 hover:bg-blue-400 text-slate-900 font-semibold active:scale-[0.97] transition',
                FOCUS_RING,
              )}
            >
              Pick your license
              <ArrowRight className="w-4 h-4 ml-2 transition-transform duration-200 group-hover:translate-x-1" aria-hidden />
            </a>
            <Link
              to="/signup"
              className={cn(
                'inline-flex items-center justify-center h-12 px-5 rounded-xl text-slate-800 dark:text-warm-white font-semibold ring-1 ring-slate-200 dark:ring-slate-700 hover:bg-slate-100 dark:hover:bg-white/10 active:scale-[0.97] transition',
                FOCUS_RING,
              )}
            >
              Start free
            </Link>
          </motion.div>
        </div>

        <div className="mt-12 md:mt-16">
          <DeviceStage />
        </div>

        {/* Counts */}
        <dl className="relative mt-12 grid grid-cols-2 lg:grid-cols-4 gap-3">
          {statsFor(features).map((st, i) => (
            <motion.div
              key={st.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.9 + i * 0.08, ease: EASE_EXPO }}
              className="rounded-2xl bg-white dark:bg-slate-900 ring-1 ring-slate-100 dark:ring-slate-800 px-5 py-5"
            >
              <dt className="text-[11px] uppercase tracking-[0.12em] text-slate-500 dark:text-slate-400 font-semibold">{st.label}</dt>
              <dd className="font-display font-bold text-3xl md:text-4xl text-slate-900 dark:text-slate-50 mt-1 tabular-nums">
                <CountUp to={st.value} />
                {st.suffix && <span className="text-base md:text-lg font-semibold text-slate-500 dark:text-slate-400 ml-1.5">{st.suffix}</span>}
              </dd>
            </motion.div>
          ))}
        </dl>
      </section>

      {/* AI study partner */}
      <section id="ai" className="scroll-mt-20 max-w-6xl mx-auto px-4 md:px-6 py-12">
        <div className="relative overflow-hidden rounded-3xl bg-navy text-warm-white px-6 py-10 md:p-12">
          <MeanderField className="text-white/[0.04]" />
          <div className="relative">
            <Reveal className="max-w-2xl">
              <p className="mb-2 inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.14em] font-semibold text-blue-400">
                <Sparkles className="w-3.5 h-3.5" aria-hidden /> The AI in {APP_NAME}
              </p>
              <h2 className="font-display font-bold text-3xl md:text-5xl tracking-tight leading-[1.08]">
                Meet your AI study partner.
              </h2>
              <p className="mt-4 text-base md:text-lg text-mist leading-relaxed">
                Reviewer books and question dumps don&rsquo;t know you. {APP_NAME} does. It learns where you slip and
                walks you there, one topic at a time.
              </p>
            </Reveal>
            <div className="mt-10">
              <AiStage />
            </div>

            {/* Short labels under the devices: what each screen is */}
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {AI_FEATURES.filter((f) => !f.soon).map(({ icon: Icon, title }, i) => (
                <Reveal key={title} delay={stagger(i)} from={{ y: 16 }} className="flex items-center gap-3 rounded-2xl bg-white/[0.06] ring-1 ring-white/10 px-4 py-3">
                  <span aria-hidden className="w-9 h-9 shrink-0 rounded-xl bg-blue-500 text-slate-900 flex items-center justify-center">
                    <Icon className="w-[18px] h-[18px]" />
                  </span>
                  <span className="font-display font-semibold text-sm leading-snug">{title}</span>
                </Reveal>
              ))}
            </div>

            <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1.5 text-sm text-mist">
                <p>Ask Ody, chat and study plans are included with Pro.</p>
                {AI_FEATURES.filter((f) => f.soon).map((f) => (
                  <p key={f.title} className="flex items-center gap-2">
                    <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider">Soon</span>
                    {f.title}
                  </p>
                ))}
              </div>
              <Link
                to="/signup"
                className={cn(
                  'group inline-flex shrink-0 items-center justify-center h-12 px-6 rounded-xl bg-blue-500 hover:bg-blue-400 text-slate-900 font-semibold active:scale-[0.97] transition',
                  CARD_FOCUS_RING,
                )}
              >
                Study with AI on your side
                <ArrowRight className="w-4 h-4 ml-2 transition-transform duration-200 group-hover:translate-x-1" aria-hidden />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Licenses */}
      <section id="licenses" className="scroll-mt-20 max-w-6xl mx-auto px-4 md:px-6 py-12">
        <SectionHead eyebrow="Licenses" title="Choose your license" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 items-stretch">
          {visibleLicenses(features).map((license, i) => {
            const isLive = isLicenseOpen(license, features);
            return (
              <Reveal
                key={license.id}
                as="article"
                delay={stagger(i, 0.08)}
                from={{ y: 36, scale: 0.96 }}
                className="h-full"
              >
                <motion.div
                  whileHover={reduce ? undefined : { y: -5 }}
                  transition={{ duration: 0.25, ease: EASE }}
                  className="h-full flex flex-col rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 hover:border-blue-200 dark:hover:border-blue-900 p-6 transition-colors"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                      {license.short}
                    </span>
                    {!isLive && (
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] uppercase tracking-[0.06em] font-bold bg-blue-50 text-blue-700 dark:bg-blue-500/15 dark:text-blue-300">
                        Coming soon
                      </span>
                    )}
                  </div>

                  <h3 className="mt-3 font-display font-bold text-xl text-slate-900 dark:text-slate-50 leading-snug">
                    {license.brand}
                  </h3>
                  <p className="text-sm font-semibold text-blue-600 dark:text-blue-400 mt-0.5">{license.exam}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{license.audience}</p>

                  <p className="mt-3 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{licenseCopy(license, isLive).blurb}</p>

                  <ul className="mt-4 space-y-2 text-sm text-slate-700 dark:text-slate-200 flex-1">
                    {licenseCopy(license, isLive).facts.map((fact) => (
                      <li key={fact} className="flex items-start gap-2.5">
                        <Check
                          className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5"
                          strokeWidth={2.5}
                          aria-hidden
                        />
                        <span>{fact}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800">
                    <Link
                      to={license.path}
                      className={cn(
                        'group w-full inline-flex items-center justify-center h-11 px-4 rounded-xl text-sm font-semibold active:scale-[0.97] transition',
                        isLive
                          ? 'bg-blue-500 hover:bg-blue-400 text-slate-900'
                          : 'border border-slate-200 dark:border-slate-700 hover:border-blue-400 dark:hover:border-blue-500 text-slate-800 dark:text-slate-100',
                        CARD_FOCUS_RING,
                      )}
                    >
                      {isLive ? "See what's inside" : 'Join the waitlist'}
                      <ArrowRight
                        className="w-4 h-4 ml-1.5 transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden
                      />
                    </Link>
                  </div>
                </motion.div>
              </Reveal>
            );
          })}

          {/* Muted card for future tracks */}
          <Reveal
            as="article"
            delay={stagger(visibleLicenses(features).length, 0.08)}
            from={{ y: 36, scale: 0.96 }}
            className="h-full"
          >
            <div className="h-full flex flex-col justify-between rounded-2xl bg-slate-100/70 dark:bg-slate-900/50 border border-dashed border-slate-300 dark:border-slate-700 p-6">
              <div>
                <span
                  aria-hidden
                  className="w-11 h-11 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-center text-slate-500 dark:text-slate-400"
                >
                  <Compass className="w-5 h-5" />
                </span>
                <h3 className="mt-4 font-display font-bold text-xl text-slate-700 dark:text-slate-200 leading-snug">
                  More licenses on the way
                </h3>
                <p className="mt-2 text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                  We are bringing {APP_NAME} to more Philippine licenses over time, from professional board exams to
                  driver&rsquo;s licenses and certifications. New tracks will appear here as they open.
                </p>
              </div>
              <p className="mt-6 pt-4 border-t border-slate-200/80 dark:border-slate-800 text-xs font-medium text-slate-500 dark:text-slate-400">
                One account and one Pro plan work across every live track.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="scroll-mt-20 max-w-6xl mx-auto px-4 md:px-6 py-12">
        <SectionHead eyebrow="Features" title="What every license gets" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 items-stretch">
          {CORE_FEATURES.map(({ icon: Icon, title, desc }, i) => (
            <Reveal
              key={title}
              as="article"
              delay={stagger(i)}
              from={{ y: 32, scale: 0.96 }}
              className="h-full"
            >
              <motion.div
                whileHover={reduce ? undefined : { y: -4 }}
                transition={{ duration: 0.25, ease: EASE }}
                className="h-full flex flex-col rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 hover:border-blue-200 dark:hover:border-blue-900 p-6 transition-colors"
              >
                <span
                  aria-hidden
                  className="w-11 h-11 shrink-0 rounded-xl bg-blue-50 dark:bg-blue-950/40 flex items-center justify-center text-blue-600 dark:text-blue-400"
                >
                  <Icon className="w-5 h-5" />
                </span>
                <h3 className="mt-4 font-display font-semibold text-base text-slate-900 dark:text-slate-50 leading-snug">
                  {title}
                </h3>
                <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{desc}</p>
              </motion.div>
            </Reveal>
          ))}

          {/* Full-width card for browser / home screen access */}
          <Reveal
            as="article"
            delay={stagger(CORE_FEATURES.length)}
            from={{ y: 32, scale: 0.96 }}
            className="sm:col-span-2 lg:col-span-3"
          >
            <motion.div
              whileHover={reduce ? undefined : { y: -4 }}
              transition={{ duration: 0.25, ease: EASE }}
              className="h-full flex flex-col sm:flex-row sm:items-center gap-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 hover:border-blue-200 dark:hover:border-blue-900 p-6 transition-colors"
            >
              <span
                aria-hidden
                className="w-12 h-12 shrink-0 rounded-xl bg-blue-50 dark:bg-blue-950/40 flex items-center justify-center text-blue-600 dark:text-blue-400"
              >
                <Smartphone className="w-6 h-6" />
              </span>
              <div>
                <h3 className="font-display font-semibold text-base text-slate-900 dark:text-slate-50 leading-snug">
                  Works on any phone or laptop, no app store needed
                </h3>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  Study right in your browser on Android, iPhone, or desktop, and add {APP_NAME} to your home screen
                  for quick access without an app store download.
                </p>
              </div>
            </motion.div>
          </Reveal>
        </div>
      </section>

      {/* Brand story band */}
      <section className="max-w-6xl mx-auto px-4 md:px-6 py-12">
        <div className="relative overflow-hidden rounded-3xl bg-navy text-warm-white px-6 py-10 md:p-14">
          <MeanderField className="text-white/[0.04]" />
          <div className="relative flex flex-col md:flex-row md:items-center justify-between gap-8">
            <Reveal className="max-w-2xl">
              <p className="text-[11px] uppercase tracking-[0.14em] font-semibold text-blue-400 mb-2">Our story</p>
              <h2 className="font-display font-bold text-2xl md:text-4xl tracking-tight">Lakbay means journey.</h2>
              <p className="mt-4 text-base md:text-lg text-mist leading-relaxed">
                Earning a Philippine license is every reviewee&rsquo;s odyssey, built on steady daily practice, not
                overnight cramming. {APP_NAME} by ODC pairs that practice with an AI guide that knows where you are
                and where to go next, so you walk into exam day prepared.
              </p>
            </Reveal>
            <Reveal delay={0.12} from={{ y: 20, scale: 0.94 }} className="hidden md:flex shrink-0">
              <Laurel size={108} className="text-blue-400">
                <Compass className="w-9 h-9 text-blue-400" aria-hidden />
              </Laurel>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="scroll-mt-20 max-w-6xl mx-auto px-4 md:px-6 py-12">
        <SectionHead eyebrow="Pricing" title="Start free. Go Pro when you're ready." />
        <p className="-mt-4 mb-6 text-sm text-slate-500 dark:text-slate-400">One Pro plan covers every license.</p>
        <PricingSection plans={plans} />
      </section>

      {/* Schools & councils */}
      <div className="max-w-6xl mx-auto px-4 md:px-6 py-12">
        <Reveal from={{ y: 28 }}>
          <PartnerInquirySection />
        </Reveal>
      </div>

      {/* Testimonials */}
      {testimonials.length > 0 && (
        <section id="feedback" className="scroll-mt-20 max-w-6xl mx-auto px-4 md:px-6 py-12">
          <SectionHead eyebrow="Feedback" title="From reviewees" />
          <div className="grid md:grid-cols-3 gap-4">
            {testimonials.map((t, i) => (
              <Reveal
                as="figure"
                key={i}
                delay={stagger(i, 0.1)}
                from={{ y: 50, rotate: i % 2 ? 3 : -3 }}
                duration={0.9}
              >
                <motion.div
                  whileHover={reduce ? undefined : { y: -4, rotate: i % 2 ? 0.6 : -0.6 }}
                  className="h-full flex flex-col rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-6"
                >
                  <Quote className="w-7 h-7 text-blue-500 mb-3" aria-hidden />
                  <blockquote className="text-lg font-medium text-slate-800 dark:text-slate-100 leading-snug flex-1">
                    {t.quote}
                  </blockquote>
                  <figcaption className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800">
                    <p className="font-semibold text-sm text-slate-900 dark:text-slate-50">{t.name}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {t.exam && !t.role.includes(t.exam) ? `${t.role} · ${t.exam}` : t.role}
                    </p>
                  </figcaption>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </section>
      )}

      {/* Final CTA */}
      <section className="max-w-6xl mx-auto px-4 md:px-6 pt-6 pb-16">
        <Reveal
          from={{ y: 40, scale: 0.92 }}
          duration={0.9}
          className="rounded-3xl bg-blue-500 px-6 py-10 md:p-14 flex flex-col md:flex-row md:items-center justify-between gap-6"
        >
          <div className="flex items-center gap-4 md:gap-6">
            <Laurel size={88} className="text-navy shrink-0">
              <Trophy className="w-8 h-8 text-navy" aria-hidden />
            </Laurel>
            <h2 className="font-display font-bold text-3xl md:text-5xl tracking-tight text-slate-900">
              Start your journey
            </h2>
          </div>
          <Link
            to="/signup"
            className="group inline-flex items-center justify-center h-14 px-7 rounded-xl bg-navy text-warm-white text-lg font-semibold hover:bg-slate-800 active:scale-[0.97] transition shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy focus-visible:ring-offset-2 focus-visible:ring-offset-blue-500"
          >
            <BookOpen className="w-5 h-5 mr-2" aria-hidden />
            Start free
            <ArrowRight
              className="w-5 h-5 ml-2 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden
            />
          </Link>
        </Reveal>
      </section>
    </LandingShell>
  );
};

export default GeneralLanding;
