/**
 * Chat with Ody: the AI study coach. Contract shared by the app (src/), the Worker (worker/)
 * and the tests. Change it only together with both sides.
 *
 * How it works
 * - The browser builds a small OdySnapshot of the student's OWN progress (numbers, subject codes
 *   and official topic names; never names, emails or question text) and sends it with each
 *   message. The Worker validates it strictly (validateSnapshot in worker/odyChat.ts) before
 *   the model sees it, so it can't carry injected instructions. Reading progress from the
 *   database instead would mean parsing the full quiz history on every message, which doesn't
 *   fit the Workers Free CPU limit.
 * - Chat history lives on the student's device only (localStorage ODY_CHAT_STORAGE_KEY).
 *   The browser sends at most ODY_MAX_TURNS earlier turns. Each Ody turn carries `sig`, an
 *   HMAC the Worker made over (user id, conversation id, text, actions); turns with a missing
 *   or wrong signature are dropped, so a student can't plant fake "Ody said" turns.
 * - Ody can propose up to ODY_MAX_ACTIONS buttons (OdyAction). It never acts by itself: the
 *   student taps a button, and the app navigates (odyActionHref). The Worker re-validates
 *   every action the model proposes.
 * - Agentic part: the model may call read-only tools that run inside the Worker on the
 *   validated snapshot and the public topic list (ODY_TOOL_NAMES), at most ODY_MAX_TOOL_ROUNDS
 *   rounds per message. Tools never touch the database or other users.
 * - Every message counts 1 toward the SAME daily quota as Ask Ody (ai_take, AI_DAILY_LIMIT).
 * - Pro (and admins) only, behind the `ody_chat` admin flag (its kill switch).
 */
import type { SubjectCode } from '../types';
import type { TrackId } from './sync-keys';

// ---------------------------------------------------------------------------
// Limits
// ---------------------------------------------------------------------------

/** Longest message a student can type. */
export const ODY_MESSAGE_MAX = 400;
/** Earlier turns (user + Ody) sent with each message. Older ones stay on screen but aren't sent. */
export const ODY_MAX_TURNS = 6;
/** Longest stored text of one earlier turn (longer ones are cut before sending). */
export const ODY_TURN_TEXT_MAX = 1500;
/** Student messages per conversation; then the app offers "Start a new chat" (free). */
export const ODY_MAX_USER_MESSAGES = 10;
/** Buttons Ody may attach to one reply. */
export const ODY_MAX_ACTIONS = 3;
/** Tool rounds the model may use for one message. */
export const ODY_MAX_TOOL_ROUNDS = 2;

/** Snapshot size caps (the Worker truncates to these). */
export const ODY_SNAPSHOT_LIMITS = { subjects: 12, topics: 40, recentQuizzes: 8 } as const;

// ---------------------------------------------------------------------------
// Snapshot: the student's own progress, built on the device
// ---------------------------------------------------------------------------

export interface OdySubjectStat {
  code: SubjectCode;
  answered: number;
  /** 0-100, or null when nothing answered. */
  accuracy: number | null;
  /** Questions of this subject in the mistakes list. */
  mistakes: number;
}

export interface OdyTopicStat {
  subject: SubjectCode;
  /** Must be an official topic of that subject (subjects.json `coverage`). Others are dropped. */
  topic: string;
  answered: number;
  accuracy: number | null;
  mistakes: number;
}

export interface OdyRecentQuiz {
  subject: SubjectCode | 'ALL';
  score: number;
  total: number;
  mock: boolean;
  /** Whole days since it was taken (0 = today). */
  daysAgo: number;
}

export interface OdySnapshot {
  track: TrackId;
  /** From the profile's target exam: "YYYY-MM", or null. */
  examMonth: string | null;
  streak: number;
  /** Minutes studied in the last 7 days. */
  minutes7d: number;
  answered: number;
  accuracy: number | null;
  /** Subjects of the active license only. */
  subjects: OdySubjectStat[];
  /** Weakest first (lowest accuracy among topics with answers, then most mistakes). */
  topics: OdyTopicStat[];
  /** Newest first. */
  recentQuizzes: OdyRecentQuiz[];
}

/** Results of the quiz the student just finished ("Ask Ody about this quiz"). */
export interface OdyQuizContext {
  subject: SubjectCode | 'ALL';
  score: number;
  total: number;
  mock: boolean;
  /** Per topic in this quiz; official topic names only. */
  topics: { topic: string; correct: number; total: number }[];
}

// ---------------------------------------------------------------------------
// Actions: buttons Ody proposes; the student taps them
// ---------------------------------------------------------------------------

export type OdyAction =
  | { type: 'practice'; subject: SubjectCode; topic?: string }
  | { type: 'quiz'; subject: SubjectCode; topic?: string }
  | { type: 'mistakes' }
  | { type: 'mock'; subject?: SubjectCode }
  | { type: 'flashcards'; subject?: SubjectCode }
  | { type: 'daily' }
  /** Opens the study plan the reply just made (requires `plan` in the response). */
  | { type: 'plan' };

export const ODY_ACTION_TYPES = ['practice', 'quiz', 'mistakes', 'mock', 'flashcards', 'daily', 'plan'] as const;

/** Where a button goes in the app. */
export function odyActionHref(a: OdyAction): string {
  const q = (params: Record<string, string | undefined>) => {
    const s = new URLSearchParams();
    for (const [k, v] of Object.entries(params)) if (v) s.set(k, v);
    const str = s.toString();
    return str ? `?${str}` : '';
  };
  switch (a.type) {
    case 'practice':
      return `/practice${q({ subject: a.subject, topic: a.topic })}`;
    case 'quiz':
      return `/quiz${q({ subject: a.subject, topic: a.topic })}`;
    case 'mistakes':
      return '/mistakes';
    case 'mock':
      return `/mock-exam${q({ subject: a.subject })}`;
    case 'flashcards':
      return `/flashcards${q({ subject: a.subject })}`;
    case 'daily':
      return '/quiz?daily=1';
    case 'plan':
      return '/study-plan';
  }
}

/** Button label. */
export function odyActionLabel(a: OdyAction): string {
  switch (a.type) {
    case 'practice':
      return a.topic ? `Practice: ${a.topic}` : `Practice ${a.subject}`;
    case 'quiz':
      return a.topic ? `Quiz: ${a.topic}` : `Take a ${a.subject} quiz`;
    case 'mistakes':
      return 'Review my mistakes';
    case 'mock':
      return a.subject ? `Take the ${a.subject} mock exam` : 'Take a mock exam';
    case 'flashcards':
      return a.subject ? `${a.subject} flashcards` : 'Flashcards';
    case 'daily':
      return 'Daily challenge';
    case 'plan':
      return 'Open my study plan';
  }
}

// ---------------------------------------------------------------------------
// Study plan (Phase 3): made by the Worker's make_study_plan tool, kept on the device
// ---------------------------------------------------------------------------

export type StudyTaskKind = 'practice' | 'topic' | 'mistakes' | 'flashcards' | 'mock' | 'daily';

export interface StudyTask {
  /** Optional stable id so done ticks survive moving a task between days. */
  id?: string;
  kind: StudyTaskKind;
  subject?: SubjectCode;
  topic?: string;
  /** Questions or cards for practice/topic/flashcards; omitted for mock/daily/mistakes. */
  count?: number;
}

export interface StudyDay {
  /** YYYY-MM-DD (Manila). */
  date: string;
  tasks: StudyTask[];
}

export interface StudyPlan {
  version: 1 | 2;
  /** Who created the plan; missing means 'ody' (legacy v1 plans). */
  source?: 'ody' | 'self';
  /** YYYY-MM-DD, v2. */
  startDate?: string;
  /** YYYY-MM-DD, v2 (exact exam date). */
  examDate?: string;
  /** ISO time it was made. */
  createdAt: string;
  track: TrackId;
  examMonth: string | null;
  /** One short line, e.g. "Focus on Leases and Deferred Tax this week." */
  focus: string;
  days: StudyDay[];
}

/** localStorage key for the saved plan (synced to the account). */
export const STUDY_PLAN_STORAGE_KEY = 'cpa-study-plan';
/** localStorage key for chat conversations (device only, not synced). */
export const ODY_CHAT_STORAGE_KEY = 'lakbai-ody-chat';

/** Maps a plan task to an action (to reuse odyActionHref / odyActionLabel). */
export function studyTaskAction(t: StudyTask): OdyAction {
  switch (t.kind) {
    case 'practice':
    case 'topic':
      return t.subject ? { type: 'practice', subject: t.subject, topic: t.topic } : { type: 'daily' };
    case 'mistakes':
      return { type: 'mistakes' };
    case 'flashcards':
      return { type: 'flashcards', subject: t.subject };
    case 'mock':
      return { type: 'mock', subject: t.subject };
    case 'daily':
      return { type: 'daily' };
  }
}

// ---------------------------------------------------------------------------
// Tools the model may call (Phase 2). Read-only; run in the Worker.
// ---------------------------------------------------------------------------

export const ODY_TOOL_NAMES = ['search_topics', 'get_topic_stats', 'make_study_plan'] as const;
export type OdyToolName = (typeof ODY_TOOL_NAMES)[number];

// ---------------------------------------------------------------------------
// API: POST /api/ody/chat
// ---------------------------------------------------------------------------

export interface OdyTurn {
  role: 'user' | 'ody';
  text: string;
  /** Ody turns only. */
  actions?: OdyAction[];
  /** Ody turns only: the Worker's signature. */
  sig?: string;
}

export interface OdyChatBody {
  /** UUID made by the browser when a chat starts. */
  conversationId: string;
  /** Up to ODY_MAX_TURNS earlier turns, oldest first. */
  turns: OdyTurn[];
  /** The new message (1..ODY_MESSAGE_MAX chars). */
  message: string;
  snapshot: OdySnapshot;
  /** Only when the chat was opened from a quiz result. */
  quiz?: OdyQuizContext | null;
}

export interface OdyChatResponse {
  /** Plain text: render as text, never HTML. */
  reply: string;
  actions: OdyAction[];
  /** Signature to store on this Ody turn and send back with later messages. */
  sig: string;
  /** Present when the reply made a study plan (the app saves it under STUDY_PLAN_STORAGE_KEY). */
  plan?: StudyPlan;
  /** False when the message wasn't about studying (fixed reply, still counts). */
  onTopic: boolean;
  /** Shared Ask Ody + chat quota. */
  used: number;
  limit: number;
  /** Purchased Ody messages left (used after the daily limit). */
  credits: number;
}
