import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Gift, MailCheck, ShieldCheck } from 'lucide-react';
import { LandingShell, type ShellNavItem } from '../../components/landing/LandingShell';
import { SectionHead } from '../../components/landing/SectionHead';
import { PricingSection } from '../../components/landing/PricingSection';
import { usePageTitle, usePublicFeatures, usePublicPlans } from '../../components/landing/publicData';
import { Reveal, WordRise } from '../../components/landing/motion';
import { CRIMINOLOGY_DATES, CRIMINOLOGY_FACTS, CRIMINOLOGY_PASSING } from '../../components/landing/criminology/criminologyFacts';
import { PassCalculator } from '../../components/landing/criminology/PassCalculator';
import { FaqList, PaperCards, PromiseList } from '../../components/landing/engineering/Sections';
import { WaitlistForm } from '../../components/landing/nursing/WaitlistForm';

const { average, floor, retake } = CRIMINOLOGY_PASSING;
const { exam, filing } = CRIMINOLOGY_DATES;

const NAV: ShellNavItem[] = [
  { href: '#calculator', label: 'Will I pass?' },
  { href: '#subjects', label: 'Subjects' },
  { href: '#waitlist', label: 'Waitlist' },
  { href: '#faq', label: 'FAQ' },
];

const PROMISES = [
  { icon: MailCheck, text: 'An email when the Criminology reviewer opens' },
  { icon: ShieldCheck, text: 'No account required, just your name and email' },
  { icon: Gift, text: 'Free plan to start, and one Pro plan covers every license' },
] as const;

const START_Q = 'Can I start reviewing now?';
const START_OPEN = 'Yes. Create a free account and pick Criminologist Licensure Exam. Mock Board 1 is free, and Pro opens Boards 2 and 3.';

const FAQ: { q: string; a: string }[] = [
  { q: 'What is the format of the Criminologist Licensure Exam?', a: 'Six subjects over three days, 100 items each and 600 in all. Morning subjects run 3.5 hours and afternoon subjects 2.5 hours, based on PRC’s August 2026 program.' },
  { q: 'What is the passing score?', a: `A weighted average of at least ${average}% with no subject below ${floor}%, under Section 17 of the rules of RA 11131.` },
  { q: 'What does a deferred result mean?', a: `Your average reached ${average}%, but a subject is below ${floor}%. You retake that subject once within two years and need at least ${retake}% in it. If not, you take all the subjects again. Failing three or more subjects counts as failing the exam. The rules don’t say what score counts as failing a subject there, so our calculator uses below ${floor}%.` },
  { q: 'When is the next exam I can prepare for?', a: `PRC’s 2027 schedule sets the second exam on ${exam}, with filing from ${filing}. The first is on 12-14 February 2027. Dates can move, so check the PRC website.` },
  { q: 'Can I bring a calculator?', a: 'No. PRC’s August 2026 program prohibits all calculators. It asks you to bring an ordinary magnifying glass or horseshoe microscope. Digital magnifiers are not allowed.' },
  { q: START_Q, a: 'Not yet. We are still building the reviewer. Join the waitlist and we will email you when it opens.' },
];

const cta = 'group inline-flex items-center h-12 px-6 rounded-xl bg-blue-500 hover:bg-blue-400 text-slate-900 font-semibold active:scale-[0.97] transition';

/** Public page for the Criminologist Licensure Exam reviewer (/criminology). Shows the waitlist until the track's flag is on. */
export const CriminologyLanding: React.FC = () => {
  const { plans, offer } = usePublicPlans();
  const open = Boolean(usePublicFeatures().criminology);
  usePageTitle(open ? 'Criminology (CLE) reviewer | Lakbai AI by ODC' : 'Criminology (CLE) reviewer: join the waitlist | Lakbai AI by ODC');

  return (
    <LandingShell nav={open ? NAV.map((n) => (n.href === '#waitlist' ? { href: '#pricing', label: 'Pricing' } : n)) : NAV} offer={offer}>
      <section className="max-w-6xl mx-auto px-4 md:px-6 pt-8 md:pt-14 pb-12 grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
        <div>
          <p className="mb-3 text-sm font-semibold text-[#b8470a] dark:text-[#ff8a3d]">Criminologist Licensure Exam (CLE) · {open ? 'Now open' : 'Coming soon'}</p>
          <h1 className="font-display font-bold text-[2.35rem] leading-[1.08] sm:text-5xl lg:text-6xl lg:leading-[1.05] tracking-tight text-slate-900 dark:text-slate-50">
            <WordRise text="Know where you stand before the board exam" delay={0.1} />
          </h1>
          <p className="mt-5 text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-xl">
            Check your scores against the passing rule.{' '}
            {open
              ? 'Then review all six subjects with practice questions, mock boards and an AI study partner.'
              : 'Then join the waitlist for the Criminology reviewer we’re building for the August 2027 exam.'}
          </p>
          {open ? (
            <Link to="/signup?license=crim" className={`mt-6 ${cta}`}>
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
        <SectionHead eyebrow="Criminologist Licensure Exam" title="Six subjects across three days" tight />
        <Reveal delay={0.08}>
          <p className="mb-6 text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-2xl">
            Items follow the Board of Criminology table of specifications (Resolution No. 02, s. 2024). Weights and times follow the
            August 2026 program; always check PRC&apos;s latest one.
          </p>
        </Reveal>
        <PaperCards facts={CRIMINOLOGY_FACTS} />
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
                  <SectionHead eyebrow="Waitlist" title="Join the Criminology waitlist" tight />
                  <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                    We&apos;re planning practice questions with explanations and full mock boards for all six subjects.
                  </p>
                </div>
                <PromiseList promises={PROMISES} />
              </div>
              <div className="lg:col-span-7">
                <WaitlistForm license="crim" />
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
          Lakbai AI is an independent reviewer and is not affiliated with PRC, the Board of Criminology or the PNP. Check prc.gov.ph for
          official announcements.
        </p>
      </section>
    </LandingShell>
  );
};

export default CriminologyLanding;
