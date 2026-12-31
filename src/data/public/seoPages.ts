import { DL_DESCRIPTION, DL_FAQ, DL_FIL, DL_TITLE } from './dlFacts.ts';

/**
 * What search engines and link previews should see for each public page. vite.config.ts writes one
 * HTML file per entry after the build (title, description, canonical, share tags and a short text
 * summary inside #root that React replaces when the app starts). Imports nothing from the app on purpose.
 * Keep `exam`, `short` and `audience` in step with src/data/licenses.ts (seoPages.test.ts checks the paths).
 */
export interface SeoPage {
  path: string;
  title: string;
  description: string;
  heading: string;
  paragraphs: string[];
  faq?: { q: string; a: string }[];
  /** html lang attribute, default en-PH. */
  lang?: string;
  /** The same page in another language, for hreflang links. */
  alternates?: { lang: string; path: string }[];
}

const BRAND = 'Lakbai AI by ODC';

const license = (path: string, exam: string, short: string, audience: string, detail: string): SeoPage => ({
  path,
  title: `${exam} reviewer (${short}) | ${BRAND}`,
  description: `Practice questions, flashcards, mock exams and study games for the ${exam} (${short}). For ${audience.toLowerCase()}. Free to start.`,
  heading: `${exam} reviewer (${short})`,
  paragraphs: [
    `${BRAND} is an AI-guided reviewer for the ${exam} (${short}), made for ${audience.toLowerCase()}.`,
    detail,
    'Start free: practice questions with explanations, flashcards, timed mock exams, study games and an AI study partner that finds your weak topics. One Pro plan covers every license. Lakbai AI is an independent reviewer, not affiliated with the exam body.',
  ],
});

export const SEO_PAGES: SeoPage[] = [
  {
    path: '/welcome',
    title: `${BRAND} | AI-guided reviewer for Philippine license exams`,
    description: 'Your AI study partner for Philippine license exams: practice questions, flashcards, mock exams and study games that find your weak spots and tell you what to review next. Free to start.',
    heading: 'AI-guided reviewer for Philippine license exams',
    paragraphs: [
      'Lakbai AI by ODC helps you prepare for Philippine license exams with practice questions, flashcards, mock exams and study games.',
      'Reviewers for CPA, Nursing, Teachers (LET), Civil, Electrical and Mechanical Engineering, Pharmacy, Psychometrician, Civil Service and the LTO driver’s license written exam. Free to start.',
    ],
  },
  license('/cpa', 'CPA Licensure Exam', 'CPALE', 'Accountancy graduates and BSA students', 'Board-style questions, flashcards, mock boards and study games for all six CPALE subjects: FAR, AFAR, AUD, TAX, RFBT and MAS.'),
  license('/nursing', 'Nursing Licensure Exam', 'NLE', 'Nursing graduates and BSN students', 'Nursing Practice I to V with board-style practice and study games.'),
  license('/let', 'Licensure Examination for Teachers', 'LET', 'Education graduates and BEEd/BSEd students', 'Practice for the LET general education, professional education and major subjects, with Filipino items.'),
  license('/civil', 'Civil Engineers Licensure Exam', 'CELE', 'Civil engineering graduates and BSCE students', 'Formulas, drawings and worked solutions with timed mock boards.'),
  license('/electrical', 'Electrical Engineer and Master Electrician Exams', 'REE & RME', 'Electrical engineering graduates and working electricians', 'Circuit and power drawings, worked solutions and mock boards for both exams.'),
  license('/mechanical', 'Mechanical Engineers Licensure Exam', 'MELE', 'Mechanical engineering graduates and BSME students', 'Power plant, mathematics and machine design with cycles, machine drawings and worked solutions.'),
  license('/pharmacy', 'Pharmacist Licensure Exam', 'PhLE', 'Pharmacy graduates and BS Pharmacy students', 'All six PhLE modules with calculations, prescriptions and curves.'),
  license('/psychometrician', 'Psychometricians Licensure Exam', 'PmLE', 'Psychology graduates and BS Psychology students', 'All four PmLE subjects, built on the Board of Psychology table of specifications.'),
  license('/civil-service', 'Civil Service Exam', 'CSE', 'Professional and Subprofessional eligibility takers', 'Verbal in English and Filipino, numerical, analytical, clerical and general information, for both levels.'),
  {
    path: '/criminology',
    title: `Criminologist Licensure Exam (CLE): passing score calculator and waitlist | ${BRAND}`,
    description: 'Check six CLE scores against the 75% average and 60% floor, see the subjects, weights and 2027 dates, and join the waitlist for our Criminology reviewer.',
    heading: 'Criminologist Licensure Exam (CLE) calculator and waitlist',
    paragraphs: [
      'The Criminologist Licensure Exam has six subjects over three days, 100 items each. To pass, you need a 75% weighted average with no subject below 60%.',
      'Weights: Criminal Law and Jurisprudence 20%, Law Enforcement Administration 15%, Crime Detection and Investigation 20%, Forensic Science 15%, Criminology 20% and Correctional Administration 10%.',
      `The second 2027 exam is set for 2-4 August. ${BRAND} is building a reviewer for it: join the waitlist and we will email you when it opens. We are not affiliated with PRC, the Board of Criminology or the PNP.`,
    ],
  },
  {
    path: '/medtech',
    title: `Medical Technologist Licensure Exam (MTLE): passing score calculator and waitlist | ${BRAND}`,
    description: 'Check six MTLE scores against the 75% average and 50% floor, see the subjects, weights and 2027 dates, and join the waitlist for our Medical Technology reviewer.',
    heading: 'Medical Technologist Licensure Exam (MTLE) calculator and waitlist',
    paragraphs: [
      'The Medical Technologist Licensure Exam has six subjects over two days, 100 items each. To pass under RA 5527, you need a 75% weighted general average with no subject below 50%, and must not fail in 60% or more of the subjects by relative weight.',
      'Weights: Clinical Chemistry 20%, Microbiology and Parasitology 20%, Clinical Microscopy 10%, Hematology 20%, Blood Banking and Serology 20%, and Histopathologic Techniques, Medical Technology Laws and Ethics 10%.',
      `The second 2027 exam is set for 7-8 August. ${BRAND} is building a reviewer for it: join the waitlist and we will email you when it opens. We are not affiliated with PRC or the Board of Medical Technology.`,
    ],
  },
  {
    path: '/drivers-license',
    title: DL_TITLE,
    description: DL_DESCRIPTION,
    heading: 'Practice the LTO driver’s license exam',
    paragraphs: [
      'Free practice for the LTO written exam, with no account: 20 questions with explanations, a road sign quiz and an English or Filipino switch.',
      'The written exam has 60 items and needs 80% (48 correct) to pass, for both Non-Professional and Professional licenses, as reported by recent takers. Some sites still say 40 items and 75%, from an older 2008 circular. Confirm with the LTO.',
      'Lakbai AI is not affiliated with the LTO. Our questions are original.',
    ],
    faq: DL_FAQ,
    alternates: [{ lang: 'fil', path: '/drivers-license/fil' }, { lang: 'en-PH', path: '/drivers-license' }],
  },
  {
    path: '/drivers-license/fil',
    title: DL_FIL.title,
    description: DL_FIL.description,
    heading: DL_FIL.heading,
    paragraphs: [...DL_FIL.paragraphs],
    lang: 'fil',
    alternates: [{ lang: 'fil', path: '/drivers-license/fil' }, { lang: 'en-PH', path: '/drivers-license' }],
  },
];
