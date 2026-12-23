import React, { useId, useMemo, useState } from 'react';
import { Check, ChevronDown } from 'lucide-react';
import subjectsData from '../../data/subjects.json';
import { topicsFor } from '../../lib/topics';
import { cn } from '../../lib/utils';
import type { SubjectCode } from '../../types';
import { Button } from '../common/Button';
import { Card } from '../common/Card';

export interface TopicSelection {
  subject: SubjectCode;
  topic: string;
}

export interface TopicPickerProps {
  subjects: SubjectCode[];
  selected: TopicSelection[];
  onChange: (next: TopicSelection[]) => void;
  countFor?: (subject: SubjectCode, topic: string) => number;
  subjectName?: (code: SubjectCode) => string;
}

const SUBJECT_NAMES: Record<string, string> = Object.fromEntries(
  (subjectsData as { code: string; name: string }[]).map((s) => [s.code, s.name]),
);

function selectionKey(subject: SubjectCode, topic: string): string {
  return `${subject}\0${topic}`;
}

/** Returns every syllabus topic across the given subjects in subject-then-syllabus order. */
export function allTopics(subjects: SubjectCode[]): TopicSelection[] {
  return subjects.flatMap((subject) =>
    topicsFor(subject).map((topic) => ({ subject, topic })),
  );
}

export const TopicPicker: React.FC<TopicPickerProps> = ({
  subjects,
  selected,
  onChange,
  countFor,
  subjectName,
}) => {
  const baseId = useId();
  const [expanded, setExpanded] = useState<Set<SubjectCode>>(
    () => new Set(subjects.slice(0, 1)),
  );

  const selectedKeys = useMemo(
    () => new Set(selected.map((item) => selectionKey(item.subject, item.topic))),
    [selected],
  );

  const isTopicDisabled = (subject: SubjectCode, topic: string): boolean =>
    countFor ? countFor(subject, topic) <= 0 : false;

  const subjectTopicsMap = useMemo(
    () =>
      new Map(
        subjects.map((subject) => [subject, topicsFor(subject)]),
      ),
    [subjects],
  );

  const totalAvailable = useMemo(() => {
    let count = 0;
    for (const subject of subjects) {
      const topics = subjectTopicsMap.get(subject) ?? [];
      for (const topic of topics) {
        if (!isTopicDisabled(subject, topic)) count += 1;
      }
    }
    return count;
  }, [subjects, subjectTopicsMap, countFor]);

  const totalSelectedInSubjects = useMemo(() => {
    let count = 0;
    for (const subject of subjects) {
      const topics = subjectTopicsMap.get(subject) ?? [];
      for (const topic of topics) {
        if (selectedKeys.has(selectionKey(subject, topic))) count += 1;
      }
    }
    return count;
  }, [subjects, subjectTopicsMap, selectedKeys]);

  const toggleSection = (subject: SubjectCode) => {
    setExpanded((prev) => {
      const next = new Set(prev);
      if (next.has(subject)) {
        next.delete(subject);
      } else {
        next.add(subject);
      }
      return next;
    });
  };

  const handleSelectAll = () => {
    const next: TopicSelection[] = [];
    for (const subject of subjects) {
      const topics = subjectTopicsMap.get(subject) ?? [];
      for (const topic of topics) {
        if (!isTopicDisabled(subject, topic)) {
          next.push({ subject, topic });
        }
      }
    }
    onChange(next);
  };

  const handleClearAll = () => {
    onChange([]);
  };

  const handleSelectSubjectAll = (subject: SubjectCode) => {
    const topics = subjectTopicsMap.get(subject) ?? [];
    const existing = selected.filter((item) => item.subject !== subject);
    const additions: TopicSelection[] = topics
      .filter((topic) => !isTopicDisabled(subject, topic))
      .map((topic) => ({ subject, topic }));
    onChange([...existing, ...additions]);
  };

  const handleSelectSubjectNone = (subject: SubjectCode) => {
    onChange(selected.filter((item) => item.subject !== subject));
  };

  const handleToggleTopic = (subject: SubjectCode, topic: string) => {
    const key = selectionKey(subject, topic);
    if (selectedKeys.has(key)) {
      onChange(
        selected.filter(
          (item) => !(item.subject === subject && item.topic === topic),
        ),
      );
    } else {
      onChange([...selected, { subject, topic }]);
    }
  };

  const getSubjectLabel = (code: SubjectCode): string =>
    subjectName?.(code) ?? SUBJECT_NAMES[code] ?? code;

  return (
    <div className="space-y-3">
      {/* Top compact action row */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 tabular-nums">
          {totalSelectedInSubjects} of {totalAvailable} selected
        </span>
        <div className="flex items-center gap-2">
          <Button
            type="button"
            variant="secondary"
            size="sm"
            onClick={handleSelectAll}
            disabled={totalAvailable === 0 || totalSelectedInSubjects === totalAvailable}
            className="min-h-[40px] px-3.5"
          >
            Select all
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={handleClearAll}
            disabled={selected.length === 0}
            className="min-h-[40px] px-3.5"
          >
            Clear
          </Button>
        </div>
      </div>

      {/* Collapsible subject sections */}
      <div className="space-y-2.5">
        {subjects.map((subject) => {
          const topics = subjectTopicsMap.get(subject) ?? [];
          const isOpen = expanded.has(subject);
          const panelId = `${baseId}-panel-${subject}`;
          const selectedCount = topics.filter((topic) =>
            selectedKeys.has(selectionKey(subject, topic)),
          ).length;
          const enabledCount = topics.filter(
            (topic) => !isTopicDisabled(subject, topic),
          ).length;
          const label = getSubjectLabel(subject);

          return (
            <Card key={subject} className="overflow-hidden">
              <div className="flex items-center gap-2 px-3 py-2 sm:px-4">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggleSection(subject)}
                  className="flex flex-1 min-w-0 items-center gap-2.5 min-h-[44px] text-left rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                >
                  <ChevronDown
                    className={cn(
                      'w-4 h-4 shrink-0 text-slate-400 dark:text-slate-500 transition-transform duration-200',
                      isOpen && 'rotate-180',
                    )}
                    aria-hidden="true"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="font-display font-bold text-sm text-slate-800 dark:text-slate-100 leading-snug">
                      {label}
                    </div>
                    <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400 tabular-nums">
                      {selectedCount} of {topics.length} selected
                    </div>
                  </div>
                </button>

                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleSelectSubjectAll(subject)}
                    disabled={enabledCount === 0 || selectedCount === enabledCount}
                    aria-label={`Select all topics in ${label}`}
                    className="min-h-[40px] px-2.5 rounded-lg text-xs font-semibold text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-950/30 disabled:opacity-40 disabled:cursor-not-allowed transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                  >
                    All
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSelectSubjectNone(subject)}
                    disabled={selectedCount === 0}
                    aria-label={`Clear all topics in ${label}`}
                    className="min-h-[40px] px-2.5 rounded-lg text-xs font-semibold text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                  >
                    None
                  </button>
                </div>
              </div>

              {isOpen && (
                <div
                  id={panelId}
                  className="border-t border-slate-100 dark:border-slate-800 px-2 py-2 sm:px-3 space-y-1"
                >
                  {topics.length === 0 ? (
                    <p className="px-2 py-3 text-xs text-slate-500 dark:text-slate-400">
                      No syllabus topics available.
                    </p>
                  ) : (
                    topics.map((topic, idx) => {
                      const count = countFor ? countFor(subject, topic) : undefined;
                      const disabled = count !== undefined && count <= 0;
                      const checked = selectedKeys.has(selectionKey(subject, topic));
                      const inputId = `${baseId}-${subject}-${idx}`;

                      return (
                        <label
                          key={topic}
                          htmlFor={inputId}
                          className={cn(
                            'flex items-center justify-between gap-3 min-h-[44px] px-2.5 py-2 rounded-xl text-xs sm:text-sm transition-colors select-none',
                            disabled
                              ? 'opacity-45 cursor-not-allowed text-slate-400 dark:text-slate-500'
                              : 'cursor-pointer text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800/60',
                            checked && !disabled && 'bg-blue-50/60 dark:bg-blue-950/20',
                          )}
                        >
                          <span className="flex items-center gap-3 min-w-0 flex-1">
                            <input
                              id={inputId}
                              type="checkbox"
                              checked={checked}
                              disabled={disabled}
                              onChange={() => handleToggleTopic(subject, topic)}
                              className="peer sr-only"
                            />
                            <span
                              aria-hidden="true"
                              className={cn(
                                'flex items-center justify-center w-5 h-5 rounded-md border shrink-0 transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-blue-500 peer-focus-visible:ring-offset-2 dark:peer-focus-visible:ring-offset-slate-900',
                                checked
                                  ? 'bg-slate-900 border-slate-900 dark:bg-blue-500 dark:border-blue-500'
                                  : 'bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-600',
                              )}
                            >
                              {checked && (
                                <Check
                                  className="w-3.5 h-3.5 text-white dark:text-slate-900"
                                  strokeWidth={3}
                                />
                              )}
                            </span>
                            <span className="leading-snug break-words">{topic}</span>
                          </span>

                          {count !== undefined && (
                            <span className="shrink-0 text-[11px] font-semibold tabular-nums text-slate-500 dark:text-slate-400">
                              {count} Qs
                            </span>
                          )}
                        </label>
                      );
                    })
                  )}
                </div>
              )}
            </Card>
          );
        })}
      </div>
    </div>
  );
};

export default TopicPicker;
