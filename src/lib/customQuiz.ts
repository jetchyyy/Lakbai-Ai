import { QUESTIONS_BY_SUBJECT } from '../data/questionBank';
import { SUBJECT_CODES, type Question, type SubjectCode } from '../types';
import { filterByQuestionType, parseQuestionType, type QuestionTypeFilter } from './questionCategory';
import { shuffleChoices } from './sata';
import { topicsFor } from './topics';

export const CUSTOM_QUIZ_MAX = 100;

export interface CustomQuizTopic {
  subject: SubjectCode;
  topic: string;
}

export type QuestionLevel = Question['difficulty'];

export interface CustomQuizConfig {
  subjects: SubjectCode[];
  topics: CustomQuizTopic[];
  count: number;
  type: QuestionTypeFilter;
  /** Only questions of this difficulty. Omitted = any level. */
  level?: QuestionLevel;
  /** Seconds per question; the quiz counts down timer × questions. Omitted = no limit. */
  timer?: number;
}

const LEVELS: readonly unknown[] = ['easy', 'medium', 'hard'] satisfies QuestionLevel[];
const VALID_SUBJECTS = new Set<string>(SUBJECT_CODES);

function clampCount(value: unknown): number {
  if (typeof value !== 'number' || !Number.isFinite(value)) return 10;
  return Math.min(CUSTOM_QUIZ_MAX, Math.max(1, Math.round(value)));
}

function toBase64Url(str: string): string {
  const bytes = new TextEncoder().encode(str);
  let bin = '';
  for (const b of bytes) bin += String.fromCharCode(b);
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function fromBase64Url(raw: string): string {
  const b64 = raw.replace(/-/g, '+').replace(/_/g, '/');
  const padded = b64 + '='.repeat((4 - (b64.length % 4)) % 4);
  const bin = atob(padded);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return new TextDecoder().decode(bytes);
}

/** Encodes a CustomQuizConfig into a URL-safe base64url string. */
export function encodeConfig(c: CustomQuizConfig): string {
  const payload: Record<string, unknown> = {
    subjects: c.subjects,
    topics: c.topics,
    count: c.count,
    type: c.type,
  };
  if (c.level) payload.level = c.level;
  if (typeof c.timer === 'number' && Number.isFinite(c.timer) && c.timer > 0) {
    payload.timer = c.timer;
  }
  return toBase64Url(JSON.stringify(payload));
}

/** Decodes and validates a URL-safe CustomQuizConfig string; returns null if unusable. */
export function decodeConfig(raw: string | null): CustomQuizConfig | null {
  if (!raw || typeof raw !== 'string') return null;

  let parsed: unknown;
  try {
    parsed = JSON.parse(fromBase64Url(raw));
  } catch {
    return null;
  }

  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return null;
  const obj = parsed as Record<string, unknown>;

  if (!Array.isArray(obj.subjects)) return null;
  const subjects: SubjectCode[] = [];
  const seenSubjects = new Set<SubjectCode>();
  for (const s of obj.subjects) {
    if (typeof s === 'string' && VALID_SUBJECTS.has(s)) {
      const code = s as SubjectCode;
      if (!seenSubjects.has(code)) {
        seenSubjects.add(code);
        subjects.push(code);
      }
    }
  }
  if (subjects.length === 0) return null;

  const topics: CustomQuizTopic[] = [];
  const seenTopics = new Set<string>();
  if (Array.isArray(obj.topics)) {
    for (const item of obj.topics) {
      if (!item || typeof item !== 'object' || Array.isArray(item)) continue;
      const entry = item as Record<string, unknown>;
      if (typeof entry.subject !== 'string' || typeof entry.topic !== 'string') continue;
      if (!seenSubjects.has(entry.subject as SubjectCode)) continue;
      const subject = entry.subject as SubjectCode;
      if (!topicsFor(subject).includes(entry.topic)) continue;
      const key = `${subject}|${entry.topic}`;
      if (!seenTopics.has(key)) {
        seenTopics.add(key);
        topics.push({ subject, topic: entry.topic });
      }
    }
  }

  const count = clampCount(obj.count);
  const type = parseQuestionType(typeof obj.type === 'string' ? obj.type : null);
  const level = LEVELS.includes(obj.level) ? (obj.level as QuestionLevel) : undefined;
  const timer =
    typeof obj.timer === 'number' && Number.isFinite(obj.timer) && obj.timer > 0 ? obj.timer : undefined;

  return {
    subjects,
    topics,
    count,
    type,
    ...(level ? { level } : {}),
    ...(timer !== undefined ? { timer } : {}),
  };
}

interface PoolEntry {
  subject: SubjectCode;
  question: Question;
}

function poolEntriesFor(config: CustomQuizConfig): PoolEntry[] {
  const uniqueSubjects = Array.from(new Set(config.subjects));
  const hasTopicFilter = config.topics.length > 0;
  const allowedTopics = hasTopicFilter
    ? new Set(config.topics.map((t) => `${t.subject}|${t.topic}`))
    : null;

  const entries: PoolEntry[] = [];
  for (const subject of uniqueSubjects) {
    const base = QUESTIONS_BY_SUBJECT[subject] ?? [];
    const typed = filterByQuestionType(base, config.type);
    for (const q of typed) {
      if (config.level && q.difficulty !== config.level) continue;
      if (allowedTopics && !allowedTopics.has(`${subject}|${q.topic ?? ''}`)) continue;
      entries.push({ subject, question: q });
    }
  }
  return entries;
}

/** Questions matching the config's subjects, topics, and type (includes SATA). */
export function poolFor(config: CustomQuizConfig): Question[] {
  return poolEntriesFor(config).map((e) => e.question);
}

/** Number of available questions matching the config. */
export function availableCount(config: CustomQuizConfig): number {
  return poolEntriesFor(config).length;
}

function shuffleWithRng<T>(items: readonly T[], rng: () => number): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/**
 * Builds a custom quiz by grouping the pool by `${subject}|${topic}`, shuffling each group
 * and the group order, round-robin picking until `count` or pool exhaustion, and shuffling choices.
 */
export function buildCustomQuiz(config: CustomQuizConfig, rng: () => number = Math.random): Question[] {
  const target = Math.max(0, Math.floor(config.count));
  if (target === 0) return [];

  const entries = poolEntriesFor(config);
  if (entries.length === 0) return [];

  const groups = new Map<string, Question[]>();
  for (const { subject, question } of entries) {
    const key = `${subject}|${question.topic ?? ''}`;
    let group = groups.get(key);
    if (!group) {
      group = [];
      groups.set(key, group);
    }
    group.push(question);
  }

  const shuffledGroups = shuffleWithRng(
    Array.from(groups.values()).map((g) => shuffleWithRng(g, rng)),
    rng,
  );

  const picked: Question[] = [];
  let round = 0;
  while (picked.length < target) {
    let added = false;
    for (const group of shuffledGroups) {
      if (round < group.length) {
        picked.push(group[round]);
        added = true;
        if (picked.length >= target) break;
      }
    }
    if (!added) break;
    round++;
  }

  if (rng === Math.random) {
    return picked.map(shuffleChoices);
  }

  const origRandom = Math.random;
  Math.random = rng;
  try {
    return picked.map(shuffleChoices);
  } finally {
    Math.random = origRandom;
  }
}

/** Human-readable label for quiz history, e.g. "Custom · FAR, TAX · 20 Qs". */
export function customQuizLabel(config: CustomQuizConfig): string {
  const subjectsText = config.subjects.join(', ');
  const countText = config.count === 1 ? '1 Q' : `${config.count} Qs`;
  return subjectsText ? `Custom · ${subjectsText} · ${countText}` : `Custom · ${countText}`;
}
