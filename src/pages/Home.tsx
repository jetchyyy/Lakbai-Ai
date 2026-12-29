import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Bot, CheckCircle2, ChevronRight, CalendarDays, ClipboardList, Flame, Zap, type LucideIcon } from 'lucide-react';
import { PageWrapper } from '../components/layout/PageWrapper';
import { Card } from '../components/common/Card';
import { MeanderField } from '../components/common/Greek';
import { Ody } from '../components/common/Ody';
import { ReferralPromoCard } from '../components/referral/ReferralPromoCard';
import { StudyPlanCard } from '../components/studyPlan/StudyPlanCard';
import subjectsData from '../data/subjects.json';
import { liveStreak } from '../lib/activity';
import { useSession } from '../lib/auth';
import { DAILY_CHALLENGE_COUNT, readDailyChallengeResult } from '../lib/dailyChallenge';
import { useDailyGoal } from '../lib/dailyGoal';
import { mockNav } from '../lib/mockNav';
import { useReviewSummary, type ReviewSummary } from '../lib/review';
import { useStudyPlan } from '../lib/studyPlanStore';
import { useTrack } from '../lib/tracks';
import type { QuizSession, UserStats } from '../types';

function readJson<T>(key: string, fallback: T): T {
  try {
    return (JSON.parse(localStorage.getItem(key) ?? 'null') as T) ?? fallback;
  } catch {
    return fallback;
  }
}

const count = (n: number, one: string, many = `${one}s`) => (n > 0 ? `${n} ${n === 1 ? one : many}` : null);

const breakdown = (r: ReviewSummary) =>
  [count(r.questions, 'past mistake'), count(r.cards, 'card'), count(r.fresh, 'new question')].filter(Boolean).join(' · ');

const heroButton =
  'inline-flex h-13 w-full items-center justify-center gap-2 rounded-xl px-6 text-base font-semibold transition active:scale-[0.98] sm:w-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white';

/** The one thing to do now: today's review, then whatever still helps once it's done. */
const TodayHero: React.FC<{ review: ReviewSummary; daily: { score: number; total: number } | null }> = ({ review, daily }) => {
  const next = !review.done
    ? { to: '/review', label: 'Start review' }
    : review.total > 0
      ? { to: '/review', label: `Review ${review.total} more` }
      : !daily
        ? { to: '/quiz?daily=1', label: 'Take the Daily Challenge' }
        : { to: '/play', label: 'Play a game' };
  return (
    <section aria-labelledby="today-title" className="relative mb-6 flex items-center gap-8 overflow-hidden rounded-3xl bg-navy p-6 text-warm-white ring-1 ring-slate-800 md:p-10">
      <MeanderField className="text-white/[0.045]" />
      <div className="relative z-10 min-w-0 flex-1">
        <p className="text-sm font-semibold text-orange-300">Today&rsquo;s review</p>
        <h1 id="today-title" className="mt-1 font-display text-3xl font-bold leading-tight tracking-tight md:text-4xl">
          {review.done ? 'Done for today' : `${review.total} items, about ${review.minutes} min`}
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-mist md:text-base">
          {review.done
            ? review.tomorrow > 0
              ? `${review.tomorrow} ${review.tomorrow === 1 ? 'item comes' : 'items come'} back tomorrow, before you forget ${review.tomorrow === 1 ? 'it' : 'them'}.`
              : 'New questions from your weak topics will be ready tomorrow.'
            : breakdown(review)}
        </p>
        <Link to={next.to} className={`${heroButton} mt-5 bg-blue-500 text-slate-900 hover:bg-blue-400`}>
          {next.label} <ArrowRight className="h-5 w-5" aria-hidden />
        </Link>
      </div>
      <Ody expression={review.done ? 'celebrate' : 'happy'} size={150} panel animated hopOnMount={review.done} className="relative hidden shrink-0 md:inline-flex" />
    </section>
  );
};

const Row: React.FC<{ to: string; icon: LucideIcon; title: string; note: string; done?: boolean }> = ({ to, icon: Icon, title, note, done }) => (
  <li>
    <Link
      to={to}
      className="flex items-center gap-4 px-4 py-3.5 transition-colors hover:bg-slate-50 active:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-500 md:px-5 dark:hover:bg-slate-800/50 dark:active:bg-slate-800"
    >
      {done ? <CheckCircle2 className="h-5 w-5 shrink-0 text-green-600" aria-hidden /> : <Icon className="h-5 w-5 shrink-0 text-blue-600 dark:text-blue-400" aria-hidden />}
      <span className="min-w-0 flex-1">
        <span className="block text-sm font-semibold text-slate-900 dark:text-slate-50">{title}</span>
        <span className="block truncate text-xs text-slate-500 dark:text-slate-400">{note}</span>
      </span>
      <ChevronRight className="h-4 w-4 shrink-0 text-slate-400" aria-hidden />
    </Link>
  </li>
);

export const Home: React.FC = () => {
  const { session } = useSession();
  const track = useTrack();
  const review = useReviewSummary(track);
  const goal = useDailyGoal();
  const daily = readDailyChallengeResult(track.id);
  const mock = mockNav(track.id);
  const { plan } = useStudyPlan();

  const { streak, recent } = useMemo(() => {
    const history = readJson<QuizSession[]>('cpa-quiz-history', []);
    const code = (Array.isArray(history) ? history : []).find((h) => (track.subjects as string[]).includes(h?.subjectId))?.subjectId ?? track.subjects[0];
    return {
      streak: liveStreak(readJson<UserStats | null>('cpa-user-stats', null)),
      recent: subjectsData.find((s) => s.code === code),
    };
  }, [track]);

  const goalPercent = Math.min(100, Math.round((goal.questions / goal.questionGoal) * 100));

  return (
    <PageWrapper>
      <div className="mx-auto w-full max-w-4xl">
        <TodayHero review={review} daily={daily} />

        <Card className="mb-6 flex items-center gap-5 p-4 md:p-5">
          <p className="flex shrink-0 items-center gap-2 text-sm font-semibold text-slate-800 dark:text-slate-100">
            <Flame className={`h-5 w-5 ${streak > 0 ? 'fill-amber-500 text-amber-500' : 'text-slate-400'}`} aria-hidden />
            {streak > 0 ? `${streak}-day streak` : 'Start a streak'}
          </p>
          <div className="min-w-0 flex-1">
            <p className="mb-1.5 text-right text-xs text-slate-600 dark:text-slate-300">
              <span className="font-semibold tabular-nums">{goal.questions} of {goal.questionGoal}</span> questions today
            </p>
            <div
              role="progressbar"
              aria-label="Daily question goal"
              aria-valuemin={0}
              aria-valuemax={goal.questionGoal}
              aria-valuenow={Math.min(goal.questions, goal.questionGoal)}
              className="h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800"
            >
              <div className="h-full rounded-full bg-teal-500" style={{ width: `${goalPercent}%` }} />
            </div>
          </div>
        </Card>

        {plan && <StudyPlanCard />}

        <h2 className="mb-3 font-display text-lg font-bold text-slate-900 dark:text-slate-50">Keep going</h2>
        <Card className="mb-8 overflow-hidden">
          <ul className="divide-y divide-slate-100 dark:divide-slate-800">
            {recent && <Row to={`/subjects?code=${recent.id}`} icon={BookOpen} title={`Study ${recent.code}`} note={recent.name} />}
            <Row
              to="/quiz?daily=1"
              icon={Zap}
              title="Daily Challenge"
              note={daily ? `Done today: ${daily.score} of ${daily.total}` : `${DAILY_CHALLENGE_COUNT} questions, the same set for everyone`}
              done={Boolean(daily)}
            />
            <Row to={mock.to} icon={ClipboardList} title={mock.label} note={`Test yourself under ${track.short} exam conditions`} />
            {!plan && <Row to="/study-plan/new" icon={CalendarDays} title="Create a study plan" note="Split your topics across the days until your exam" />}
            {session?.features.odyChat && <Row to="/ody" icon={Bot} title="Chat with Ody" note="Ask about a topic or plan your week" />}
          </ul>
        </Card>

        <ReferralPromoCard />
      </div>
    </PageWrapper>
  );
};
export default Home;
