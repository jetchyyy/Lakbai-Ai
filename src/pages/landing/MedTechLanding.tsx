import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Gift, MailCheck, ShieldCheck } from 'lucide-react';
import { LandingShell, type ShellNavItem } from '../../components/landing/LandingShell';
import { SectionHead } from '../../components/landing/SectionHead';
import { PricingSection } from '../../components/landing/PricingSection';
import { usePageTitle, usePublicFeatures, usePublicPlans } from '../../components/landing/publicData';
import { Reveal, WordRise } from '../../components/landing/motion';
import { MEDTECH_DATES, MEDTECH_FACTS, MEDTECH_PASSING } from '../../components/landing/medtech/medtechFacts';
import { PassCalculator } from '../../components/landing/medtech/PassCalculator';
import { FaqList, PaperCards, PromiseList } from '../../components/landing/engineering/Sections';
import { WaitlistForm } from '../../components/landing/nursing/WaitlistForm';

const { average, floor, mltFloor, weightBar } = MEDTECH_PASSING;
const { exam, filing } = MEDTECH_DATES;

const NAV: ShellNavItem[] = [
  { href: '#calculator', label: 'Will I pass?' },
  { href: '#subjects', label: 'Subjects' },
  { href: '#waitlist', label: 'Waitlist' },
  { href: '#faq', label: 'FAQ' },
];

const PROMISES = [
  { icon: MailCheck, text: 'An email when the Medical Technology reviewer opens' },
  { icon: ShieldCheck, text: 'No account required, just your name and email' },
  { icon: Gift, text: 'Free plan to start, and one Pro plan covers every license' },
] as const;

const START_Q = 'Can I start reviewing now?';
const START_OPEN = 'Yes. Create a free account and pick Medical Technologist Licensure Exam. Mock Board 1 is free, and Pro opens Boards 2 and 3.';

const FAQ: { q: string; a: string }[] = [
  {
    q: 'What is the format of the Medical Technologist Licensure Exam?',
    a: 'Six subjects over two days, 100 items each and 600 in all. Every paper runs two hours (8:00–10:00, 11:00–1:00, and 2:00–4:00), based on PRC’s Enhanced Table of Specifications (Resolution No. 13, s. 2023) and 2026 exam programs.',
  },
  {
    q: 'What is the passing score?',
    a: `A weighted general average of at least ${average}% with no subject below ${floor}%, provided you have not failed in ${weightBar}% or more of the subjects computed by relative weight (RA 5527 Section 19). Because the law does not define "failed" in that 60%-by-weight clause, our calculator shows it as a caution rather than a sure fail.`,
  },
  {
    q: 'What happens if I fail or score at least 70%?',
    a: `There is no conditional retake in RA 5527. After three failures, you must complete a 12-month refresher course in an accredited school or laboratory before retaking. If you fail the MTLE with a general rating of at least ${mltFloor}%, Section 21 allows registration without examination as a Medical Laboratory Technician.`,
  },
  {
    q: 'When is the next exam I can prepare for?',
    a: `PRC’s 2027 schedule sets the second exam on ${exam}, with filing from ${filing}. Dates can move, so always check the PRC website.`,
  },
  {
    q: 'Can I bring a calculator?',
    a: 'Yes. PRC Resolution No. 1809-2024 allows one non-programmable calculator inside the examination room, subject to inspection and reset before the exam starts.',
  },
  {
    q: START_Q,
    a: 'Not yet. We are building the Medical Technology reviewer now. Join the waitlist and we will email you when it opens.',
  },
];

const cta = 'group inline-flex items-center h-12 px-6 rounded-xl bg-blue-500 hover:bg-blue-400 text-slate-900 font-semibold active:scale-[0.97] transition';

/** Public page for the Medical Technologist Licensure Exam reviewer (/medtech). Shows the waitlist until the track's flag is on. */
export const MedTechLanding: React.FC = () => {
  const { plans, offer } = usePublicPlans();
  const open = Boolean(usePublicFeatures().medtech);
  usePageTitle(open ? 'Medical Technology (MTLE) reviewer | Lakbai AI by ODC' : 'Medical Technology (MTLE) reviewer: join the waitlist | Lakbai AI by ODC');

  return (
    <LandingShell nav={open ? NAV.map((n) => (n.href === '#waitlist' ? { href: '#pricing', label: 'Pricing' } : n)) : NAV} offer={offer}>
      <section className="max-w-6xl mx-auto px-4 md:px-6 pt-8 md:pt-14 pb-12 grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
        <div>
          <p className="mb-3 text-sm font-semibold text-[#b8470a] dark:text-[#ff8a3d]">Medical Technologist Licensure Exam (MTLE) · {open ? 'Now open' : 'Coming soon'}</p>
          <h1 className="font-display font-bold text-[2.35rem] leading-[1.08] sm:text-5xl lg:text-6xl lg:leading-[1.05] tracking-tight text-slate-900 dark:text-slate-50">
            <WordRise text="Know where you stand before the board exam" delay={0.1} />
          </h1>
          <p className="mt-5 text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-xl">
            Check your scores against the RA 5527 passing rule.{' '}
            {open
              ? 'Then review all six subjects with practice questions, mock boards and an AI study partner.'
              : 'Then join the waitlist for the Medical Technology reviewer we’re building for the August 2027 exam.'}
          </p>
          {open ? (
            <Link to="/signup?license=mtle" className={`mt-6 ${cta}`}>
              Start free
              <ArrowRight className="w-4 h-4 ml-2 transition-transform duration-200 group-hover:translate-x-1" aria-hidden />
            </Link>
          ) : (
            <a href="#waitlist" className={`mt-6 ${cta}`}>
              Join the waitlist
              <ArrowRight className="w-4 h-4 ml-2 transition-transform duration-200 group-hover:translate-x-1" aria-hidden />
            </a>
          )}
          <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">
            Exam {exam} · Filing {filing}
          </p>
        </div>
        <div id="calculator" className="scroll-mt-20">
          <PassCalculator />
        </div>
      </section>

      <section id="subjects" className="scroll-mt-20 max-w-6xl mx-auto px-4 md:px-6 py-12">
        <SectionHead eyebrow="Medical Technologist Licensure Exam" title="Six subjects across two days" tight />
        <Reveal delay={0.08}>
          <p className="mb-6 text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-2xl">
            Items follow the Board of Medical Technology Enhanced Table of Specifications (Resolution No. 13, s. 2023). Weights and times follow the 2026 exam programs; always check PRC&apos;s latest one.
          </p>
        </Reveal>
        <PaperCards facts={MEDTECH_FACTS} />
      </section>

      {open ? (
        <section id="pricing" className="scroll-mt-20 max-w-6xl mx-auto px-4 md:px-6 py-12">
          <SectionHead eyebrow="Pricing" title="Start free. Go Pro when you're ready." />
          <p className="-mt-4 mb-6 text-sm text-slate-500 dark:text-slate-400">One Pro plan covers every license.</p>
          <PricingSection plans={plans} />
        </section>
      ) : (
      <section id="waitlist" className="scroll-mt-20 max-w-6xl mx-auto px-4 md:px-6 py-12">
        <Reveal from={{ y: 28 }}>
          <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-6 md:p-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-5 space-y-5">
                <div>
                  <SectionHead eyebrow="Waitlist" title="Join the Medical Technology waitlist" tight />
                  <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                    We&apos;re building board-style practice with explanations and full mock boards for all six MTLE subjects.
                  </p>
                </div>
                <PromiseList promises={PROMISES} />
              </div>
              <div className="lg:col-span-7">
                <WaitlistForm license="mtle" />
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
          Lakbai AI is an independent reviewer and is not affiliated with PRC or the Board of Medical Technology. Check prc.gov.ph for official announcements.
        </p>
      </section>
    </LandingShell>
  );
};

export default MedTechLanding;
