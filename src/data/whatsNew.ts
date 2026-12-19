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
