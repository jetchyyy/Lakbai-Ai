import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Lock } from 'lucide-react';
import { PageWrapper } from '../layout/PageWrapper';
import { Card } from '../common/Card';
import { useTrack } from '../../lib/tracks';
import { isNursingTrack } from '../../shared/sync-keys';

/** Guards nursing-only game routes so non-NLE tracks see a friendly redirect card. */
export const NursingOnlyGame: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const track = useTrack();
  if (isNursingTrack(track.id)) return <>{children}</>;

  return (
    <PageWrapper>
      <Card className="max-w-md mx-auto mt-8 p-6 text-center">
        <div className="inline-flex p-3 rounded-2xl bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 mb-4">
          <Lock className="w-6 h-6" aria-hidden />
        </div>
        <h1 className="font-display font-bold text-lg text-slate-900 dark:text-slate-50">
          This game is for the Nursing license
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1.5 mb-5">
          Your active license is {track.name} ({track.short}). Head back to Play to see games for your review.
        </p>
        <Link
          to="/play"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 text-white text-sm font-bold hover:bg-blue-700 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Play</span>
        </Link>
      </Card>
    </PageWrapper>
  );
};

export default NursingOnlyGame;
