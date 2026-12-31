import React, { Suspense, useState, useEffect } from 'react';
import { lazyWithRetry as lazy } from './lib/chunkRecovery';
import { liveStreak } from './lib/activity';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation, useParams } from 'react-router-dom';
import { saveRefCode } from './lib/referral';
import ReferralRewardToast from './components/layout/ReferralRewardToast';
import NotificationPrompt from './components/layout/NotificationPrompt';
import ReferralSpotlight from './components/referral/ReferralSpotlight';
import RewardsHost from './components/rewards/RewardsHost';
import DailyGoalReward from './components/goal/DailyGoalReward';
import LeaveGuard from './components/goal/LeaveGuard';
import FloatingCalculator from './components/calculator/FloatingCalculator';
import InstallAppPrompt from './components/layout/InstallAppPrompt';
import PetBuddy from './components/play/PetBuddy';
import Sidebar from './components/layout/Sidebar';
import Navbar from './components/layout/Navbar';
import BottomNav from './components/layout/BottomNav';
import AnnouncementBanner from './components/layout/AnnouncementBanner';
import { OfferBanner } from './components/layout/OfferBanner';

// Pages
// Each page is its own file, downloaded when first opened, so the landing
// page doesn't wait for the quiz, games and charts.
const Home = lazy(() => import('./pages/Home'));
const Review = lazy(() => import('./pages/Review'));
const Subjects = lazy(() => import('./pages/Subjects'));
const Quiz = lazy(() => import('./pages/Quiz'));
const CustomQuiz = lazy(() => import('./pages/CustomQuiz'));
const StudyPlanBuilder = lazy(() => import('./pages/StudyPlanBuilder'));
const Practice = lazy(() => import('./pages/Practice'));
const MockExam = lazy(() => import('./pages/MockExam'));
const MockBoards = lazy(() => import('./pages/MockBoards'));
const OdyChat = lazy(() => import('./pages/OdyChat'));
const StudyPlan = lazy(() => import('./pages/StudyPlan'));
const Flashcards = lazy(() => import('./pages/Flashcards'));
const Mistakes = lazy(() => import('./pages/Mistakes'));
const Analytics = lazy(() => import('./pages/Analytics'));
const Resources = lazy(() => import('./pages/Resources'));
const AboutCPA = lazy(() => import('./pages/AboutCPA'));
const Settings = lazy(() => import('./pages/Settings'));
const WhatsNew = lazy(() => import('./pages/WhatsNew'));
const Profile = lazy(() => import('./pages/Profile'));
const NotFound = lazy(() => import('./pages/NotFound'));
const StorePlansNotice = lazy(() => import('./components/plans/StorePlansNotice'));
const GeneralLanding = lazy(() => import('./pages/landing/GeneralLanding'));
const CpaLanding = lazy(() => import('./pages/landing/CpaLanding'));
const NursingLanding = lazy(() => import('./pages/landing/NursingLanding'));
const NclexLanding = lazy(() => import('./pages/landing/NclexLanding'));
const LetLanding = lazy(() => import('./pages/landing/LetLanding'));
const CivilLanding = lazy(() => import('./pages/landing/CivilLanding'));
const ElectricalLanding = lazy(() => import('./pages/landing/ElectricalLanding'));
const MechanicalLanding = lazy(() => import('./pages/landing/MechanicalLanding'));
const PharmacyLanding = lazy(() => import('./pages/landing/PharmacyLanding'));
const PsychometricianLanding = lazy(() => import('./pages/landing/PsychometricianLanding'));
const CivilServiceLanding = lazy(() => import('./pages/landing/CivilServiceLanding'));
const CriminologyLanding = lazy(() => import('./pages/landing/CriminologyLanding'));
const MedTechLanding = lazy(() => import('./pages/landing/MedTechLanding'));
const DriversLicenseLanding = lazy(() => import('./pages/landing/DriversLicenseLanding'));
const Login = lazy(() => import('./pages/Login'));
const Signup = lazy(() => import('./pages/Signup'));
const ForgotPassword = lazy(() => import('./pages/ForgotPassword'));
const ResetPassword = lazy(() => import('./pages/ResetPassword'));
const AuthConfirm = lazy(() => import('./pages/AuthConfirm'));
const Onboarding = lazy(() => import('./pages/Onboarding'));
const PrivacyPolicy = lazy(() => import('./pages/legal/PrivacyPolicy'));
const Terms = lazy(() => import('./pages/legal/Terms'));
const Sources = lazy(() => import('./pages/legal/Sources'));
const Feedback = lazy(() => import('./pages/Feedback'));
const Refer = lazy(() => import('./pages/Refer'));
const Plans = lazy(() => import('./pages/Plans'));
const AdminApp = lazy(() => import('./pages/admin/AdminApp'));
const Play = lazy(() => import('./pages/Play'));
const Leaderboard = lazy(() => import('./pages/Leaderboard'));
const QuickRun = lazy(() => import('./pages/play/QuickRun'));
const SwipeCards = lazy(() => import('./pages/play/SwipeCards'));
const Match = lazy(() => import('./pages/play/Match'));
const Lightning = lazy(() => import('./pages/play/Lightning'));
const Crossword = lazy(() => import('./pages/play/Crossword'));
const SnakesLadders = lazy(() => import('./pages/play/SnakesLadders'));
const Pet = lazy(() => import('./pages/play/Pet'));
const BossBattle = lazy(() => import('./pages/play/BossBattle'));
const DailyChallenge = lazy(() => import('./pages/play/DailyChallenge'));
const JournalBuilder = lazy(() => import('./pages/play/JournalBuilder'));
const TermGuess = lazy(() => import('./pages/play/TermGuess'));
const SpotTheError = lazy(() => import('./pages/play/SpotTheError'));
const BirFormPractice = lazy(() => import('./pages/play/BirFormPractice'));
const DosageDrill = lazy(() => import('./pages/play/DosageDrill'));
const LabValues = lazy(() => import('./pages/play/LabValues'));
const PriorityCall = lazy(() => import('./pages/play/PriorityCall'));
const DelegationDesk = lazy(() => import('./pages/play/DelegationDesk'));
const LiveHub = lazy(() => import('./pages/play/live/LiveHub'));
const LiveRoom = lazy(() => import('./pages/play/live/LiveRoom'));

import { useSession } from './lib/auth';
import { PROMO_HASH_RE } from './shared/billing';
import { STUDENT_CODE_HASH_RE } from './shared/emails';
import { isStandaloneMode } from './lib/pwaInstall';
import { AuthProvider } from './components/auth/AuthProvider';
import { MotionProvider } from './components/common/MotionProvider';
import { CelebrateHost } from './components/common/CelebrateHost';
import { FullScreenLoader, InlineLoader } from './components/common/Loader';
import { ContentGate, type ContentKind } from './data/content';
import { useTrack } from './lib/tracks';
import { prefetchApp } from './lib/prefetch';
import { AccountingOnlyGame } from './components/play/AccountingOnlyGame';
import { NursingOnlyGame } from './components/play/NursingOnlyGame';
import { NclexOnlyGame } from './components/play/NclexOnlyGame';
import { IS_STORE_APP } from './lib/storeApp';

/** Waits for the active track's requested content kinds before rendering a content route. */
export const Needs: React.FC<{ kinds: readonly ContentKind[]; label?: string; children: React.ReactNode }> = ({
  kinds,
  label = 'Loading study content',
  children,
}) => {
  const { subjects } = useTrack();
  return (
    <ContentGate subjects={subjects} kinds={kinds} fallback={<InlineLoader label={label} />}>
      {children}
    </ContentGate>
  );
};

export const App: React.FC = () => (
  <MotionProvider>
  <AuthProvider>
    <Router>
      <ScrollToTop />
      <Suspense fallback={<Splash />}>
      <Routes>
        {/* The Play app skips the marketing pages (they show prices it can't sell). */}
        <Route path="/welcome" element={IS_STORE_APP ? <Navigate to="/login" replace /> : <GeneralLanding />} />
        <Route path="/cpa" element={IS_STORE_APP ? <Navigate to="/login" replace /> : <CpaLanding />} />
        <Route path="/nursing" element={IS_STORE_APP ? <Navigate to="/login" replace /> : <NursingLanding />} />
        <Route path="/nclex" element={IS_STORE_APP ? <Navigate to="/login" replace /> : <NclexLanding />} />
        <Route path="/let" element={IS_STORE_APP ? <Navigate to="/login" replace /> : <LetLanding />} />
        <Route path="/civil" element={IS_STORE_APP ? <Navigate to="/login" replace /> : <CivilLanding />} />
        <Route path="/electrical" element={IS_STORE_APP ? <Navigate to="/login" replace /> : <ElectricalLanding />} />
        <Route path="/mechanical" element={IS_STORE_APP ? <Navigate to="/login" replace /> : <MechanicalLanding />} />
        <Route path="/pharmacy" element={IS_STORE_APP ? <Navigate to="/login" replace /> : <PharmacyLanding />} />
        <Route path="/psychometrician" element={IS_STORE_APP ? <Navigate to="/login" replace /> : <PsychometricianLanding />} />
        <Route path="/civil-service" element={IS_STORE_APP ? <Navigate to="/login" replace /> : <CivilServiceLanding />} />
        <Route path="/criminology" element={IS_STORE_APP ? <Navigate to="/login" replace /> : <CriminologyLanding />} />
        <Route path="/medtech" element={IS_STORE_APP ? <Navigate to="/login" replace /> : <MedTechLanding />} />
        <Route path="/drivers-license" element={IS_STORE_APP ? <Navigate to="/login" replace /> : <DriversLicenseLanding />} />
        <Route path="/drivers-license/fil" element={IS_STORE_APP ? <Navigate to="/login" replace /> : <DriversLicenseLanding />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route path="/auth/confirm" element={<AuthConfirm />} />
        <Route path="/onboarding" element={<Onboarding />} />
        <Route path="/privacy" element={<PrivacyPolicy />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="/sources" element={<Sources />} />
        <Route path="/r/:code" element={<InviteLink />} />
        <Route path="/admin/*" element={<RequireSession staff><AdminApp /></RequireSession>} />
        <Route path="/*" element={<RequireSession><AppShell /></RequireSession>} />
      </Routes>
      </Suspense>
    </Router>
  </AuthProvider>
  <CelebrateHost />
  </MotionProvider>
);

const RETURN_KEY = 'ceepa-return-to';
function rememberReturnPath(path: string) {
  try {
    sessionStorage.setItem(RETURN_KEY, path);
  } catch {
    // ignore
  }
}
/** The remembered link, cleared once we're on it (idempotent, so safe during render). */
function returnPath(current: string): string | null {
  try {
    const v = sessionStorage.getItem(RETURN_KEY);
    if (v === current) sessionStorage.removeItem(RETURN_KEY);
    return v && v !== current ? v : null;
  } catch {
    return null;
  }
}

/** A new page opens at its top (e.g. a license card's "See what's inside" lands on that license's hero and its Start free). */
const ScrollToTop: React.FC = () => {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
};

/** Signed-out visitors see the landing page first; signed-in ones wait until their progress is on the device. */
const RequireSession: React.FC<{ children: React.ReactNode; staff?: boolean }> = ({ children, staff }) => {
  const { status, session, signedOutToLogin } = useSession();
  const { pathname, hash } = useLocation();
  if (status === 'signed-out') {
    // A friend's room invite: come back to it after logging in or signing up.
    if (pathname.startsWith('/play/live/')) rememberReturnPath(pathname);
    // The button in a student code email.
    if (pathname === '/plans' && STUDENT_CODE_HASH_RE.test(hash)) rememberReturnPath(pathname + hash);
    // An offer banner or shared promo link: sign up first, then back to the plans with the code.
    if (pathname === '/plans' && PROMO_HASH_RE.test(hash) && !signedOutToLogin) {
      rememberReturnPath(pathname + hash);
      return <Navigate to={isStandaloneMode() ? '/login' : '/signup'} replace />;
    }
    const to = staff || signedOutToLogin || isStandaloneMode() ? '/login' : '/welcome';
    return <Navigate to={to} replace />;
  }
  if (status !== 'ready' || !session) return <Splash />;
  // New Google accounts (and anyone who skipped it) answer the onboarding questions first.
  if (session.needsOnboarding) return <Navigate to="/onboarding" replace />;
  const back = returnPath(pathname + hash);
  if (back) return <Navigate to={back} replace />;
  if (staff && session.role !== 'admin' && session.role !== 'viewer') return <Navigate to="/" replace />;
  return <>{children}</>;
};

/** Invite link /r/CODE: remember the code, then sign up (signed-in visitors just land on Home). */
const InviteLink: React.FC = () => {
  const { code = '' } = useParams();
  saveRefCode(code);
  return <Navigate to={`/signup?ref=${encodeURIComponent(code)}`} replace />;
};

const PageSpinner: React.FC = () => <InlineLoader label="Opening" />;

/**
 * Full-screen loader with real milestones: checking the account (to 80%), then putting
 * the account's progress on the device (to 95%). The app replaces it when ready.
 */
const Splash: React.FC = () => {
  const { status } = useSession();
  if (status === 'loading') return <FullScreenLoader target={0.8} text="Checking your account" />;
  if (status === 'signing-out') return <FullScreenLoader target={0.9} text="Saving your progress and logging out" />;
  if (status === 'syncing') return <FullScreenLoader target={0.95} text="Loading your progress" />;
  return <FullScreenLoader target={0.9} text="Opening Lakbai AI" />;
};

/**
 * Pages that only show progress open at once from this device's copy. The rest save answers, so
 * they wait the moment it takes to get the account's latest (studying on top of an old copy could
 * overwrite what was done on another device).
 */
const INSTANT_PAGES = ['/', '/play', '/subjects', '/leaderboard', '/profile', '/analytics', '/resources', '/notifications', '/mock-boards', '/refer'];

const AppShell: React.FC = () => {
  const { dataVersion } = useSession();
  // Newer progress arrived from another device: redraw everything from it.
  return <AppFrame key={dataVersion} />;
};

const AppFrame: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [streak, setStreak] = useState(0);
  const { offer, synced } = useSession();
  const { subjects } = useTrack();
  const { pathname } = useLocation();
  // Inside a game (not the Play menu or the Live hub), hide the top bar and tab bar; GameHeader's back button exits.
  const inGame = (pathname.startsWith('/play/') && pathname !== '/play/live') || pathname === '/review';

  useEffect(() => {
    // Read daily streak on load
    try {
      const storedStats = localStorage.getItem('cpa-user-stats');
      if (storedStats) {
        const stats = JSON.parse(storedStats);
        setStreak(liveStreak(stats));
      }
    } catch (e) {
      console.error(e);
    }
  }, []);

  useEffect(() => (synced ? prefetchApp(subjects) : undefined), [synced, subjects]);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
      <div className="min-h-dvh md:h-dvh flex w-full md:overflow-hidden bg-slate-50 dark:bg-slate-950 font-sans text-slate-800 dark:text-slate-100 transition-colors duration-200">
        
        {/* DESKTOP SIDEBAR */}
        <div className="hidden md:block h-full shrink-0">
          <Sidebar streak={streak} />
        </div>

        {/* MOBILE SIDEBAR DRAWER */}
        {isMobileMenuOpen && (
          <div className="fixed inset-0 z-50 flex md:hidden">
            {/* Backdrop overlay */}
            <div
              onClick={toggleMobileMenu}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity"
            />
            <div className="relative ml-auto flex flex-col w-64 h-full animate-slide-in-right pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)] bg-white dark:bg-slate-900">
              <Sidebar streak={streak} onClose={toggleMobileMenu} />
            </div>
          </div>
        )}

        {/* MAIN BODY WRAPPER */}
        <div className="flex-1 flex flex-col min-w-0 md:h-full md:overflow-hidden">
          {!inGame && <Navbar streak={streak} onMenu={toggleMobileMenu} />}
          {!inGame && <AnnouncementBanner />}
          {/* Only here, so it never interrupts a quiz or game. */}
          {!IS_STORE_APP && (pathname === '/' || pathname === '/plans') && <OfferBanner offer={offer} />}
          
          <main className={`flex-1 flex flex-col ${inGame ? 'pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)]' : ''} md:overflow-y-auto md:overscroll-contain md:pb-[env(safe-area-inset-bottom)]`}>
            {/* Inside the shell, keep the sidebar and top bar while a page loads. */}
            {!synced && !INSTANT_PAGES.includes(pathname) ? (
              <InlineLoader label="Getting your latest progress" />
            ) : (
            <Suspense fallback={<PageSpinner />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/review" element={<Needs kinds={['quizzes', 'situations', 'flashcards', 'glossary']}><Review /></Needs>} />
              <Route path="/play" element={<Play />} />
              <Route path="/leaderboard" element={<Leaderboard />} />
              <Route path="/play/run" element={<Needs kinds={['quizzes']}><QuickRun /></Needs>} />
              <Route path="/play/swipe" element={<Needs kinds={['glossary', 'flashcards']}><SwipeCards /></Needs>} />
              <Route path="/play/match" element={<Needs kinds={['glossary']}><Match /></Needs>} />
              <Route path="/play/lightning" element={<Needs kinds={['lightning']}><Lightning /></Needs>} />
              <Route path="/play/crossword" element={<Needs kinds={['glossary']}><Crossword /></Needs>} />
              <Route path="/play/snakes-ladders" element={<Needs kinds={['quizzes']}><SnakesLadders /></Needs>} />
              <Route path="/play/pet" element={<Needs kinds={['quizzes']}><Pet /></Needs>} />
              <Route path="/play/boss" element={<Needs kinds={['quizzes']}><BossBattle /></Needs>} />
              <Route path="/play/daily" element={<Needs kinds={['quizzes']}><DailyChallenge /></Needs>} />
              <Route path="/play/journal" element={<AccountingOnlyGame><JournalBuilder /></AccountingOnlyGame>} />
              <Route path="/play/bir-forms" element={<AccountingOnlyGame><BirFormPractice /></AccountingOnlyGame>} />
              <Route path="/play/bir-forms/:form" element={<AccountingOnlyGame><BirFormPractice /></AccountingOnlyGame>} />
              <Route path="/play/term-guess" element={<Needs kinds={['glossary']}><TermGuess /></Needs>} />
              <Route path="/play/spot-the-error" element={<AccountingOnlyGame><SpotTheError /></AccountingOnlyGame>} />
              <Route path="/play/dosage-drill" element={<NursingOnlyGame><DosageDrill /></NursingOnlyGame>} />
              <Route path="/play/lab-values" element={<NursingOnlyGame><LabValues /></NursingOnlyGame>} />
              <Route path="/play/priority-call" element={<NursingOnlyGame><PriorityCall /></NursingOnlyGame>} />
              <Route path="/play/delegation-desk" element={<NclexOnlyGame><DelegationDesk /></NclexOnlyGame>} />
              <Route path="/play/live" element={<Needs kinds={['quizzes']}><LiveHub /></Needs>} />
              <Route path="/play/live/:code" element={<Needs kinds={['quizzes']}><LiveRoom /></Needs>} />
              <Route path="/subjects" element={<Needs kinds={['quizzes']}><Subjects /></Needs>} />
              <Route path="/quiz" element={<Needs kinds={['quizzes']}><Quiz /></Needs>} />
              <Route path="/quiz/custom" element={<Needs kinds={['quizzes']}><CustomQuiz /></Needs>} />
              <Route path="/practice" element={<Needs kinds={['quizzes']}><Practice /></Needs>} />
              <Route path="/mock-exam" element={<Needs kinds={['quizzes', 'situations']}><MockExam /></Needs>} />
              <Route path="/mock-boards" element={<MockBoards />} />
              <Route path="/mock-boards/:board" element={<MockBoards />} />
              <Route path="/mock-boards/:board/:paper" element={<MockBoards />} />
              <Route path="/flashcards" element={<Needs kinds={['flashcards']}><Flashcards /></Needs>} />
              <Route path="/mistakes" element={<Needs kinds={['quizzes', 'situations']}><Mistakes /></Needs>} />
              <Route path="/ody" element={<Needs kinds={['quizzes']}><OdyChat /></Needs>} />
              <Route path="/study-plan" element={<StudyPlan />} />
              <Route path="/study-plan/new" element={<StudyPlanBuilder />} />
              <Route path="/analytics" element={<Analytics />} />
              <Route path="/resources" element={<Needs kinds={['quizzes', 'flashcards', 'glossary', 'lightning']}><Resources /></Needs>} />
              <Route path="/about-cpa" element={<AboutCPA />} />
              <Route path="/settings" element={<Settings />} />
              <Route path="/notifications" element={<WhatsNew />} />
              <Route path="/whats-new" element={<Navigate to="/notifications" replace />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/feedback" element={<Feedback />} />
              <Route path="/refer" element={<Refer />} />
              <Route path="/plans" element={IS_STORE_APP ? <StorePlansNotice /> : <Plans />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
            </Suspense>
            )}
          </main>
          {!inGame && <BottomNav />}
          {!IS_STORE_APP && <InstallAppPrompt />}
          {/* These save coins, rewards or the pet, so they wait for the account's latest too. */}
          {synced && (
            <>
              <NotificationPrompt />
              <ReferralRewardToast />
              <PetBuddy />
              <ReferralSpotlight />
              <RewardsHost />
              <DailyGoalReward />
            </>
          )}
          <LeaveGuard />
          <FloatingCalculator />
        </div>

      </div>
  );
};
export default App;
