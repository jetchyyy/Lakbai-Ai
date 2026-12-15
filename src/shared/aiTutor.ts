/**
 * "Ask Ody": the AI study partner. Shared by the app, the Worker and the build.
 *
 * Safety model (see worker/aiTutor.ts):
 * - Pro (and staff) only, behind the `ai_tutor` admin flag, which is also the kill switch.
 * - The browser sends only a question id, the answer the student picked, a preset mode and,
 *   for "ask", a short follow-up. The Worker looks the question up itself in a private copy
 *   of the bank, so a caller can't feed the model their own "question".
 * - The model gets no tools and no account data (no name, email, id or progress), so there is
 *   nothing about any customer for it to reveal, whatever a prompt says.
 * - Rate limits for everyone: a per-minute burst limit and a daily quota per user, plus a
 *   daily cap for the whole app.
 */

export const AI_MODES = ['why', 'simpler', 'steps', 'tip', 'ask'] as const;
export type AiMode = (typeof AI_MODES)[number];

export const AI_MODE_LABELS: Record<AiMode, string> = {
  why: 'Why?',
  simpler: 'Explain it simpler',
  steps: 'Show the steps',
  tip: 'Give me a memory tip',
  ask: 'Ask about this question',
};

/** Longest follow-up a student can type. */
export const AI_MESSAGE_MAX = 280;

/** Answers per Pro user per day (Manila time). Overridable with the Worker var AI_DAILY_LIMIT. */
export const AI_DAILY_LIMIT = 30;

export interface AiExplainBody {
  questionId: string;
  /** The choice the student picked (0-3), or null if they haven't answered. */
  pick: number | null;
  mode: AiMode;
  /** Only for mode "ask". */
  message?: string;
}

export interface AiExplainResponse {
  /** Plain text. Render as text, never as HTML. */
  answer: string;
  /** False when the follow-up wasn't about this question (it still counts toward the limit). */
  onTopic: boolean;
  used: number;
  limit: number;
  /** Purchased Ody messages left (used after the daily limit). */
  credits: number;
}

export interface AiStatus {
  /** The feature is switched on for this app. */
  enabled: boolean;
  /** This account may use it (Pro or staff). */
  allowed: boolean;
  used: number;
  limit: number;
  /** Purchased Ody messages left (used after the daily limit, while Pro). */
  credits: number;
  /** When the purchased messages expire (ISO), or null. */
  creditsExpireAt: string | null;
}

/** Private copy of the question bank the Worker reads (blocked from the public). */
export const AI_KB_PREFIX = '/ai-kb/';
export const AI_KB_SHARDS = 16;

/** Which shard file holds a question: FNV-1a of the id. The build and the Worker must agree. */
export function aiShardOf(questionId: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < questionId.length; i++) {
    h ^= questionId.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return (h >>> 0) % AI_KB_SHARDS;
}

/** Shard file path for a question id, e.g. /ai-kb/far/7.json. */
export function aiShardPath(questionId: string): string {
  return `${AI_KB_PREFIX}${questionId.split('-')[0].toLowerCase()}/${aiShardOf(questionId)}.json`;
}

/** What the Worker keeps per question. */
export interface AiKbQuestion {
  id: string;
  question: string;
  options: string[];
  answer: number;
  explanation: string;
  topic?: string;
  reference?: string;
}
