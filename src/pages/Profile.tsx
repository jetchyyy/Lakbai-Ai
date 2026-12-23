import React, { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  Activity,
  AlertCircle,
  BarChart2,
  Bell,
  ChevronRight,
  ClipboardList,
  Crown,
  Flame,
  Gift,
  LogOut,
  Menu,
  MessageSquareHeart,
  Settings as SettingsIcon,
  Trophy,
  type LucideIcon,
} from 'lucide-react';
import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { PageWrapper } from '../components/layout/PageWrapper';
import { Card } from '../components/common/Card';
import { EditProfileDialog } from '../components/profile/EditProfileDialog';
import { initialsOf, useSession } from '../lib/auth';
import { liveStreak } from '../lib/activity';
import { requestLeave, useDailyGoal } from '../lib/dailyGoal';
import { activityItems, monthDays, relativeDay, weeklyTotals, type ActivityItem } from '../lib/profileStats';
import { inviteLink, proDaysLeft } from '../lib/referral';
import { wrappedStats } from '../lib/wrapped';
import { loadProgress, trackXp } from '../game/progress';
import { rankForXp } from '../game/xp';
import { IS_STORE_APP } from '../lib/storeApp';
import { trackTotals } from '../lib/trackStats';
import { subjectsOf, useTrack } from '../lib/tracks';
import { useWhatsNew } from '../lib/whatsNew';
import { api } from '../lib/api';
import { cn } from '../lib/utils';
import { useTheme } from '../hooks/useTheme';
import type { DailyActivity, QuizSession, SubjectCode, UserStats } from '../types';
import type { ReferralsResponse } from '../shared/sync-keys';

type Tab = 'progress' | 'activities' | 'more';
const TABS: { id: Tab; label: string; icon: LucideIcon }[] = [
  { id: 'progress', label: 'Progress', icon: BarChart2 },
  { id: 'activities', label: 'Activities', icon: Activity },
  { id: 'more', label: 'More', icon: Menu },
];

const readJson = <T,>(key: string, fallback: T): T => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
};

const duration = (minutes: number) => {
  if (minutes < 60) return `${minutes}m`;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return m ? `${h}h ${m}m` : `${h}h`;
};

/** The signed-in reviewee's profile: progress, past quizzes and account links (Strava-style). */
const Profile: React.FC = () => {
  const { session } = useSession();
  const track = useTrack();
  const [params, setParams] = useSearchParams();
  const tab: Tab = (['progress', 'activities', 'more'] as const).find((t) => t === params.get('tab')) ?? 'progress';
  const [editing, setEditing] = useState(false);
  const [sharing, setSharing] = useState(false);
  const [shareNote, setShareNote] = useState<string | null>(null);
  const isPro = proDaysLeft(session?.proUntil) > 0;

  const data = useMemo(() => {
    const stats = readJson<Partial<UserStats> | null>('cpa-user-stats', null);
    const activity = readJson<DailyActivity[]>('cpa-daily-activity', []);
    const history = readJson<QuizSession[]>('cpa-quiz-history', []);
    const totals = trackTotals(track, localStorage);
    return {
      answered: totals.answered,
      accuracy: totals.answered ? Math.round((totals.correct / totals.answered) * 100) : null,
      minutes: stats?.totalStudyTime ?? 0,
      streak: liveStreak(stats ? { streak: stats.streak ?? 0, lastActiveDate: stats.lastActiveDate ?? null } : null),
      weeks: weeklyTotals(activity),
      month: monthDays(activity),
      items: activityItems(history, track.subjects),
    };
  }, [track]);

  const share = async () => {
    if (sharing) return;
    setSharing(true);
    setShareNote(null);
    try {
      const code = await api<ReferralsResponse>('/api/referrals').then((r) => r.code).catch(() => null);
      const progress = loadProgress(localStorage);
      const wrapped = wrappedStats(
        readJson<DailyActivity[]>('cpa-daily-activity', []),
        subjectsOf(track).map((sub) => ({ code: sub.code, name: sub.name, answered: progress.subjectStats[sub.code as SubjectCode]?.answered ?? 0 })),
      );
      // Loaded on tap: the card and QR code aren't needed until then.
      const { shareProfileCard } = await import('../lib/shareCard');
      const result = await shareProfileCard(
        {
          name: session?.name ?? '',
          initials: session ? initialsOf(session) : '',
          license: track.short,
          rank: rankForXp(trackXp(progress, track.id), track.id).rank.name,
          wrapped,
        },
        code ? inviteLink(code) : window.location.origin,
      );
      if (result === 'downloaded') setShareNote('Saved your Wrapped card as an image. Post it anywhere.');
    } finally {
      setSharing(false);
    }
  };

  const name = session?.name || `${track.short} reviewee`;

  return (
    <PageWrapper>
      <div className="max-w-2xl w-full mx-auto">
        {/* Header */}
        <div className="flex items-center gap-4">
          <div className="w-20 h-20 shrink-0 rounded-full bg-blue-500 text-slate-900 grid place-items-center font-display font-bold text-2xl">
            {session ? initialsOf(session) : 'PH'}
          </div>
          <div className="min-w-0">
            <h1 className="font-display font-bold text-2xl text-slate-900 dark:text-slate-50 truncate flex items-center gap-2">
              {name}
              {isPro && (
                <span className="shrink-0 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-blue-50 dark:bg-blue-950/50 text-blue-700 dark:text-blue-300 text-[11px] font-bold uppercase tracking-wider">
                  <Crown className="w-3 h-3" aria-hidden /> Pro
                </span>
              )}
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400">{track.name}</p>
          </div>
        </div>
        <p className="mt-4 text-sm text-slate-700 dark:text-slate-200">
          <strong>{data.streak}</strong> day streak <span className="text-slate-400" aria-hidden>·</span>{' '}
          <strong>{data.answered.toLocaleString('en-PH')}</strong> questions answered
        </p>

        <div className="grid grid-cols-2 gap-3 mt-4">
          <button
            type="button"
            onClick={() => setEditing(true)}
            className="h-11 rounded-full border border-slate-300 dark:border-slate-700 text-sm font-semibold text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            Edit profile
          </button>
          <button
            type="button"
            onClick={share}
            disabled={sharing}
            className="h-11 rounded-full border border-slate-300 dark:border-slate-700 text-sm font-semibold text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-60"
          >
            {sharing ? 'Preparing…' : 'Share profile'}
          </button>
        </div>
        {shareNote && <p role="status" className="text-xs text-slate-500 mt-2 text-center">{shareNote}</p>}

        {/* Tabs */}
        <div role="tablist" aria-label="Profile" className="grid grid-cols-3 mt-6 border-b border-slate-200 dark:border-slate-800">
          {TABS.map(({ id, label, icon: Icon }) => {
            const active = id === tab;
            return (
              <button
                key={id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setParams(id === 'progress' ? {} : { tab: id }, { replace: true })}
                className={cn(
                  'flex flex-col items-center gap-1 pt-2 pb-2.5 text-sm font-semibold border-b-[3px] -mb-px transition-colors',
                  active
                    ? 'border-[#FF6F07] text-slate-900 dark:text-slate-50'
                    : 'border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200',
                )}
              >
                <Icon className="w-6 h-6" aria-hidden />
                {label}
              </button>
            );
          })}
        </div>

        <div role="tabpanel" className="mt-4 space-y-4">
          {tab === 'progress' && <ProgressTab weeks={data.weeks} month={data.month} streak={data.streak} />}
          {tab === 'activities' && <ActivitiesTab items={data.items} subjectNames={subjectsOf(track)} />}
          {tab === 'more' && <MoreTab />}
        </div>
      </div>
      {editing && <EditProfileDialog onClose={() => setEditing(false)} />}
    </PageWrapper>
  );
};

const ProgressTab: React.FC<{
  weeks: ReturnType<typeof weeklyTotals>;
  month: ReturnType<typeof monthDays>;
  streak: number;
}> = ({ weeks, month, streak }) => {
  const dark = useTheme().theme === 'dark';
  const now = weeks[weeks.length - 1];
  const chart = weeks.map((w) => {
    const d = new Date(`${w.start}T00:00:00`);
    return {
      label: d.getDate() <= 7 ? d.toLocaleDateString('en-PH', { month: 'short' }).toUpperCase() : '',
      week: `Week of ${d.toLocaleDateString('en-PH', { month: 'short', day: 'numeric' })}`,
      questions: w.questions,
    };
  });
  // Monday-first calendar: blank cells before the 1st.
  const lead = month.length ? (new Date(`${month[0].date}T00:00:00`).getDay() + 6) % 7 : 0;
  const monthName = new Date().toLocaleDateString('en-PH', { month: 'long' });

  return (
    <>
      <Card className="p-5">
        <h2 className="font-display font-bold text-lg text-slate-900 dark:text-slate-50">This week</h2>
        <dl className="grid grid-cols-3 gap-3 mt-3">
          <Stat label="Questions" value={now.questions.toLocaleString('en-PH')} />
          <Stat label="Time" value={duration(now.minutes)} />
          <Stat label="Days active" value={`${now.activeDays}/7`} />
        </dl>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-5 mb-1">Questions per week, past 12 weeks</p>
        <div className="h-44 -mx-2">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chart} margin={{ top: 8, right: 8, left: -24, bottom: 0 }}>
              <CartesianGrid stroke={dark ? '#1e293b' : '#EFEDE7'} vertical={false} />
              <XAxis dataKey="label" interval={0} tick={{ fill: '#8792A3', fontSize: 10, fontWeight: 700 }} axisLine={false} tickLine={false} />
              <YAxis allowDecimals={false} tick={{ fill: '#8792A3', fontSize: 10 }} axisLine={false} tickLine={false} />
              <Tooltip
                labelFormatter={(_, p) => (p?.[0]?.payload as { week?: string } | undefined)?.week ?? ''}
                contentStyle={{ backgroundColor: '#152839', border: 'none', borderRadius: 8, color: '#F9F8F3', fontSize: 11, fontWeight: 700 }}
              />
              <Line
                type="linear"
                dataKey="questions"
                name="Questions"
                stroke="#FF6F07"
                strokeWidth={2.5}
                dot={{ r: 3.5, fill: dark ? '#0f172a' : '#fff', stroke: '#FF6F07', strokeWidth: 2 }}
                activeDot={{ r: 5, fill: '#FF6F07' }}
                isAnimationActive={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </Card>

      <Card className="p-5">
        <div className="flex items-center justify-between">
          <h2 className="font-display font-bold text-lg text-slate-900 dark:text-slate-50">Streak</h2>
          <span className="text-sm text-slate-500 dark:text-slate-400">{monthName}</span>
        </div>
        <div className="flex items-center gap-6 mt-3">
          <div className="flex flex-col items-center shrink-0">
            <div className="relative grid place-items-center">
              <Flame className={cn('w-20 h-20', streak > 0 ? 'text-[#FF6F07] fill-[#FF6F07]' : 'text-slate-400 fill-slate-400')} aria-hidden />
              <span className="absolute inset-0 grid place-items-center pt-4 font-display font-extrabold text-2xl text-white">{streak}</span>
            </div>
            <span className="font-display font-bold text-slate-600 dark:text-slate-300">{streak === 1 ? 'Day' : 'Days'}</span>
          </div>
          <div className="ml-auto grid grid-cols-7 gap-1.5" aria-label={`Days studied in ${monthName}`}>
            {Array.from({ length: lead }, (_, i) => <span key={`b${i}`} className="w-5 h-5" />)}
            {month.map((d) => (
              <span
                key={d.date}
                title={d.date}
                className={cn(
                  'w-5 h-5 rounded-full',
                  d.active
                    ? 'bg-[#FF6F07]'
                    : d.future
                      ? 'border border-slate-200 dark:border-slate-700'
                      : 'bg-slate-200 dark:bg-slate-700',
                )}
              />
            ))}
          </div>
        </div>
      </Card>

      <Link to="/analytics" className="flex items-center justify-center gap-1 py-2 text-sm font-semibold text-[#b8470a] dark:text-[#ff8a3d] hover:underline">
        See full analytics <ChevronRight className="w-4 h-4" aria-hidden />
      </Link>
    </>
  );
};

const Stat: React.FC<{ label: string; value: string }> = ({ label, value }) => (
  <div>
    <dt className="text-xs text-slate-500 dark:text-slate-400">{label}</dt>
    <dd className="font-display font-bold text-xl text-slate-900 dark:text-slate-50 mt-0.5">{value}</dd>
  </div>
);

const ActivitiesTab: React.FC<{ items: ActivityItem[]; subjectNames: { code: string; name: string }[] }> = ({ items, subjectNames }) => {
  if (!items.length) {
    return (
      <Card className="p-6 text-center">
        <ClipboardList className="w-8 h-8 mx-auto text-slate-400" aria-hidden />
        <p className="font-semibold text-slate-800 dark:text-slate-100 mt-2">No quizzes yet</p>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Finished quizzes and mock exams show up here.</p>
        <Link to="/subjects" className="inline-flex mt-4 h-10 px-4 items-center rounded-xl bg-blue-500 hover:bg-blue-400 text-slate-900 text-sm font-semibold">
          Start a quiz
        </Link>
      </Card>
    );
  }
  const nameOf = (code: string | null) => subjectNames.find((s) => s.code === code)?.name ?? code ?? '';
  return (
    <ol className="space-y-3">
      {items.map((a) => {
        const pct = a.total ? Math.round((a.correct / a.total) * 100) : 0;
        const kind = a.isMock ? 'Mock exam' : 'Quiz';
        const title = a.label ?? (a.subject ? nameOf(a.subject) : 'All subjects');
        return (
          <li key={a.id}>
            <Card className="p-4">
              <p className="text-xs text-slate-500 dark:text-slate-400">{relativeDay(a.timestamp)} · {kind}</p>
              <h3 className="font-display font-bold text-base text-slate-900 dark:text-slate-50 mt-0.5">{title}</h3>
              <dl className="grid grid-cols-3 gap-3 mt-3">
                <Stat label="Score" value={`${a.correct}/${a.total}`} />
                <Stat label="Accuracy" value={`${pct}%`} />
                <Stat label="Time" value={duration(Math.max(1, Math.round(a.seconds / 60)))} />
              </dl>
            </Card>
          </li>
        );
      })}
    </ol>
  );
};

const MoreTab: React.FC = () => {
  const { signOut } = useSession();
  const goal = useDailyGoal();
  const { unseen } = useWhatsNew();
  const links: { to: string; label: string; icon: LucideIcon; dot?: boolean }[] = [
    { to: '/analytics', label: 'Analytics', icon: BarChart2 },
    { to: '/mistakes', label: 'Mistakes', icon: AlertCircle },
    { to: '/leaderboard', label: 'Leaderboard', icon: Trophy },
    { to: '/notifications', label: 'Notifications', icon: Bell, dot: unseen },
    { to: '/refer', label: 'Refer & earn Pro', icon: Gift },
    ...(IS_STORE_APP ? [] : [{ to: '/plans', label: 'Plans', icon: Crown }]),
    { to: '/feedback', label: 'Send feedback', icon: MessageSquareHeart },
    { to: '/settings', label: 'Settings', icon: SettingsIcon },
  ];
  return (
    <Card className="divide-y divide-slate-100 dark:divide-slate-800 overflow-hidden">
      {links.map(({ to, label, icon: Icon, dot }) => (
        <Link key={to} to={to} className="flex items-center gap-3 px-5 py-4 text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800/50">
          <Icon className="w-5 h-5 text-slate-500" aria-hidden />
          <span className="flex-1">{label}</span>
          {dot && <span className="w-2 h-2 rounded-full bg-red-500" role="img" aria-label="Unread" />}
          <ChevronRight className="w-4 h-4 text-slate-400" aria-hidden />
        </Link>
      ))}
      <button
        type="button"
        onClick={() => requestLeave(signOut, goal.questionsDone)}
        className="w-full flex items-center gap-3 px-5 py-4 text-sm font-medium text-red-600 dark:text-red-400 hover:bg-slate-50 dark:hover:bg-slate-800/50"
      >
        <LogOut className="w-5 h-5" aria-hidden /> Log out
      </button>
    </Card>
  );
};

export default Profile;
