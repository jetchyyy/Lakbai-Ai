import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useSession } from '../../lib/auth';
import { loadRewards, markAutoOpened, openRewards, shouldAutoOpen, useRewards } from '../../lib/rewards';
import { DailyRewardsModal } from './DailyRewardsModal';
import { LuckySpinModal } from './LuckySpinModal';
import { SPIN_WIDGET_PAGES, SpinWidget } from './SpinWidget';

/** Pages where popping up is fine: never during a quiz, exam, live room or game round. */
const CALM_PAGES = SPIN_WIDGET_PAGES;

/** Loads today's rewards, pops the check-in up once a day on a calm page, and hosts the lucky spin. */
export const RewardsHost: React.FC = () => {
  const { session, status: authStatus } = useSession();
  const { status } = useRewards();
  const { pathname } = useLocation();
  const userId = session?.userId;

  useEffect(() => {
    if (authStatus === 'ready' && userId) loadRewards();
  }, [authStatus, userId]);

  useEffect(() => {
    if (!userId || !status || !CALM_PAGES.includes(pathname)) return;
    if (!shouldAutoOpen(userId, status)) return;
    markAutoOpened(userId, status.today);
    openRewards();
  }, [userId, status, pathname]);

  return (
    <>
      <DailyRewardsModal />
      <LuckySpinModal />
      <SpinWidget />
    </>
  );
};

export default RewardsHost;
