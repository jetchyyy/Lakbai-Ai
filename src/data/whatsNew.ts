import type { Features, TrackId } from '../shared/sync-keys';

export type WhatsNewKind = 'new' | 'improved' | 'fixed';

export interface WhatsNewEntry {
  /** Stable and unique; marks the entry as seen. Never reuse or change one. */
  id: string;
  /** YYYY-MM-DD */
  date: string;
  kind: WhatsNewKind;
  title: string;
  body: string;
  /** In-app path for the "Try it" link. */
  link?: string;
  linkLabel?: string;
  /** Only for these licenses. Omit for everyone. */
  tracks?: TrackId[];
  /** Only when this feature is on for the account. */
  feature?: keyof Features;
}

/**
 * Release notes shown on /notifications, newest first. Add an entry when a deploy changes
 * something reviewees will notice. Don't mention prices or buying (store mode, see
 * docs/google-play.md).
 */
export const WHATS_NEW: WhatsNewEntry[] = [
  {
    id: '2026-12-30-ree-math-basics',
    date: '2026-12-30',
    kind: 'new',
    title: '300 more Math questions, from basic to hard',
    body: 'You asked for more basics. Mathematics now has 300 more solved questions in algebra, trigonometry, geometry, probability, data analysis, calculus and differential equations, with step-by-step solutions, plus new flashcards and key terms. Choose Easy under Level to start with the basics.',
    link: '/quiz/custom?subject=EMAT',
    linkLabel: 'Pick topics',
    tracks: ['ree'],
  },
  {
    id: '2026-12-30-quiz-level',
    date: '2026-12-30',
    kind: 'new',
    title: 'Choose your level',
    body: 'Custom quiz now lets you pick Easy, Medium or Hard questions, so you can start with the basics and work your way up.',
    link: '/quiz/custom',
    linkLabel: 'Build a quiz',
  },
  {
    id: '2026-12-29-todays-review',
    date: '2026-12-29',
    kind: 'new',
    title: 'Today’s Review',
    body: 'Home now starts with one short review made for you: questions you missed, cards you are about to forget and a few new questions from your weak topics. Every wrong answer is saved, including the ones from quizzes and mock boards, and comes back on a schedule until you know it.',
    link: '/review',
    linkLabel: 'Start review',
  },
  {
    id: '2026-12-25-plan-per-license',
    date: '2026-12-25',
    kind: 'fixed',
    title: 'A study plan for each license',
    body: 'Your study plan now shows only for the license it was made for. Switch licenses and you start with a clean plan; switch back and the old one is still there with your progress.',
    link: '/study-plan',
    linkLabel: 'Open study plan',
    feature: 'odyChat',
  },
  {
    id: '2026-12-23-let-open',
    date: '2026-12-23',
    kind: 'new',
    title: 'LET reviewer for teachers',
    body: 'Lakbai AI now covers the Licensure Examination for Teachers: General Education, Professional Education and all 13 Secondary majors, with Filipino items written in Filipino. Pick LET in Settings, choose Elementary or Secondary and your major, and start practicing.',
    link: '/settings',
    linkLabel: 'Switch to LET',
    feature: 'let',
  },
  {
    id: '2026-12-23-my-study-plan',
    date: '2026-12-23',
    kind: 'new',
    title: 'Build your own study plan',
    body: 'Pick your start date, your exam date and the topics you want to cover. We divide the topics across the days so you finish before the exam, with the last days kept for review and a mock exam. Move a topic to another day anytime, and your plan follows you to every device.',
    link: '/study-plan/new',
    linkLabel: 'Build my plan',
  },
  {
    id: '2026-12-23-custom-quiz',
    date: '2026-12-23',
    kind: 'new',
    title: 'Custom quizzes',
    body: 'Choose the topics and how many questions you want, from 5 to 100, with an optional timer. Questions are spread evenly across the topics you pick.',
    link: '/quiz/custom',
    linkLabel: 'Build a quiz',
  },
  {
    id: '2026-12-19-nle-mock-boards',
    date: '2026-12-19',
    kind: 'new',
    title: 'Full NLE mock boards',
    body: 'Take a full board: NP1 to NP5, 100 items and 2 hours each, with Day 1 (NP1 to NP3) and Day 2 (NP4 and NP5), or all five in one go. You pass by the NLE rule: a 75% average with no paper below 60%. Finish a board to open the next; Board 1 is free and new boards are added regularly, each set harder than the last.',
    link: '/mock-boards',
    linkLabel: 'Start Board 1',
    tracks: ['nle'],
  },
  {
    id: '2026-12-19-numbered-statements',
    date: '2026-12-19',
    kind: 'improved',
    title: 'Easier-to-read select-all questions',
    body: 'Questions that list statements 1, 2, 3 and 4 now show each statement on its own line instead of one long sentence.',
  },
  {
    id: '2026-12-19-profile',
    date: '2026-12-19',
    kind: 'new',
    title: 'Your profile, and a new menu',
    body: 'Tap Profile at the bottom to see your weekly progress, streak calendar and past quizzes, edit your details, or share a card of your stats. Play now sits in the middle, and the menu and notifications are at the top right.',
    link: '/profile',
    linkLabel: 'Open your profile',
  },
  {
    id: '2026-12-18-hint-clues',
    date: '2026-12-18',
    kind: 'improved',
    title: 'Hints that make you think',
    body: 'Hints in games now give a reasoning clue instead of just naming the reference, so you still work out the answer yourself.',
    link: '/play',
    linkLabel: 'Play a game',
  },
  {
    id: '2026-12-18-ios-games',
    date: '2026-12-18',
    kind: 'fixed',
    title: 'Games on older iPhones',
    body: 'Some games wouldn’t open on iPhones running iOS older than 16.4, and the “A new update is ready” message kept coming back after reloading. Both are fixed.',
  },
  {
    id: '2026-12-16-nclex-mock',
    date: '2026-12-16',
    kind: 'new',
    title: 'NCLEX-RN mock exam and Delegation Desk',
    body: 'An 85-item mock with Next Gen case studies and select-all-that-apply questions, plus Delegation Desk, a game on what to assign to RNs, LPNs and UAPs.',
    link: '/mock-exam',
    linkLabel: 'Take the mock',
    tracks: ['nclex'],
  },
  {
    id: '2026-12-16-nle-tos',
    date: '2026-12-16',
    kind: 'improved',
    title: 'NLE mocks follow the PRC Table of Specifications',
    body: 'Mock papers are built from situations, 5 items each, spread across topics the way the PRC Table of Specifications sets them.',
    link: '/mock-exam',
    linkLabel: 'Take a mock',
    tracks: ['nle'],
  },
  {
    id: '2026-12-15-ody-chat',
    date: '2026-12-15',
    kind: 'new',
    title: 'Chat with Ody and your study plan',
    body: 'Ody, your AI study partner, looks at your progress, explains topics and builds a day-by-day study plan up to your exam date.',
    link: '/ody',
    linkLabel: 'Open Ody',
    feature: 'odyChat',
  },
  {
    id: '2026-12-15-nursing-games',
    date: '2026-12-15',
    kind: 'new',
    title: 'Nursing games',
    body: 'Dosage Drill for drug calculations, Lab Values for normal ranges, and Priority Call for who to see first.',
    link: '/play',
    linkLabel: 'Play now',
    tracks: ['nle', 'nclex'],
  },
  {
    id: '2026-12-15-lakbai',
    date: '2026-12-15',
    kind: 'new',
    title: 'Lakbai AI by ODC',
    body: 'We’re now one app for several license exams. Each license gets its own dashboard, games and resources. Change your license in Settings.',
    link: '/settings',
    linkLabel: 'Open Settings',
  },
  {
    id: '2026-12-14-saved-spins',
    date: '2026-12-14',
    kind: 'improved',
    title: 'Lucky Spins are saved',
    body: 'Missed a day? Unused Lucky Spins now stack up, to 7, so you can use them later.',
  },
];
