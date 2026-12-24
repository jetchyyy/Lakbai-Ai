import { StudyPlanCard } from '../components/studyPlan/StudyPlanCard';
import React, { useState, useEffect } from 'react';
import { isEngineeringBoardId } from '../lib/engineeringBoards';
import { motion, useReducedMotion } from 'framer-motion';
import { STUDY_TIME_GOAL_MINUTES } from '../game/coins';
import { liveStreak, todayActivity } from '../lib/activity';
import { trackTotals } from '../lib/trackStats';
import { Link, useNavigate } from 'react-router-dom';
import {
  Flame,
  Target,
  Clock,
  ArrowRight,
  Bookmark,
  BookOpen,
  Award,
  AlertCircle,
  Lock,
  Trophy,
} from 'lucide-react';
import { useSession } from '../lib/auth';
import { useIsPro } from '../lib/plan';
import { PageWrapper } from '../components/layout/PageWrapper';
import { ReferralPromoCard } from '../components/referral/ReferralPromoCard';
import { Card } from '../components/common/Card';
import { AnimatedIcon } from '../components/common/AnimatedIcon';
import { Ody } from '../components/common/Ody';
import { MeanderField } from '../components/common/Greek';
import { DEFAULT_DAILY_QUESTIONS, useProfile } from '../lib/profile';
import { Button } from '../components/common/Button';
import { StatisticsCard } from '../components/cards/StatisticsCard';
import { SubjectCard } from '../components/cards/SubjectCard';
import subjectsData from '../data/subjects.json';
import { subjectsOf, useTrack } from '../lib/tracks';
import { isAccountingTrack } from '../game/catalog';
import { DAILY_CHALLENGE_COUNT, readDailyChallengeResult } from '../lib/dailyChallenge';
import { DURATION, EASE, EASE_EXPO } from '../lib/motion';
import { useMotionLevel } from '../hooks/useMotionLevel';
import { Subject, UserStats, QuizSession } from '../types';

const HeroWords: React.FC<{ text: string; delay?: number; reduced?: boolean }> = ({
  text,
  delay = 0.06,
  reduced = false,
}) => {
  if (reduced) return <>{text}</>;
  const words = text.split(' ');
  return (
    <>
      {words.map((word, i) => (
        <React.Fragment key={`${word}-${i}`}>
          <span className="inline-block overflow-hidden align-bottom pb-[0.08em] -mb-[0.08em]">
            <motion.span
              className="inline-block"
              initial={{ y: '105%', opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.55, delay: delay + i * 0.045, ease: EASE_EXPO }}
            >
              {word}
            </motion.span>
          </span>
          {i < words.length - 1 ? ' ' : null}
        </React.Fragment>
      ))}
    </>
  );
};

export const Home: React.FC = () => {
  const navigate = useNavigate();
  const { session } = useSession();
  const isPro = useIsPro();
  const showOdyChat = Boolean(session?.features.odyChat);
  const isOdyAllowed = isPro || session?.role === 'admin';
  const { profile } = useProfile();
  const track = useTrack();
  const trackSubjects = subjectsOf(track);
  const dailyGoal = profile?.dailyQuestions ?? DEFAULT_DAILY_QUESTIONS;
  const dailyResult = readDailyChallengeResult(track.id);
  const [motionLevel] = useMotionLevel();
  const osReduce = useReducedMotion();
  const reduceMotion = Boolean(osReduce) || motionLevel === 'off';
  const [stats, setStats] = useState<UserStats>({
    streak: 0,
    lastActiveDate: null,
    totalStudyTime: 0,
    totalQuestionsAttempted: 0,
    totalCorrectQuestions: 0,
  });
  
  // Daily goals count today only; the totals above are all-time.
  const [today, setToday] = useState({ minutes: 0, questionsSolved: 0 });
  const [history, setHistory] = useState<QuizSession[]>([]);
  const [bookmarksCount, setBookmarksCount] = useState(0);

  // Tips of the day array
  const accountingTips = [
    { title: "Master T-Accounts", text: "Whenever you solve complex FAR or AFAR problems, quickly sketch a T-Account. Visualizing debits and credits prevents sign errors." },
    { title: "Focus on Tax Thresholds", text: "Taxation questions love testing specific threshold numbers (like the P3M VAT limit or P250k individual exemption). Keep a summary sheet handy!" },
    { title: "Statute of Frauds Tip", text: "Under RFBT, remember that contracts covered by the Statute of Frauds are still valid, they are just unenforceable in court if not in writing." },
    { title: "Audit Opinion Hierarchy", text: "Remember: Material misstatement + Pervasive = Adverse. Material scope limitation + Pervasive = Disclaimer of Opinion." },
    { title: "CVP Relationships", text: "Contribution Margin (CM) represents selling price minus variable costs. At the breakeven point, total CM exactly equals total fixed costs." }
  ];
  const generalTips = [
    { title: "Read Every Rationale", text: "After each question, read why the right choice fits and why the other three options fall short. Rationales lock in concepts faster than scores." },
    { title: "Clear Your Mistakes Pool", text: "Revisit missed questions within 24 hours. Fixing a weak topic early prevents the same error from showing up on mock day." },
    { title: "Mix Theory and Scenarios", text: "Alternate quick flashcard drills with full situational questions so you build both recall speed and clinical or exam judgment." },
    { title: "Pace Your Mock Sittings", text: "Use timed practice to build a steady rhythm—flag tough items, keep moving, and leave a few minutes to double-check your answers." },
    { title: "Stay Consistent Daily", text: "Short, focused daily sessions beat marathon cramming. Hit your daily question goal to keep your streak and recall sharp." }
  ];
  const studyTips = isAccountingTrack(track.id) ? accountingTips : generalTips;

  const [activeTip, setActiveTip] = useState(0);

  useEffect(() => {
    // Read statistics from LocalStorage
    try {
      const storedStats = localStorage.getItem('cpa-user-stats');
      if (storedStats) setStats(JSON.parse(storedStats));
      setToday(todayActivity());

      const storedHistory = localStorage.getItem('cpa-quiz-history');
      if (storedHistory) setHistory(JSON.parse(storedHistory));


      const storedBookmarks = localStorage.getItem('cpa-bookmarks');
      if (storedBookmarks) setBookmarksCount(JSON.parse(storedBookmarks).length);
    } catch (e) {
      console.error("Error reading dashboard local storage data", e);
    }

    // Pick a random study tip
    setActiveTip(Math.floor(Math.random() * studyTips.length));
  }, []);

  // Compute overall completion metric (ratio of subjects studied or quizzes done)
  // Answered, accuracy and mistakes count the active license only; the streak is account-wide.
  const { answered, correct, mistakes: mistakesCount } = trackTotals(track, localStorage);
  const accuracy = answered > 0 ? Math.round((correct / answered) * 100) : 0;
  const streak = liveStreak(stats);

  // Find recently studied subject code
  const recentSubjectCode = history.find((h) => (track.subjects as string[]).includes(h.subjectId))?.subjectId ?? null;
  const recentSubject = subjectsData.find(s => s.code === recentSubjectCode) as Subject | undefined;

  const mobileHeading = dailyResult
    ? `Challenge Complete · ${dailyResult.score}/${dailyResult.total}`
    : "Today's Daily Challenge";
  const desktopHeading = dailyResult
    ? `Daily Challenge Complete · ${dailyResult.score}/${dailyResult.total}`
    : `Today's ${track.short} Daily Challenge`;

  return (
    <PageWrapper>
      {/* Daily Challenge Banner */}
      <div className="relative overflow-hidden bg-navy rounded-3xl p-5 md:p-10 text-warm-white mb-8 ring-1 ring-slate-800 flex items-center gap-8">
        <MeanderField className="text-white/[0.045]" />

        {/* Mobile Ody badge (64px on warm-white panel, top-right) */}
        <Ody
          expression={dailyResult ? 'celebrate' : 'happy'}
          size={64}
          panel
          animated
          hopOnMount={Boolean(dailyResult)}
          className="absolute top-5 right-5 z-20 md:hidden"
        />

        <div className="relative z-10 w-full min-w-0 md:flex-1 max-w-2xl text-left">
          <div className="pr-24 min-h-[84px] md:pr-0 md:min-h-0">
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: DURATION.base, ease: EASE }}
              className="inline-flex items-center gap-1.5 px-2.5 md:px-3 py-1 rounded-full bg-white/10 text-orange-300 text-[10.5px] md:text-[11px] font-bold uppercase tracking-wider mb-3 max-w-full"
            >
              <AnimatedIcon icon={Flame} preset="flame" idle iconClassName="w-3.5 h-3.5" />
              <span>Daily Challenge &middot; {track.short}</span>
            </motion.div>
            <h2 className="font-display font-bold text-2xl md:text-4xl tracking-tight leading-tight mb-2">
              <span className="md:hidden">
                <HeroWords text={mobileHeading} reduced={reduceMotion} />
              </span>
              <span className="hidden md:inline">
                <HeroWords text={desktopHeading} reduced={reduceMotion} />
              </span>
            </h2>
          </div>

          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: DURATION.slow, delay: 0.22, ease: EASE }}
            className="text-xs md:text-sm text-mist font-medium leading-relaxed mb-5 md:mb-6"
          >
            <span className="md:hidden">
              {dailyResult
                ? `Today's ${DAILY_CHALLENGE_COUNT}-question set done · retake or play`
                : `${DAILY_CHALLENGE_COUNT} fresh questions · keep your streak alive`}
            </span>
            <span className="hidden md:inline">
              {dailyResult
                ? `You finished today's ${DAILY_CHALLENGE_COUNT}-question ${track.short} set. Retake it to sharpen your score or jump into Play & Review.`
                : `${DAILY_CHALLENGE_COUNT} fresh ${track.short} questions picked for today — keep your streak alive, spot weak areas, and earn bonus XP.`}
            </span>
          </motion.p>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: DURATION.slow, delay: 0.3, ease: EASE }}
            className="flex flex-col md:flex-row md:flex-wrap gap-2.5 md:gap-3"
          >
            <Button
              variant="accent"
              shine
              onClick={() => navigate('/quiz?daily=1')}
              className="w-full md:w-auto"
            >
              {dailyResult ? 'Retake Daily Challenge' : 'Start Daily Challenge'}
              <AnimatedIcon icon={ArrowRight} preset="nudge" idle iconClassName="w-4 h-4" className="ml-2" />
            </Button>
            <Button
              variant="ghost"
              onClick={() => navigate('/play')}
              className="w-full md:w-auto border border-white/20 md:border-transparent text-warm-white hover:bg-white/10 dark:text-warm-white dark:hover:bg-white/10"
            >
              Play &amp; Review
            </Button>
          </motion.div>
        </div>

        {/* Ody welcomes the user on desktop (on a warm-white panel because the hero is navy) */}
        <Ody
          expression={dailyResult ? 'celebrate' : 'happy'}
          size={150}
          panel
          animated
          hopOnMount={Boolean(dailyResult)}
          className="relative hidden md:inline-flex shrink-0 ml-auto"
        />
      </div>

      {/* Ody: chat and study plan */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8 empty:hidden">
        {showOdyChat && (
          <Link to="/ody" className="block">
            <Card hoverable borderType="accent" className="p-4">
              <div className="flex items-center gap-3">
                <Ody expression="happy" size={64} decorative className="shrink-0" />
                <div className="min-w-0 flex-1">
                  <p className="flex items-center gap-1.5 font-display text-sm font-bold text-slate-900 dark:text-slate-50">
                    <span>Chat with Ody</span>
                    {!isOdyAllowed && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:bg-slate-800 dark:text-slate-400">
                        <Lock className="h-2.5 w-2.5" aria-hidden /> Pro
                      </span>
                    )}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                    Ask what to practice next or plan your week.
                  </p>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-slate-300 transition-all group-hover:translate-x-1 group-hover:text-blue-600" aria-hidden />
              </div>
            </Card>
          </Link>
        )}
        <StudyPlanCard />
      </div>

      {/* Main Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatisticsCard
          index={0}
          title="Daily Streak"
          value={`${streak} ${streak === 1 ? 'Day' : 'Days'}`}
          iconName="Flame"
          idle={streak > 0}
          iconColorClass="text-orange-500"
          bgColorClass="bg-orange-50 dark:bg-orange-950/20"
        />
        <StatisticsCard
          index={1}
          title="Questions Solved"
          value={answered}
          iconName="Trophy"
          iconColorClass="text-blue-500"
          bgColorClass="bg-blue-50 dark:bg-blue-950/20"
        />
        <StatisticsCard
          index={2}
          title="Average Accuracy"
          value={`${accuracy}%`}
          iconName="TrendingUp"
          iconColorClass="text-teal-500"
          bgColorClass="bg-teal-50 dark:bg-teal-950/20"
        />
        <StatisticsCard
          index={3}
          title="Mistakes Pool"
          value={mistakesCount}
          iconName="AlertCircle"
          iconColorClass="text-red-500"
          bgColorClass="bg-red-50 dark:bg-red-950/20"
        />
      </div>

      <ReferralPromoCard />

      {/* Split Dashboard Sections */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left 2 Columns */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* Today's Goal / Progress */}
          <Card className="p-6">
            <div className="flex justify-between items-center mb-5">
              <div className="flex items-center gap-2">
                <Target className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                <h3 className="font-display font-bold text-base text-slate-800 dark:text-slate-100">
                  Today's Study Progress
                </h3>
              </div>
              <span className="text-xs font-bold text-blue-600 bg-blue-50 dark:bg-blue-950/30 px-2 py-0.5 rounded">
                Active Goals
              </span>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-4 rounded-2xl border border-slate-50 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/30">
                <div className="flex justify-between items-baseline mb-2">
                  <span className="text-xs font-bold text-slate-400 uppercase">Study Time</span>
                  <span className="text-sm font-extrabold text-slate-700 dark:text-slate-200">
                    {today.minutes} mins
                  </span>
                </div>
                <div className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full bg-blue-600 rounded-full" style={{ width: `${Math.min((today.minutes / STUDY_TIME_GOAL_MINUTES) * 100, 100)}%` }} />
                </div>
                <span className="text-[10px] text-slate-400 font-semibold mt-2 block">Daily Goal: {STUDY_TIME_GOAL_MINUTES} mins</span>
              </div>

              <div className="p-4 rounded-2xl border border-slate-50 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/30">
                <div className="flex justify-between items-baseline mb-2">
                  <span className="text-xs font-bold text-slate-400 uppercase">Questions Solved</span>
                  <span className="text-sm font-extrabold text-slate-700 dark:text-slate-200">
                    {today.questionsSolved} / {dailyGoal}
                  </span>
                </div>
                <div className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full bg-teal-500 rounded-full" style={{ width: `${Math.min((today.questionsSolved / dailyGoal) * 100, 100)}%` }} />
                </div>
                <span className="text-[10px] text-slate-400 font-semibold mt-2 block">Daily Goal: {dailyGoal} Qs</span>
              </div>
            </div>
          </Card>

          {/* Quick Study Navigation */}
          <div>
            <h3 className="font-display font-bold text-lg text-slate-800 dark:text-slate-100 mb-4 flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-blue-600" />
              Syllabus Coverage Overview
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {trackSubjects.slice(0, 4).map((subject) => {
                const subHistory = history.filter(h => h.subjectId === subject.code);
                const avg = subHistory.length > 0
                  ? subHistory.reduce((acc, h) => acc + (h.score / h.questions.length) * 100, 0) / subHistory.length
                  : 0;
                
                return (
                  <SubjectCard
                    key={subject.id}
                    subject={subject as Subject}
                    progressPercent={subHistory.length > 0 ? Math.min(subHistory.length * 10, 100) : 0}
                    averageScore={avg}
                  />
                );
              })}
            </div>
            <div className="mt-5 text-right">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => navigate('/subjects')}
                className="text-blue-600 hover:text-blue-700 font-bold p-0"
              >
                {trackSubjects.length > 1 ? `View all ${trackSubjects.length} subjects` : `Open ${track.short} topics`}
                <ArrowRight className="w-4 h-4 ml-1" />
              </Button>
            </div>
          </div>

        </div>

        {/* Right Sidebar Column */}
        <div className="space-y-6">

          {/* Study Tip Panel */}
          <Card className="p-6 border-l-4 border-l-blue-600 bg-blue-50/10">
            <div className="flex items-center gap-2 mb-3 text-blue-600 dark:text-blue-400">
              <Award className="w-5 h-5" />
              <h4 className="font-display font-bold text-xs uppercase tracking-wider">
                {track.short} Study Tip of the Day
              </h4>
            </div>
            <h5 className="text-sm font-bold text-slate-800 dark:text-slate-100 mb-1 leading-snug">
              {studyTips[activeTip].title}
            </h5>
            <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
              {studyTips[activeTip].text}
            </p>
          </Card>

          {/* Quick Access Card Actions */}
          <Card className="p-5 space-y-4">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
              Review Actions
            </h4>

            {/* Mock boards: fixed full boards (NLE, LET, engineering) */}
            {(track.id === 'nle' || track.id === 'let' || isEngineeringBoardId(track.id)) && (
              <div
                onClick={() => navigate('/mock-boards')}
                className="group flex items-center justify-between p-3.5 rounded-xl border border-slate-100 dark:border-slate-800 hover:border-indigo-200 hover:bg-indigo-50/10 cursor-pointer transition-all"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-indigo-50 dark:bg-indigo-950/20 text-indigo-600">
                    <Trophy className="w-5 h-5" />
                  </div>
                  <div className="text-left">
                    <p className="text-xs font-bold text-slate-700 dark:text-slate-200">Mock Boards</p>
                    <p className="text-[10px] text-slate-400 font-medium">{isEngineeringBoardId(track.id) ? `3 full boards: ${track.subjects.join(', ')}, harder as you go` : track.id === 'let' ? '15 full LET boards: GenEd, ProfEd and your major, harder as you go' : '15 full NLE boards, NP1 to NP5, harder as you go'}</p>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-indigo-600 group-hover:translate-x-1 transition-all" />
              </div>
            )}

            {/* Timed Mock Exam Link */}
            <div
              onClick={() => navigate('/mock-exam')}
              className="group flex items-center justify-between p-3.5 rounded-xl border border-slate-100 dark:border-slate-800 hover:border-blue-200 hover:bg-blue-50/10 cursor-pointer transition-all"
            >
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-blue-50 dark:bg-blue-950/20 text-blue-600">
                  <Clock className="w-5 h-5" />
                </div>
                <div className="text-left">
                  <p className="text-xs font-bold text-slate-700 dark:text-slate-200">Simulate Mock Exam</p>
                  <p className="text-[10px] text-slate-400 font-medium">
                    {track.mock.papers
                      ? `Board style: ${Math.min(...Object.values(track.mock.papers).map(Number))}–${Math.max(...Object.values(track.mock.papers).map(Number))} items per subject`
                      : `${track.mock.items === 'all' ? 'All' : track.mock.items} timed items`}
                  </p>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-blue-600 group-hover:translate-x-1 transition-all" />
            </div>

            {/* Flashcard Drill Link */}
            <div
              onClick={() => navigate('/flashcards')}
              className="group flex items-center justify-between p-3.5 rounded-xl border border-slate-100 dark:border-slate-800 hover:border-teal-200 hover:bg-teal-50/10 cursor-pointer transition-all"
            >
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-teal-50 dark:bg-teal-950/20 text-teal-600">
                  <Award className="w-5 h-5" />
                </div>
                <div className="text-left">
                  <p className="text-xs font-bold text-slate-700 dark:text-slate-200">Active Flashcards</p>
                  <p className="text-[10px] text-slate-400 font-medium">Memorize concepts & formulas</p>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-teal-600 group-hover:translate-x-1 transition-all" />
            </div>

            {/* Incorrect mistakes link */}
            <div
              onClick={() => navigate('/mistakes')}
              className="group flex items-center justify-between p-3.5 rounded-xl border border-slate-100 dark:border-slate-800 hover:border-red-200 hover:bg-red-50/10 cursor-pointer transition-all"
            >
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-red-50 dark:bg-red-950/20 text-red-600">
                  <AlertCircle className="w-5 h-5" />
                </div>
                <div className="text-left">
                  <p className="text-xs font-bold text-slate-700 dark:text-slate-200">Review Mistakes</p>
                  <p className="text-[10px] text-slate-400 font-medium">{mistakesCount} logged incorrect items</p>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-red-600 group-hover:translate-x-1 transition-all" />
            </div>

            {/* Saved Bookmarks */}
            <div
              onClick={() => navigate('/analytics')}
              className="group flex items-center justify-between p-3.5 rounded-xl border border-slate-100 dark:border-slate-800 hover:border-slate-200 hover:bg-slate-50 cursor-pointer transition-all"
            >
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-slate-50 dark:bg-slate-800 text-slate-500">
                  <Bookmark className="w-5 h-5" />
                </div>
                <div className="text-left">
                  <p className="text-xs font-bold text-slate-700 dark:text-slate-200">Study Analytics</p>
                  <p className="text-[10px] text-slate-400 font-medium">Radar charts & weak topics</p>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-slate-600 group-hover:translate-x-1 transition-all" />
            </div>

          </Card>
          
          {/* Recently Studied widget */}
          {recentSubject && (
            <Card className="p-5">
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">
                Recently Studied
              </h4>
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-sm font-bold text-slate-800 dark:text-slate-200">{recentSubject.name}</p>
                  <p className="text-[10px] text-slate-400 font-semibold mt-0.5">{recentSubject.code} &bull; Estimated study time: {recentSubject.studyTime}</p>
                </div>
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => navigate(`/subjects?code=${recentSubject.id}`)}
                  className="h-8 py-0 px-3.5 rounded-lg text-xs"
                >
                  Study
                </Button>
              </div>
            </Card>
          )}

        </div>

      </div>
    </PageWrapper>
  );
};
export default Home;
