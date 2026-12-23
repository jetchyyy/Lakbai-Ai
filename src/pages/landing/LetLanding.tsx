import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Bot,
  CalendarCheck,
  ChevronDown,
  Gamepad2,
  Gift,
  GraduationCap,
  Languages,
  Layers,
  ListChecks,
  MailCheck,
  ShieldCheck,
  SlidersHorizontal,
  Timer,
} from 'lucide-react';
import { licenseById } from '../../data/licenses';
import { LandingShell, type ShellNavItem } from '../../components/landing/LandingShell';
import { SectionHead } from '../../components/landing/SectionHead';
import { PricingSection } from '../../components/landing/PricingSection';
import { usePageTitle, usePublicFeatures, usePublicPlans } from '../../components/landing/publicData';
import { Reveal, WordRise } from '../../components/landing/motion';
import { EASE, EASE_EXPO, stagger } from '../../components/landing/tokens';
import { LetDeviceStage } from '../../components/landing/let/LetDeviceStage';
import { WaitlistForm } from '../../components/landing/nursing/WaitlistForm';

const letLicense = licenseById('let')!;

const NAV: ShellNavItem[] = [
  { href: '#whats-inside', label: "What's inside" },
  { href: '#majors', label: 'Majors' },
  { href: '#features', label: 'Features' },
  { href: '#pricing', label: 'Pricing' },
  { href: '#waitlist', label: 'Waitlist' },
  { href: '#faq', label: 'FAQ' },
];

const EXAM_PARTS = [
  {
    code: 'GenEd',
    title: 'General Education',
    weights: 'Elementary 40% · Secondary 20%',
    blurb:
      'English, Filipino, Mathematics, Science, Social Science, ICT and Ethics—with Filipino items written in Filipino.',
  },
  {
    code: 'ProfEd',
    title: 'Professional Education',
    weights: 'Elementary 60% · Secondary 40%',
    blurb:
      'Child and Adolescent Development, Facilitating Learning, Teaching Profession, Assessment and Curriculum.',
  },
  {
    code: 'Major',
    title: 'Specialization',
    weights: 'Secondary 40%',
    blurb:
      'Dedicated practice for every Secondary (BSEd) major. Elementary (BEEd) takers focus on GenEd and ProfEd.',
  },
] as const;

const SECONDARY_MAJORS = [
  'English',
  'Filipino',
  'Mathematics',
  'Science',
  'Social Studies',
  'Values Education',
  'Physical Education',
  'Culture and Arts',
  'TLE: Agri-Fishery Arts',
  'TLE: Home Economics',
  'TLE: Industrial Arts',
  'TLE: ICT',
  'TVTEd',
] as const;

const FEATURES = [
  {
    icon: ListChecks,
    title: 'Practice questions with explanations',
    blurb: 'Board-style items across GenEd, ProfEd and your Secondary major, with clear explanations after every item.',
  },
  {
    icon: Timer,
    title: 'Mock boards scored by the LET rule',
    blurb: 'Timed full sets scored using the PRC rule: at least 75% general average with no test below 50%.',
  },
  {
    icon: Layers,
    title: 'Flashcards',
    blurb: 'Quick recall cards for key theories, laws, terms and teaching principles.',
  },
  {
    icon: SlidersHorizontal,
    title: 'Custom quizzes',
    blurb: 'Build focused drills by subject, topic and length when you want to target a weak area.',
  },
  {
    icon: CalendarCheck,
    title: 'Build-your-own study plan',
    blurb: 'Turn your target exam date and daily goal into a structured day-by-day plan.',
  },
  {
    icon: Gamepad2,
    title: 'Study games',
    blurb: 'Short, phone-friendly review games to keep daily recall light and consistent.',
  },
  {
    icon: Bot,
    title: 'Ody AI study partner',
    blurb: 'Ask Ody to simplify tough rationales, spot weak topics and suggest what to review next.',
  },
] as const;

const WAITLIST_PROMISES = [
  { icon: MailCheck, text: 'First notice by email when the LET reviewer opens' },
  { icon: ShieldCheck, text: 'No account required — just your name and email' },
  { icon: Gift, text: 'Free plan to start, and one Pro plan covers every license' },
] as const;

const FAQ_ITEMS: { q: string; a: React.ReactNode }[] = [
  {
    q: 'What is the format of the LET?',
    a: 'Elementary (BEEd) takers answer General Education (40%) and Professional Education (60%). Secondary (BSEd) takers answer General Education (20%), Professional Education (40%) and their Specialization/Major (40%). Passing requires a 75% general average with no test below 50%.',
  },
  {
    q: 'Which Secondary majors are covered?',
    a: 'All 13 Secondary majors: English, Filipino, Mathematics, Science, Social Studies, Values Education, Physical Education, Culture and Arts, the four TLE areas (Agri-Fishery Arts, Home Economics, Industrial Arts, ICT) and TVTEd. You can switch your major anytime without losing progress.',
  },
  {
    q: 'Are Filipino items written in Filipino?',
    a: 'Yes. The Filipino portion of General Education and the entire Filipino major are written in Filipino, just like on the real license exam. All app navigation and landing copy stays in English.',
  },
  {
    q: 'Is it free to start?',
    a: 'Yes. Like CEEPA, there is a free plan to start, and one Pro plan covers every license on Lakbai AI.',
  },
  {
    q: 'Which Table of Specifications is it based on?',
    a: 'Our LET reviewer is built on the PRC Enhanced Table of Specifications (2025) from the Board for Professional Teachers.',
  },
];

/** LET (Licensure Examination for Teachers) landing page (/let). */
export const LetLanding: React.FC = () => {
  const { plans, offer } = usePublicPlans();
  const open = Boolean(usePublicFeatures().let);
  const reduce = useReducedMotion();

  const nav = open ? NAV.filter((n) => n.href !== '#waitlist') : NAV;

  usePageTitle(
    open
      ? 'LET reviewer | Lakbai AI by ODC'
      : 'LET reviewer: join the waitlist | Lakbai AI by ODC',
  );

  return (
    <LandingShell nav={nav} offer={offer}>
      {/* 1. Hero */}
      <section className="relative max-w-6xl mx-auto px-4 md:px-6 pt-8 md:pt-14 pb-10">
        <div className="text-center max-w-3xl mx-auto">
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08, ease: EASE_EXPO }}
            className="mb-3 text-[11px] uppercase tracking-[0.14em] font-semibold text-blue-600 dark:text-blue-400"
          >
            {letLicense.brand} · {letLicense.exam} · {open ? 'Now open' : 'Coming soon'}
          </motion.p>

          <h1 className="font-display font-bold text-[2.35rem] leading-[1.08] sm:text-5xl md:text-6xl md:leading-[1.05] tracking-tight text-slate-900 dark:text-slate-50">
            <WordRise text="Pass the LET with an AI study partner" delay={0.14} />
          </h1>

          <motion.p
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45, ease: EASE_EXPO }}
            className="mt-5 text-base sm:text-lg md:text-xl text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl mx-auto"
          >
            Focused practice for General Education, Professional Education and every Secondary major—built for the
            Philippine teacher license exam, on your phone or laptop.
          </motion.p>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.58, ease: EASE_EXPO }}
            className="mt-7 flex flex-wrap justify-center gap-3"
          >
            {open ? (
              <Link
                to="/signup?license=let"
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
              href="#whats-inside"
              className="inline-flex items-center h-12 px-5 rounded-xl text-slate-800 dark:text-warm-white font-semibold ring-1 ring-slate-200 dark:ring-slate-700 hover:bg-slate-100 dark:hover:bg-white/10 active:scale-[0.97] transition"
            >
              See what&apos;s inside
            </a>
          </motion.div>
        </div>

        <div className="mt-10 md:mt-14">
          <LetDeviceStage />
        </div>
      </section>

      {/* 2. What's inside */}
      <section id="whats-inside" className="scroll-mt-20 max-w-6xl mx-auto px-4 md:px-6 py-12">
        <SectionHead eyebrow="What's inside" title="Structured around the LET weights" tight />
        <Reveal delay={0.08}>
          <p className="mb-6 text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-2xl">
            Elementary (BEEd) is weighted 40% General Education and 60% Professional Education. Secondary (BSEd) is
            weighted 20% General Education, 40% Professional Education and 40% Major.
          </p>
        </Reveal>

        <div className="grid md:grid-cols-3 gap-4">
          {EXAM_PARTS.map((part, i) => (
            <Reveal key={part.code} as="article" delay={stagger(i, 0.08)} from={{ y: 36, scale: 0.96 }}>
              <motion.div
                whileHover={reduce ? undefined : { y: -4 }}
                transition={{ duration: 0.22, ease: EASE }}
                className="h-full flex flex-col justify-between rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-6 hover:border-blue-200 dark:hover:border-blue-900 transition-colors"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span className="font-display font-extrabold text-xl text-blue-600 dark:text-blue-400">
                      {part.code}
                    </span>
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 dark:bg-blue-500/15 dark:text-blue-300">
                      {part.weights}
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-lg text-slate-900 dark:text-slate-50">
                    {part.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{part.blurb}</p>
                </div>
                <p className="mt-5 pt-3 border-t border-slate-100 dark:border-slate-800 text-xs font-medium text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5 text-blue-500" aria-hidden />
                  Built on the PRC Enhanced TOS (2025)
                </p>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 3. Every Secondary major */}
      <section id="majors" className="scroll-mt-20 max-w-6xl mx-auto px-4 md:px-6 py-12">
        <Reveal from={{ y: 28 }}>
          <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-6 md:p-10">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="max-w-xl">
                <p className="mb-2 inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.14em] font-semibold text-blue-600 dark:text-blue-400">
                  <GraduationCap className="w-4 h-4" aria-hidden />
                  Secondary (BSEd)
                </p>
                <h2 className="font-display font-bold text-2xl sm:text-3xl tracking-tight text-slate-900 dark:text-slate-50">
                  Every Secondary major
                </h2>
                <p className="mt-2.5 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                  Pick your specialization during onboarding—or switch anytime in Settings without losing your progress.
                </p>
              </div>
              <div className="inline-flex items-center gap-2 self-start lg:self-center rounded-2xl bg-blue-50 dark:bg-blue-500/15 px-4 py-2.5 text-xs font-semibold text-blue-700 dark:text-blue-300">
                <Languages className="w-4 h-4 shrink-0" aria-hidden />
                Filipino items written in Filipino
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-2.5">
              {SECONDARY_MAJORS.map((major) => (
                <span
                  key={major}
                  className="inline-flex items-center rounded-full border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-4 py-2 text-sm font-semibold text-slate-800 dark:text-slate-100"
                >
                  {major}
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      {/* 4. Features grid */}
      <section id="features" className="scroll-mt-20 max-w-6xl mx-auto px-4 md:px-6 py-12">
        <SectionHead eyebrow="Features" title="Everything you need to prepare" tight />
        <Reveal delay={0.08}>
          <p className="mb-6 text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-2xl">
            Designed around how future teachers actually study—from quick drills between classes to full timed mock boards.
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
                    <h3 className="font-display font-semibold text-slate-900 dark:text-slate-50">{feature.title}</h3>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">{feature.blurb}</p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* 5. Pricing */}
      <section id="pricing" className="scroll-mt-20 max-w-6xl mx-auto px-4 md:px-6 py-12">
        <SectionHead eyebrow="Pricing" title="Start free. Go Pro when you're ready." />
        <p className="-mt-4 mb-6 text-sm text-slate-500 dark:text-slate-400">One Pro plan covers every license.</p>
        <PricingSection plans={plans} />
      </section>

      {/* 6. Waitlist form (until LET opens to everyone) */}
      {!open && (
        <section id="waitlist" className="scroll-mt-20 max-w-6xl mx-auto px-4 md:px-6 py-12">
          <Reveal from={{ y: 28 }}>
            <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-6 md:p-10">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-5 space-y-5">
                  <div>
                    <SectionHead eyebrow="Waitlist" title="Join the LET waitlist" tight />
                    <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                      Leave your details and we&apos;ll send you an email as soon as the {letLicense.short} reviewer opens.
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
                  <WaitlistForm license="let" />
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

export default LetLanding;
