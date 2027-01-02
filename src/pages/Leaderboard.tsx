import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, CalendarCheck, Crown, Dices, Egg, Medal, PenLine, Puzzle, Swords, Timer, Trophy, Zap } from 'lucide-react';
import { PageWrapper } from '../components/layout/PageWrapper';
import { Card } from '../components/common/Card';
import { Button } from '../components/common/Button';
import { rankForXp } from '../game/xp';
import { SPECIES, stageFor, type PetSpecies } from '../game/pet';
import { PetAvatar } from '../components/play/PetAvatar';
import { trackOf, useTrack } from '../lib/tracks';
import {
  fetchLeaderboard,
  formatLeaderboardScore,
  LEADERBOARD_BOARDS,
  LEADERBOARD_SIZE,
  type LeaderboardBoard,
  type LeaderboardEntry,
  type LeaderboardPet,
} from '../lib/leaderboard';

const BOARD_ICONS: Record<LeaderboardBoard, React.ComponentType<{ className?: string }>> = {
  overall: Trophy,
  lightning: Timer,
  match: Puzzle,
  run: Zap,
  crossword: PenLine,
  snl: Dices,
  daily: CalendarCheck,
  boss: Swords,
  pet: Egg,
};

const isSpecies = (s: string): s is PetSpecies => SPECIES.some((x) => x.id === s);

/** A player's pet, small in the row and full size when visited. */
function PetVisit({ pet, open, size }: { pet: LeaderboardPet; open: boolean; size: number }) {
  if (!isSpecies(pet.species)) return null;
  const { stage, name } = stageFor(pet.growth);
  return (
    <div className={open ? 'flex flex-col items-center text-center' : ''}>
      <PetAvatar species={pet.species} stage={stage} mood="happy" wearing={pet.wearing} size={size} tight={!open} />
      {open && (
        <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">
          {pet.name || 'Buddy'} · {name}
        </p>
      )}
    </div>
  );
}

/** Gold, silver and bronze for the top 3: the medal, the row's tint and edge, and the score. */
const PODIUM: Record<number, { icon: typeof Crown; medal: string; row: string; score: string }> = {
  1: {
    icon: Crown,
    medal: 'from-[#fff0a8] via-[#f5c02c] to-[#c98a00] text-[#5c3d00] ring-[#f5c02c]/50',
    row: 'border-l-[#f5c02c] from-[#f5c02c]/25 dark:from-[#f5c02c]/15',
    score: 'text-[#8a5c00] dark:text-[#ffd95a]',
  },
  2: {
    icon: Medal,
    medal: 'from-[#ffffff] via-[#c9d1db] to-[#8b97a6] text-[#36414f] ring-[#c9d1db]/50',
    row: 'border-l-[#aab5c2] from-[#aab5c2]/25 dark:from-[#aab5c2]/15',
    score: 'text-[#4d5a6a] dark:text-[#dbe2ea]',
  },
  3: {
    icon: Medal,
    medal: 'from-[#f6c9a0] via-[#cd7f32] to-[#8a4b14] text-[#3d1d02] ring-[#cd7f32]/50',
    row: 'border-l-[#cd7f32] from-[#cd7f32]/20',
    score: 'text-[#8a4b14] dark:text-[#eda666]',
  },
};

function RankMedal({ rank }: { rank: number }) {
  const podium = PODIUM[rank];
  if (!podium) {
    return (
      <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center text-xs font-extrabold text-slate-400 dark:text-slate-500">
        #{rank}
      </span>
    );
  }
  const Icon = podium.icon;
  return (
    <span
      role="img"
      aria-label={`Rank ${rank}`}
      className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br ring-2 shadow-sm ${podium.medal}`}
    >
      <Icon className="w-[18px] h-[18px]" strokeWidth={2.5} />
    </span>
  );
}

export const Leaderboard: React.FC = () => {
  const userTrack = useTrack();
  const [params] = useSearchParams();
  const [board, setBoard] = useState<LeaderboardBoard>(() => {
    const b = params.get('board');
    return LEADERBOARD_BOARDS.find((x) => x.id === b)?.id ?? 'overall';
  });
  const [visiting, setVisiting] = useState<string | null>(null);
  const [allTracks, setAllTracks] = useState(false);
  const trackFilter = allTracks ? 'all' : userTrack.id;
  const [entries, setEntries] = useState<LeaderboardEntry[]>([]);
  const [me, setMe] = useState<LeaderboardEntry | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);
    fetchLeaderboard(board, trackFilter, (res) => {
      if (!active) return;
      setEntries(res.entries.slice(0, LEADERBOARD_SIZE));
      setMe(res.me);
      setLoading(false);
    })
      .catch((err: unknown) => {
        if (!active) return;
        setError(err instanceof Error ? err.message : 'Could not load leaderboard.');
        setEntries([]);
        setMe(null);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [board, trackFilter]);

  const activeBoard = LEADERBOARD_BOARDS.find((b) => b.id === board) ?? LEADERBOARD_BOARDS[0];

  return (
    <PageWrapper>
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400 mb-1">
            <Trophy className="w-4 h-4" />
            <span>Rankings</span>
          </div>
          <h1 className="font-display font-bold text-2xl md:text-3xl text-slate-900 dark:text-slate-50">
            Leaderboard
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            {activeBoard.description}
          </p>
        </div>

        {/* Everyone, or only the license this user is on */}
        <div className="flex flex-wrap gap-1.5">
          {[
            { all: true, label: 'All Tracks' },
            { all: false, label: userTrack.short },
          ].map((f) => (
            <button
              key={f.label}
              type="button"
              aria-pressed={allTracks === f.all}
              onClick={() => setAllTracks(f.all)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors ${
                allTracks === f.all
                  ? 'bg-navy text-white dark:bg-blue-600'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Board Tabs (Overall + Per-Game) */}
      <div className="flex gap-2 overflow-x-auto pb-2 mb-6">
        {LEADERBOARD_BOARDS.map((b) => {
          const Icon = BOARD_ICONS[b.id];
          const selected = b.id === board;
          return (
            <button
              key={b.id}
              type="button"
              onClick={() => setBoard(b.id)}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs font-bold whitespace-nowrap border transition-colors ${
                selected
                  ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
                  : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-blue-400'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{b.label}</span>
            </button>
          );
        })}
      </div>

      {/* Your Standing Banner */}
      {!loading && !error && (
        <Card className="p-4 md:p-5 mb-6 bg-blue-50/50 dark:bg-blue-950/20 border-blue-200/70 dark:border-blue-900/40">
          {me ? (
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <RankMedal rank={me.rank} />
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                    Your Standing
                  </p>
                  <p className="text-sm font-bold text-slate-900 dark:text-slate-100">
                    Rank #{me.rank} &middot; {me.name}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                  {activeBoard.metricLabel}
                </p>
                <p className="text-lg font-display font-extrabold text-blue-600 dark:text-blue-400">
                  {formatLeaderboardScore(board, me.score)}
                </p>
              </div>
            </div>
          ) : (
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-sm font-bold text-slate-800 dark:text-slate-100">
                  Not ranked on {activeBoard.label} yet
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Play a round in {activeBoard.label} to post your first score.
                </p>
              </div>
              <Link to="/play">
                <Button variant="primary" size="sm">
                  Go to Play &amp; Review
                  <ArrowRight className="w-4 h-4 ml-1.5" />
                </Button>
              </Link>
            </div>
          )}
        </Card>
      )}

      {/* Rankings Table */}
      <Card className="overflow-hidden">
        <div className="px-5 py-3.5 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-slate-400">
          <span>Player</span>
          <span>{activeBoard.metricLabel}</span>
        </div>

        {loading ? (
          <div className="p-8 text-center text-sm font-semibold text-slate-400 animate-pulse">
            Loading rankings...
          </div>
        ) : error ? (
          <div className="p-8 text-center">
            <p className="text-sm font-semibold text-slate-600 dark:text-slate-300">{error}</p>
          </div>
        ) : entries.length === 0 ? (
          <div className="p-10 text-center">
            <Trophy className="w-8 h-8 text-slate-300 dark:text-slate-600 mx-auto mb-3" />
            <p className="text-sm font-bold text-slate-700 dark:text-slate-200">
              No scores on this board yet
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 mb-4">
              Be the first to claim #1 on {activeBoard.label}.
            </p>
            <Link to="/play">
              <Button variant="accent" size="sm">
                Play Now
                <ArrowRight className="w-4 h-4 ml-1.5" />
              </Button>
            </Link>
          </div>
        ) : (
          <ul className="divide-y divide-slate-100 dark:divide-slate-800">
            {entries.map((entry) => {
              const entryTrack = trackOf(entry.track);
              const podium = PODIUM[entry.rank];
              const rankTitle = rankForXp(entry.xp, entryTrack.id).rank.name;
              return (
                <li key={entry.userId} className={`border-l-4 ${podium ? `bg-gradient-to-r to-transparent ${podium.row}` : 'border-l-transparent'} ${entry.isMe ? 'bg-blue-50/60 dark:bg-blue-950/25' : ''}`}>
                <div
                  className={`px-5 py-3.5 flex items-center justify-between gap-4 ${entry.pet ? 'cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800/40' : ''}`}
                  {...(entry.pet
                    ? {
                        role: 'button',
                        tabIndex: 0,
                        'aria-expanded': visiting === entry.userId,
                        'aria-label': `Visit ${entry.name}'s Study Buddy`,
                        onClick: () => setVisiting((v) => (v === entry.userId ? null : entry.userId)),
                        onKeyDown: (e: React.KeyboardEvent) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            setVisiting((v) => (v === entry.userId ? null : entry.userId));
                          }
                        },
                      }
                    : {})}
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <RankMedal rank={entry.rank} />
                    {entry.pet && <PetVisit pet={entry.pet} open={false} size={44} />}
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-bold text-slate-900 dark:text-slate-100 truncate">
                          {entry.name}
                        </span>
                        {entry.isMe && (
                          <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-blue-100 text-blue-700 dark:bg-blue-900/50 dark:text-blue-300">
                            You
                          </span>
                        )}
                        {allTracks && (
                          <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                            {entryTrack.short}
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                        {rankTitle}
                      </p>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <span className={`font-display font-extrabold text-sm md:text-base ${podium?.score ?? 'text-slate-900 dark:text-slate-50'}`}>
                      {formatLeaderboardScore(board, entry.score)}
                    </span>
                  </div>
                </div>
                {entry.pet && visiting === entry.userId && (
                  <div className="px-5 pb-5">
                    <PetVisit pet={entry.pet} open size={160} />
                  </div>
                )}
                </li>
              );
            })}
          </ul>
        )}
      </Card>
    </PageWrapper>
  );
};

export default Leaderboard;
