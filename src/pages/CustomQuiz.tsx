import React, { useMemo, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Clock, Play, SlidersHorizontal } from 'lucide-react';
import { Breadcrumb } from '../components/common/Breadcrumb';
import { Button } from '../components/common/Button';
import { Card } from '../components/common/Card';
import { PageWrapper } from '../components/layout/PageWrapper';
import { FreeQuestionsHint } from '../components/plan/FreeQuestionsHint';
import {
  allTopics,
  TopicPicker,
  type TopicSelection,
} from '../components/topics/TopicPicker';
import { useContentVersion, useSubjectsLoaded } from '../data/content';
import {
  availableCount,
  CUSTOM_QUIZ_MAX,
  encodeConfig,
  poolFor,
  type CustomQuizConfig,
  type QuestionLevel,
} from '../lib/customQuiz';
import {
  QUESTION_TYPE_LABELS,
  type QuestionTypeFilter,
} from '../lib/questionCategory';
import { topicsFor } from '../lib/topics';
import { useTrack } from '../lib/tracks';
import { cn } from '../lib/utils';
import type { SubjectCode } from '../types';

const COUNT_PRESETS = [5, 10, 20, 30, 50, 100] as const;
const QUESTION_TYPES: QuestionTypeFilter[] = ['all', 'theory', 'problem'];
const LEVEL_OPTIONS: { value: QuestionLevel | undefined; label: string }[] = [
  { value: undefined, label: 'Any' },
  { value: 'easy', label: 'Easy' },
  { value: 'medium', label: 'Medium' },
  { value: 'hard', label: 'Hard' },
];
const TIMER_OPTIONS = [
  { value: 0, label: 'No timer' },
  { value: 60, label: '60s / Q' },
  { value: 90, label: '90s / Q' },
  { value: 120, label: '120s / Q' },
] as const;

function resolveInitialSelection(
  searchParams: URLSearchParams,
  trackSubjects: SubjectCode[],
): TopicSelection[] {
  const rawSubject = searchParams.get('subject')?.toUpperCase();
  if (rawSubject && trackSubjects.includes(rawSubject as SubjectCode)) {
    const subject = rawSubject as SubjectCode;
    const validTopics = topicsFor(subject);
    const requestedTopics = searchParams.getAll('topic');
    if (requestedTopics.length > 0) {
      const seen = new Set<string>();
      const matched: TopicSelection[] = [];
      for (const t of requestedTopics) {
        if (validTopics.includes(t) && !seen.has(t)) {
          seen.add(t);
          matched.push({ subject, topic: t });
        }
      }
      if (matched.length > 0) return matched;
    }
    return allTopics([subject]);
  }
  return allTopics(trackSubjects.slice(0, 1));
}

export const CustomQuiz: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const track = useTrack();
  const contentVersion = useContentVersion();
  const subjectsLoaded = useSubjectsLoaded(track.subjects, ['quizzes']);

  const [selected, setSelected] = useState<TopicSelection[]>(() =>
    resolveInitialSelection(searchParams, track.subjects),
  );
  const [questionType, setQuestionType] = useState<QuestionTypeFilter>('all');
  const [level, setLevel] = useState<QuestionLevel | undefined>(undefined);
  const [count, setCount] = useState<number>(20);
  const [countDraft, setCountDraft] = useState<string | null>(null);
  const [timer, setTimer] = useState<number>(0);

  const topicCounts = useMemo(() => {
    const counts = new Map<string, number>();
    for (const subject of track.subjects) {
      const pool = poolFor({
        subjects: [subject],
        topics: [],
        count: CUSTOM_QUIZ_MAX,
        type: questionType,
        level,
      });
      for (const q of pool) {
        if (!q.topic) continue;
        const key = `${subject}\0${q.topic}`;
        counts.set(key, (counts.get(key) ?? 0) + 1);
      }
    }
    return counts;
  }, [track.subjects, questionType, level, contentVersion]);

  const countFor = useMemo(
    () => (subject: SubjectCode, topic: string) =>
      topicCounts.get(`${subject}\0${topic}`) ?? 0,
    [topicCounts],
  );

  const selectedSubjects = useMemo(() => {
    const set = new Set(selected.map((item) => item.subject));
    return track.subjects.filter((s) => set.has(s));
  }, [selected, track.subjects]);

  const available = useMemo(() => {
    if (selected.length === 0) return 0;
    return availableCount({
      subjects: selectedSubjects,
      topics: selected,
      count: CUSTOM_QUIZ_MAX,
      type: questionType,
      level,
    });
  }, [selected, selectedSubjects, questionType, level, contentVersion]);

  const maxCount = Math.min(available, CUSTOM_QUIZ_MAX);
  const effectiveCount =
    maxCount > 0 ? Math.min(Math.max(1, count), maxCount) : 0;

  const canStart = selected.length > 0 && effectiveCount > 0;

  const handleChipCount = (value: number) => {
    setCountDraft(null);
    setCount(Math.min(value, maxCount > 0 ? maxCount : CUSTOM_QUIZ_MAX));
  };

  const handleCountInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value;
    setCountDraft(raw);
    if (raw === '') return;
    const parsed = Number.parseInt(raw, 10);
    if (!Number.isNaN(parsed)) {
      const upper = maxCount > 0 ? maxCount : CUSTOM_QUIZ_MAX;
      setCount(Math.min(upper, Math.max(1, parsed)));
    }
  };

  const handleCountInputBlur = () => {
    setCountDraft(null);
    if (maxCount > 0) {
      setCount((prev) => Math.min(maxCount, Math.max(1, prev)));
    }
  };

  const handleStart = () => {
    if (!canStart) return;
    const config: CustomQuizConfig = {
      subjects: selectedSubjects,
      topics: selected,
      count: effectiveCount,
      type: questionType,
      ...(level ? { level } : {}),
      ...(timer > 0 ? { timer } : {}),
    };
    navigate(`/quiz?custom=${encodeConfig(config)}`);
  };

  const summaryText = `${effectiveCount} ${effectiveCount === 1 ? 'question' : 'questions'} · ${selected.length} ${selected.length === 1 ? 'topic' : 'topics'}`;

  return (
    <PageWrapper>
      <Breadcrumb
        items={[
          { label: 'Subjects', to: '/subjects' },
          { label: 'Custom quiz' },
        ]}
      />

      <div className="mx-auto w-full max-w-3xl space-y-6 pb-24 md:pb-6">
        <header className="space-y-1.5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h1 className="font-display text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white md:text-3xl">
              Custom quiz
            </h1>
            <FreeQuestionsHint />
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 md:text-sm">
            Pick your topics and how many questions.
          </p>
        </header>

        {/* Options: question count, question type, timer */}
        <Card className="p-4 sm:p-5 space-y-5">
          {/* Question count */}
          <div className="space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label
                htmlFor="custom-quiz-count"
                className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400"
              >
                <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden />
                Questions
              </label>
              <span className="text-xs font-semibold tabular-nums text-slate-500 dark:text-slate-400">
                {subjectsLoaded ? `${available} available` : 'Loading questions…'}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {COUNT_PRESETS.map((preset) => {
                const disabled = subjectsLoaded && preset > available;
                const active = effectiveCount === preset && maxCount >= preset;
                return (
                  <button
                    key={preset}
                    type="button"
                    disabled={disabled}
                    onClick={() => handleChipCount(preset)}
                    className={cn(
                      'min-h-[40px] min-w-[44px] rounded-xl border px-3 text-xs font-bold tabular-nums transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500',
                      active
                        ? 'border-slate-900 bg-slate-900 text-white dark:border-blue-500 dark:bg-blue-500 dark:text-slate-900'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800',
                      disabled &&
                        'cursor-not-allowed opacity-40 hover:bg-white dark:hover:bg-slate-900',
                    )}
                  >
                    {preset}
                  </button>
                );
              })}

              <input
                id="custom-quiz-count"
                type="number"
                inputMode="numeric"
                min={1}
                max={maxCount > 0 ? maxCount : CUSTOM_QUIZ_MAX}
                disabled={maxCount === 0 && subjectsLoaded}
                value={
                  countDraft !== null
                    ? countDraft
                    : maxCount > 0
                      ? String(effectiveCount)
                      : String(count)
                }
                onChange={handleCountInputChange}
                onBlur={handleCountInputBlur}
                aria-label="Custom question count"
                className="min-h-[40px] w-20 rounded-xl border border-slate-200 bg-white px-3 text-center text-xs font-bold tabular-nums text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 border-t border-slate-100 pt-4 dark:border-slate-800 sm:grid-cols-2">
            {/* Question type */}
            {track.splitsQuestionTypes !== false && (
            <div className="space-y-2">
              <span className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Question type
              </span>
              <div
                role="radiogroup"
                aria-label="Question type"
                className="flex flex-wrap gap-1.5"
              >
                {QUESTION_TYPES.map((type) => {
                  const active = questionType === type;
                  return (
                    <button
                      key={type}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      onClick={() => setQuestionType(type)}
                      className={cn(
                        'min-h-[40px] rounded-xl border px-3 text-xs font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500',
                        active
                          ? 'border-slate-900 bg-slate-900 text-white dark:border-blue-500 dark:bg-blue-500 dark:text-slate-900'
                          : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800',
                      )}
                    >
                      {QUESTION_TYPE_LABELS[type]}
                    </button>
                  );
                })}
              </div>
            </div>
            )}

            {/* Level */}
            <div className="space-y-2">
              <span className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Level
              </span>
              <div
                role="radiogroup"
                aria-label="Question level"
                className="flex flex-wrap gap-1.5"
              >
                {LEVEL_OPTIONS.map((opt) => {
                  const active = level === opt.value;
                  return (
                    <button
                      key={opt.label}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      onClick={() => setLevel(opt.value)}
                      className={cn(
                        'min-h-[40px] rounded-xl border px-3 text-xs font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500',
                        active
                          ? 'border-slate-900 bg-slate-900 text-white dark:border-blue-500 dark:bg-blue-500 dark:text-slate-900'
                          : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800',
                      )}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Timer */}
            <div className="space-y-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                <Clock className="h-3.5 w-3.5" aria-hidden />
                Timer
              </span>
              <div
                role="radiogroup"
                aria-label="Timer per question"
                className="flex flex-wrap gap-1.5"
              >
                {TIMER_OPTIONS.map((opt) => {
                  const active = timer === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      onClick={() => setTimer(opt.value)}
                      className={cn(
                        'min-h-[40px] rounded-xl border px-3 text-xs font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500',
                        active
                          ? 'border-slate-900 bg-slate-900 text-white dark:border-blue-500 dark:bg-blue-500 dark:text-slate-900'
                          : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800',
                      )}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </Card>

        {/* Topics */}
        <section aria-label="Topics" className="space-y-2">
          <h2 className="font-display text-base font-bold text-slate-900 dark:text-slate-50">
            Topics
          </h2>
          <TopicPicker
            subjects={track.subjects}
            selected={selected}
            onChange={setSelected}
            countFor={subjectsLoaded ? countFor : undefined}
          />
        </section>

        {/* Desktop inline footer */}
        <div className="hidden md:flex items-center justify-between gap-4 rounded-2xl border border-slate-100 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <span className="text-sm font-semibold tabular-nums text-slate-700 dark:text-slate-200">
            {summaryText}
          </span>
          <Button
            type="button"
            variant="primary"
            size="md"
            disabled={!canStart}
            onClick={handleStart}
          >
            <Play className="mr-2 h-4 w-4" aria-hidden />
            Start quiz
          </Button>
        </div>
      </div>

      {/* Sticky bottom bar on mobile */}
      <div className="md:hidden sticky bottom-0 z-30 -mx-4 mt-auto border-t border-slate-200 bg-white/95 px-4 py-3 backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/95">
        <div className="flex items-center justify-between gap-3">
          <span className="text-xs font-semibold tabular-nums text-slate-700 dark:text-slate-200">
            {summaryText}
          </span>
          <Button
            type="button"
            variant="primary"
            size="md"
            disabled={!canStart}
            onClick={handleStart}
            className="shrink-0"
          >
            <Play className="mr-1.5 h-4 w-4" aria-hidden />
            Start
          </Button>
        </div>
      </div>
    </PageWrapper>
  );
};

export default CustomQuiz;
