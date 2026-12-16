import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Radio, Trophy, X } from 'lucide-react';
import { PageWrapper } from '../components/layout/PageWrapper';
import { Ody } from '../components/common/Ody';
import { RankCard } from '../components/play/RankCard';
import { MissionList } from '../components/play/MissionList';
import { BadgeShelf } from '../components/play/BadgeShelf';
import { PlayFilters } from '../components/play/PlayFilters';
import { FreeQuestionsHint } from '../components/plan/FreeQuestionsHint';
import { useGameProgress } from '../hooks/useGameProgress';
import { useCoins } from '../hooks/useCoins';
import { usePlayFilters } from '../hooks/usePlayFilters';
import { gamesFor } from '../game/catalog';
import { ranksFor, rankForXp } from '../game/xp';
import { trackBadges, trackXp } from '../game/progress';
import { useTrack } from '../lib/tracks';

const RANK_SEEN_KEY = 'cpa-rank-seen';

function readSeen(): string | null {
  try {
    return localStorage.getItem(RANK_SEEN_KEY);
  } catch {
    return null;
  }
}
function writeSeen(id: string) {
  try {
    localStorage.setItem(RANK_SEEN_KEY, id);
  } catch {
    // ignore
  }
}

export const Play: React.FC = () => {
  const { progress } = useGameProgress();
  const track = useTrack();
  const { coins } = useCoins();
  const { subject, type, topic, setFilters, query } = usePlayFilters();
  const ranks = ranksFor(track.id);
  const xp = trackXp(progress, track.id);
  const current = rankForXp(xp, track.id).rank;
  const [promoted, setPromoted] = useState(false);

  useEffect(() => {
    const seen = readSeen();
    const seenIdx = ranks.findIndex((r) => r.id === seen);
    const curIdx = ranks.findIndex((r) => r.id === current.id);
    if (seen === null) writeSeen(current.id);
    else if (curIdx > seenIdx) setPromoted(true);
  }, [current.id, ranks]);

  const dismiss = () => {
    writeSeen(current.id);
    setPromoted(false);
  };

  return (
    <PageWrapper>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display font-bold text-2xl md:text-3xl text-slate-900 dark:text-slate-50">Play &amp; Review</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Earn XP, clear missions and climb from {ranks[0].name} to {ranks[ranks.length - 1].name}.
          </p>
        </div>
        <Link
          to="/leaderboard"
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:border-amber-400 transition-colors"
        >
          <Trophy className="w-4 h-4 text-amber-500" />
          <span>Leaderboard</span>
        </Link>
      </div>

      {promoted && (
        <div role="status" className="mb-6 flex items-center gap-4 rounded-2xl border border-blue-500/30 bg-blue-50 dark:bg-slate-900 p-4">
          <Ody expression="celebrate" size={88} />
          <div className="flex-1">
            <p className="font-display font-bold text-lg text-slate-900 dark:text-slate-50">You're now a {current.name}!</p>
            <p className="text-sm text-slate-600 dark:text-slate-300">Keep playing to reach the next rank.</p>
          </div>
          <button onClick={dismiss} aria-label="Dismiss" className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800">
            <X className="w-5 h-5" />
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <div className="lg:col-span-2 flex items-center gap-4">
          <div className="flex-1">
            <RankCard xp={xp} coins={coins} />
          </div>
          {!promoted && <Ody expression="happy" size={104} className="hidden sm:inline-flex shrink-0" />}
        </div>
        <MissionList missions={progress.missions} />
      </div>

      <Link
        to={`/play/live${query}`}
        className="mb-8 flex items-center gap-4 rounded-2xl border border-blue-500/40 bg-gradient-to-r from-blue-50 to-white dark:from-blue-950/40 dark:to-slate-900 p-4 md:p-5 hover:border-blue-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 transition-colors"
      >
        <span className="relative inline-flex p-3 rounded-xl bg-blue-500 text-slate-900">
          <Radio className="w-5 h-5" aria-hidden />
          <span className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-red-500 ring-2 ring-white dark:ring-slate-900 motion-safe:animate-pulse" aria-hidden />
        </span>
        <span className="flex-1 min-w-0">
          <span className="block font-display font-bold text-base md:text-lg text-slate-900 dark:text-slate-50">Play Live with friends</span>
          <span className="block text-xs md:text-sm text-slate-600 dark:text-slate-300">1v1 battles, quiz battles for your study group and online Snakes &amp; Ladders. Public or private rooms.</span>
        </span>
        <ChevronRight className="w-5 h-5 text-slate-400 shrink-0" aria-hidden />
      </Link>

      <section aria-labelledby="games-title" className="mb-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-4">
          <div className="flex flex-wrap items-center gap-3">
            <h2 id="games-title" className="font-display font-bold text-lg text-slate-900 dark:text-slate-50">Choose a game</h2>
            <FreeQuestionsHint />
          </div>
          <PlayFilters subject={subject} type={type} topic={topic} onChange={setFilters} />
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
          {gamesFor(track.id).map(({ id, path, name, blurb, icon: Icon, comingSoon }) =>
            comingSoon ? (
              <div
                key={id}
                aria-disabled="true"
                className="relative rounded-2xl border border-slate-200/80 dark:border-slate-800/80 bg-slate-50/70 dark:bg-slate-900/50 p-4 md:p-5 opacity-75 cursor-not-allowed select-none"
              >
                <span className="absolute top-3 right-3 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-slate-200 text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                  Soon
                </span>
                <span className="inline-flex p-2.5 rounded-xl bg-slate-200/70 text-slate-500 dark:bg-slate-800 dark:text-slate-400 mb-3">
                  <Icon className="w-5 h-5" aria-hidden />
                </span>
                <p className="font-display font-bold text-sm md:text-base text-slate-700 dark:text-slate-200">{name}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{blurb}</p>
              </div>
            ) : (
              <Link
                key={id}
                to={`/play/${path}${query}`}
                className="group rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 md:p-5 hover:border-blue-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 transition-colors"
              >
                <span className="inline-flex p-2.5 rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-950/40 dark:text-blue-400 mb-3">
                  <Icon className="w-5 h-5" aria-hidden />
                </span>
                <p className="font-display font-bold text-sm md:text-base text-slate-900 dark:text-slate-50">{name}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{blurb}</p>
              </Link>
            ),
          )}
        </div>
      </section>

      <BadgeShelf earned={trackBadges(progress, track.id)} xp={trackXp(progress, track.id)} />
    </PageWrapper>
  );
};
export default Play;
