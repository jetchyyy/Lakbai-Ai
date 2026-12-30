/**
 * Facts and copy for the public Driver's License page (/drivers-license). No imports on purpose:
 * vite.config.ts reads this file too, to write the crawlable HTML of the page at build time.
 * Sources: docs/research/drivers-license/facts.md (settled 2026-12-30).
 */
export const DL_EXAM = { items: 60, passPercent: 80, passItems: 48 } as const;

export const DL_AT_A_GLANCE: { label: string; value: string; note: string }[] = [
  { label: 'Items', value: '60', note: 'Drawn at random from the LTO’s question bank' },
  { label: 'To pass', value: '80%', note: '48 of 60 correct' },
  { label: 'Language', value: 'English or Filipino', note: 'Takers report you can choose' },
  { label: 'If you fail', value: 'Next working day', note: 'Reported for the written exam. Confirm with the LTO' },
];

export const DL_LEVELS: { row: string; nonpro: string; pro: string }[] = [
  { row: 'For', nonpro: 'Driving for yourself or your family', pro: 'Driving for pay: taxi, jeepney, van, truck, bus' },
  { row: 'Minimum age', nonpro: '17', pro: '18 (older for heavy vehicles)' },
  { row: 'Before you apply', nonpro: 'Student permit, held at least 1 month', pro: 'A Non-Professional license first: 6 months (codes A, A1) or 1 year (B, B1, B2)' },
  { row: 'Written exam', nonpro: '60 items, 80% to pass', pro: '60 items, 80% to pass. Articulated vehicles (code CE): 10 more items' },
  { row: 'Topics', nonpro: 'Road signs, road rules, laws and penalties, safe driving', pro: 'The same, plus duties of for-hire drivers, passengers, cargo and heavy vehicles' },
];

export const DL_FAQ: { q: string; a: string }[] = [
  {
    q: 'How many items are on the LTO written exam, and what score passes?',
    a: 'People who took it recently, and driving-course materials on RA 10930, report 60 items drawn at random, with 80% (48 correct) to pass. This applies to both the Non-Professional and Professional levels. We build our practice on 60 items and 80%. Always confirm with your LTO office, because the LTO sets the exam.',
  },
  {
    q: 'Why do some sites still say 40 items and 75%?',
    a: 'An older LTO circular from 2008 (AHS-2008-949) set 40 items for the Non-Professional exam and a 75% passing score. It is older than RA 10930 (2017), and many reviewer pages never updated. We use 60 items and 80%, which is what recent takers report. If a site shows a different number, check the date on its source.',
  },
  {
    q: 'Can I take the exam in English or Filipino?',
    a: 'Reviewer sites and takers say you can choose English or Filipino. Our practice has both: use the EN | FIL switch above the questions. Ask the LTO office which languages they offer when you book.',
  },
  {
    q: 'What if I fail the written exam?',
    a: 'Sources citing the LTO Citizen’s Charter say a failed written exam can be retaken the next working day. Older pages say one month. Please confirm with the LTO before you plan your schedule, because rules change.',
  },
  {
    q: 'What is the difference between Non-Professional and Professional?',
    a: 'A Non-Professional license is for private driving, from age 17. A Professional license is for driving for pay and needs a Non-Professional license first. Both written exams have 60 items and an 80% pass mark. The Professional exam also covers duties of for-hire drivers, passengers and cargo.',
  },
  {
    q: 'Are these the real LTO questions?',
    a: 'No. The LTO draws questions from its own bank and does not publish it. Our items are original, written to cover the same topics and facts. We do not copy or sell leaked questions.',
  },
  {
    q: 'Is the free practice really free? Do I need an account?',
    a: 'Yes. The 20-question practice and the road sign quiz on this page need no account and no email. A free account adds the full 60-item mock exam, progress tracking and practice on your weak topics.',
  },
  {
    q: 'Does this replace the driving course?',
    a: 'No. It helps you review for the written exam. The LTO still requires its driving education and the practical driving test. This page does not teach you to drive.',
  },
  {
    q: 'How long is the exam?',
    a: 'The LTO does not publish a time limit for the written part. Our mock exam uses 60 minutes, which is our own setting and not an LTO rule.',
  },
];

/** Short Filipino copy for /drivers-license/fil (page title, description and crawlable summary). */
export const DL_FIL = {
  title: 'Libreng LTO Exam Reviewer (English at Filipino) | Lakbai AI',
  description:
    'Libreng practice para sa LTO written exam ng driver’s license. 20 tanong na may paliwanag, quiz sa road signs, English at Filipino, walang account. 60 aytem, 80% para pumasa.',
  heading: 'Libreng LTO written exam reviewer',
  paragraphs: [
    'Sagutan ang 20 tanong at quiz sa mga road sign, walang account at walang bayad. May paliwanag ang bawat sagot, at puwede mong palitan ang wika sa pagitan ng English at Filipino.',
    'Ayon sa mga kumuha ng exam, ang LTO written exam ay may 60 aytem at kailangan ng 80% (48 tama) para pumasa, para sa Non-Professional at Professional. May mga site na 40 aytem at 75% pa rin ang sinasabi; galing iyon sa lumang circular noong 2008.',
    'Kapag bumagsak, ayon sa mga nakabasa ng Citizen’s Charter ng LTO, puwedeng mag-retake sa susunod na working day. Kumpirmahin muna sa LTO.',
    'Hindi kaanib ng LTO ang Lakbai AI. Orihinal ang aming mga tanong; hindi ito ang mismong tanong ng LTO.',
  ],
} as const;

export const DL_TITLE = 'LTO Driver’s License Exam Reviewer: Free Practice, Road Signs | Lakbai AI';
export const DL_DESCRIPTION =
  'Free practice for the LTO written exam, no account needed: 20 questions with explanations, a road sign quiz and an English or Filipino switch. 60 items, 80% to pass, Non-Professional and Professional.';
