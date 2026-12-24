import type { Question } from '../types';
import { plainMath } from '../lib/plainMath';

const MAX_CLUE_CHARS = 190;

function escapeRegExp(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function truncateAtWord(s: string, max: number): string {
  if (s.length <= max) return s;
  const cut = s.slice(0, max - 1);
  const lastSpace = cut.lastIndexOf(' ');
  return (lastSpace > max * 0.6 ? cut.slice(0, lastSpace) : cut).trimEnd() + '…';
}

function containsAnswer(sentence: string, answerText: string): boolean {
  const sLow = sentence.toLowerCase();
  const aLow = answerText.trim().toLowerCase();
  if (!aLow) return false;
  if (sLow.includes(aLow)) return true;

  // For numeric/currency answers (e.g., "P3,000,000", "25 mg"), check the core number token.
  const numMatch = aLow.match(/\d[\d,.]*/);
  if (numMatch && aLow.length <= 16) {
    const num = numMatch[0];
    if (num.length >= 2 && new RegExp(`(^|[^\\d])${escapeRegExp(num)}([^\\d]|$)`).test(sLow)) {
      return true;
    }
  }
  return false;
}

function isPureCalculationOrHeader(line: string): boolean {
  const trimmed = line.trim();
  if (trimmed.length < 20) return true;
  if (trimmed.endsWith(':')) return true;
  if (/^(calculation|computation|solution|formula|summary|total)\b/i.test(trimmed) && trimmed.includes('=')) {
    return true;
  }
  return false;
}

function maskSpoilers(sentence: string, answerText: string): string {
  let out = sentence
    .replace(/\b(?:option|choice)\s+[A-D]\b(?:\s+is\s+(?:correct|right|the\s+best\s+answer))?/gi, 'the correct choice')
    .trim();

  const aTrim = answerText.trim();
  if (aTrim.length >= 4) {
    out = out.replace(new RegExp(escapeRegExp(aTrim), 'gi'), '___');
  }
  return out;
}

function splitCandidates(explanation: string): string[] {
  const lines = explanation
    .split(/\n+/)
    .map((l) => l.replace(/^[-*•\d.)]+\s*/, '').trim())
    .filter(Boolean);

  const candidates: string[] = [];
  for (const line of lines) {
    // Split multi-sentence paragraphs into individual sentences.
    // No regex lookbehind here: iOS Safari < 16.4 can't parse it, and the whole chunk fails to load.
    const parts = line
      .replace(/([.!?])\s+(?=[A-Z0-9"'(])/g, '$1\n')
      .split('\n')
      .map((p) => p.trim())
      .filter(Boolean);
    candidates.push(...parts);
  }
  return candidates;
}

/**
 * Builds a concise, non-spoiler reasoning clue for a multiple-choice question
 * from its explanation, topic, and reference.
 */
export function buildQuestionClue(q: Pick<Question, 'options' | 'answer' | 'explanation' | 'topic' | 'reference' | 'math'>): string | undefined {
  const read = (s: string) => (q.math ? plainMath(s) : s);
  const answerText = read(q.options[q.answer] ?? '');
  const ref = q.reference?.trim();
  const topic = q.topic?.trim();
  const exp = read(q.explanation?.trim() ?? '');

  if (!exp && !ref && !topic) return undefined;

  const candidates = splitCandidates(exp).filter((c) => !isPureCalculationOrHeader(c));

  // Prefer a sentence that explains the rule/mechanism or why distractors fail without revealing the key.
  let chosen = candidates.find((c) => !containsAnswer(c, answerText) && !/\b(is|are)\s+(correct|right)\b/i.test(c));

  // Next best: a non-answer sentence even if it mentions "correct", or mask the answer in the first useful sentence.
  if (!chosen) {
    chosen = candidates.find((c) => !containsAnswer(c, answerText));
  }
  if (!chosen && candidates.length > 0) {
    const masked = maskSpoilers(candidates[0], answerText);
    if (masked !== '___' && !containsAnswer(masked, answerText)) {
      chosen = masked;
    }
  }

  if (chosen) {
    const clean = truncateAtWord(chosen, MAX_CLUE_CHARS);
    if (ref && clean.length + ref.length + 8 <= MAX_CLUE_CHARS) {
      return `${clean} (Ref: ${ref})`;
    }
    return clean;
  }

  if (topic && ref) return truncateAtWord(`Topic: ${topic} · Ref: ${ref}`, MAX_CLUE_CHARS);
  if (topic) return truncateAtWord(`Topic: ${topic}`, MAX_CLUE_CHARS);
  return ref ? `Reference: ${ref}` : undefined;
}
