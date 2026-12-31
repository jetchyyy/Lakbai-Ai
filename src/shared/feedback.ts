import { TRACKS, type TrackId } from './sync-keys';

/** What a feedback message is about: the license track the reviewee was using, or the app in general. */
export const FEEDBACK_TOPICS = [...TRACKS, 'general'] as const;
export type FeedbackTopic = TrackId | 'general';

export const isFeedbackTopic = (v: unknown): v is FeedbackTopic =>
  typeof v === 'string' && (FEEDBACK_TOPICS as readonly string[]).includes(v);

/** Short exam name per topic (matches the track `short` names). */
export const FEEDBACK_SHORT: Record<FeedbackTopic, string> = {
  cpa: 'CPALE',
  ctt: 'CTT',
  ctb: 'CTB',
  cb: 'CB',
  cat: 'CAT',
  nle: 'NLE',
  nclex: 'NCLEX-RN',
  let: 'LET',
  civil: 'CELE',
  ree: 'REELE',
  rme: 'RMELE',
  mech: 'MELE',
  phle: 'PhLE',
  pmle: 'PmLE',
  mtle: 'MTLE',
  crim: 'CLE',
  cse: 'CSE',
  dl: 'LTO Exam',
  general: 'General',
};

/**
 * Feedback filters and the landing pages that show testimonials. `cpa` is CEEPA: the CPALE plus
 * the technician certifications that live inside it.
 */
export const FEEDBACK_GROUPS = {
  cpa: ['cpa', 'ctt', 'ctb', 'cb', 'cat'],
  nle: ['nle'],
  nclex: ['nclex'],
  let: ['let'],
  civil: ['civil'],
  ree: ['ree'],
  rme: ['rme'],
  mech: ['mech'],
  phle: ['phle'],
  pmle: ['pmle'],
  mtle: ['mtle'],
  crim: ['crim'],
  cse: ['cse'],
  dl: ['dl'],
  general: ['general'],
} as const satisfies Record<string, readonly FeedbackTopic[]>;
export type FeedbackGroup = keyof typeof FEEDBACK_GROUPS;

export const isFeedbackGroup = (v: unknown): v is FeedbackGroup => typeof v === 'string' && Object.prototype.hasOwnProperty.call(FEEDBACK_GROUPS, v);

/** Default "shown as" line for a testimonial whose author left it blank. */
export const feedbackRole = (topic: string | null | undefined): string =>
  isFeedbackTopic(topic) && topic !== 'general' ? `${FEEDBACK_SHORT[topic]} reviewee` : 'Lakbai AI reviewee';
