import { useState, useEffect, useCallback, useRef } from 'react';
import { Question, QuizSession, Bookmark } from '../types';
import { useLocalStorage } from './useLocalStorage';
import { logMistake, logMistakes, recordStudyActivity } from '../lib/activity';
import { subjectOf } from '../data/questionBank';
import { slimQuestion } from '../lib/history';
import { isCorrectAnswer, isSata, toggleOption } from '../lib/sata';
import { recordEvents } from '../game/store';
import type { GameEvent } from '../game/missions';
import { markTopicPracticed } from '../lib/studyPlanStore';
import type { SubjectCode } from '../types';

export function useQuiz(
  subjectId: string,
  questions: Question[],
  isMock = false,
  totalTimeLimit = 0,
  sessionLabel?: string,
) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [isAnswered, setIsAnswered] = useState<Record<number, boolean>>({});
  const [bookmarks, setBookmarks] = useLocalStorage<Bookmark[]>('cpa-bookmarks', []);
  const [history, setHistory] = useLocalStorage<QuizSession[]>('cpa-quiz-history', []);
  
  // Timer State
  const [timeSpent, setTimeSpent] = useState(0);
  const [timeLeft, setTimeLeft] = useState(totalTimeLimit > 0 ? totalTimeLimit : 0);
  const [isPaused, setIsPaused] = useState(false);
  const [isFinished, setIsFinished] = useState(false);
  const recordedRef = useRef(false);

  useEffect(() => {
    setTimeLeft(totalTimeLimit > 0 ? totalTimeLimit : 0);
  }, [totalTimeLimit]);

  // Sync Timer countdown
  useEffect(() => {
    if (isFinished || isPaused) return;

    const timer = setInterval(() => {
      setTimeSpent((prev) => prev + 1);
      if (totalTimeLimit > 0) {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            setIsFinished(true);
            clearInterval(timer);
            return 0;
          }
          return prev - 1;
        });
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [isFinished, isPaused, totalTimeLimit]);

  const selectAnswer = (questionIdx: number, optionIdx: number) => {
    if (isFinished) return;
    // For normal quiz mode, once verified, cannot change
    if (!isMock && isAnswered[questionIdx]) return;

    // Select-all-that-apply: each tap flips one option in the bitmask (see lib/sata.ts).
    const q = questions[questionIdx];
    if (q && isSata(q)) {
      setSelectedAnswers((prev) => {
        const next = toggleOption(prev[questionIdx], optionIdx);
        const { [questionIdx]: _old, ...rest } = prev;
        return next === undefined ? rest : { ...rest, [questionIdx]: next };
      });
      return;
    }

    setSelectedAnswers((prev) => ({
      ...prev,
      [questionIdx]: optionIdx,
    }));
  };

  const verifyAnswer = (questionIdx: number) => {
    if (isFinished || isMock) return;
    setIsAnswered((prev) => ({
      ...prev,
      [questionIdx]: true,
    }));

    const question = questions[questionIdx];
    const chosen = selectedAnswers[questionIdx];
    
    // Add to mistakes if incorrect
    if (chosen !== undefined && !isCorrectAnswer(question, chosen)) {
      addMistake(question.id, chosen);
    }
  };

  const addMistake = (questionId: string, userAnswer: number) => {
    logMistake({ questionId, subjectCode: subjectOf(questionId), userAnswer });
  };

  const toggleBookmark = (questionId: string) => {
    setBookmarks((prev) => {
      const exists = prev.some((b) => b.questionId === questionId);
      if (exists) {
        return prev.filter((b) => b.questionId !== questionId);
      } else {
        return [
          ...prev,
          {
            questionId,
            subjectCode: subjectOf(questionId) || subjectId.toUpperCase(),
            timestamp: Date.now(),
          },
        ];
      }
    });
  };

  const isBookmarked = (questionId: string) => {
    return bookmarks.some((b) => b.questionId === questionId);
  };

  // Calculations for final scoring
  const calculateScore = useCallback(() => {
    let score = 0;
    questions.forEach((q, idx) => {
      if (isCorrectAnswer(q, selectedAnswers[idx])) {
        score++;
      }
    });
    return score;
  }, [questions, selectedAnswers]);

  /** Every wrong answer so far goes to Mistakes and Today's Review. */
  const logWrongAnswers = () => {
    logMistakes(
      questions.flatMap((q, idx) => {
        const chosen = selectedAnswers[idx];
        return chosen !== undefined && !isCorrectAnswer(q, chosen) ? [{ questionId: q.id, subjectCode: subjectOf(q.id), userAnswer: chosen }] : [];
      }),
    );
  };

  const recordPartialProgress = () => {
    if (recordedRef.current) return;
    const answeredCount = Object.keys(selectedAnswers).length;
    if (answeredCount === 0) return;
    recordedRef.current = true;
    setIsPaused(true);
    logWrongAnswers();

    const finalScore = calculateScore();
    recordStudyActivity({
      questionsAnswered: answeredCount,
      correct: finalScore,
      seconds: timeSpent,
    });

    let combo = 0;
    const events: GameEvent[] = [];
    questions.forEach((q, idx) => {
      const chosen = selectedAnswers[idx];
      if (chosen === undefined) return;
      const correct = isCorrectAnswer(q, chosen);
      combo = correct ? combo + 1 : 0;
      events.push({ type: 'answer', subject: subjectOf(q.id), category: q.category ?? 'theory', correct, combo, source: isMock ? 'mock' : 'quiz' });
    });
    recordEvents(events);
  };

  const finishQuiz = () => {
    setIsFinished(true);
    const finalScore = calculateScore();

    logWrongAnswers();

    // Save session to history
    const session: QuizSession = {
      id: `session-${Date.now()}`,
      subjectId: subjectId.toUpperCase(),
      ...(sessionLabel ? { label: sessionLabel } : {}),
      isMock,
      questions: questions.map(slimQuestion),
      userAnswers: selectedAnswers,
      score: finalScore,
      timeSpent,
      totalTime: totalTimeLimit > 0 ? totalTimeLimit : 0,
      timestamp: Date.now(),
      isCompleted: true,
    };

    setHistory((prev) => [session, ...prev]);

    if (!recordedRef.current) {
      recordedRef.current = true;
      // Update streak, daily activity and totals (shared with the games)
      recordStudyActivity({
        questionsAnswered: Object.keys(selectedAnswers).length,
        correct: finalScore,
        seconds: timeSpent,
      });

      // XP for each answered question, with combos for consecutive correct answers
      let combo = 0;
      const events: GameEvent[] = [];
      const topicCounts = new Map<string, { subject: SubjectCode; topic: string; count: number }>();
      questions.forEach((q, idx) => {
        const chosen = selectedAnswers[idx];
        if (chosen === undefined) return;
        const correct = isCorrectAnswer(q, chosen);
        combo = correct ? combo + 1 : 0;
        const sub = subjectOf(q.id);
        events.push({ type: 'answer', subject: sub, category: q.category ?? 'theory', correct, combo, source: isMock ? 'mock' : 'quiz' });
        if (q.topic) {
          const mapKey = `${sub}|${q.topic}`;
          const entry = topicCounts.get(mapKey);
          if (entry) entry.count += 1;
          else topicCounts.set(mapKey, { subject: sub, topic: q.topic, count: 1 });
        }
      });
      recordEvents(events);
      for (const { subject, topic, count } of topicCounts.values()) {
        markTopicPracticed(subject, topic, count);
      }
    }
  };

  return {
    currentIdx,
    setCurrentIdx,
    selectedAnswers,
    selectAnswer,
    isAnswered,
    verifyAnswer,
    toggleBookmark,
    isBookmarked,
    finishQuiz,
    recordPartialProgress,
    isFinished,
    isPaused,
    setIsPaused,
    timeSpent,
    timeLeft,
    score: calculateScore(),
    totalQuestions: questions.length,
    bookmarks,
  };
}
export default useQuiz;
