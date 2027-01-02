import { apiCached } from './api';
import type { TrackId } from '../shared/sync-keys';

export type LeaderboardBoard = 'overall' | 'daily' | 'lightning' | 'match' | 'run' | 'crossword' | 'snl' | 'boss' | 'pet';

/** A Study Buddy as shown to other players on the pet board. */
export interface LeaderboardPet {
  name: string;
  species: string;
  growth: number;
  wearing: Record<string, string>;
}

export interface LeaderboardEntry {
  rank: number;
  userId: string;
  name: string;
  track: TrackId;
  xp: number;
  score: number;
  isMe?: boolean;
  pet?: LeaderboardPet | null;
}

export interface LeaderboardResponse {
  board: LeaderboardBoard;
  track: TrackId | 'all';
  entries: LeaderboardEntry[];
  me: LeaderboardEntry | null;
}

/** How many players the ranking lists. "Your standing" shows even below this. */
export const LEADERBOARD_SIZE = 10;

export const LEADERBOARD_BOARDS: {
  id: LeaderboardBoard;
  label: string;
  metricLabel: string;
  description: string;
}[] = [
  { id: 'overall', label: 'Overall', metricLabel: 'Total XP', description: 'Top reviewees ranked by total XP earned across all modes.' },
  { id: 'daily', label: 'Daily Challenge', metricLabel: "Today's Score", description: "Today's Daily Challenge: same 5 questions for everyone. Resets at midnight." },
  { id: 'lightning', label: 'Lightning', metricLabel: 'Best Score', description: 'Highest 60-second Lightning round score.' },
  { id: 'match', label: 'Match', metricLabel: 'Fastest Time', description: 'Fastest Match round completion time.' },
  { id: 'run', label: 'Quick Run', metricLabel: 'Runs Completed', description: 'Most Quick Runs completed.' },
  { id: 'crossword', label: 'Crossword', metricLabel: 'Puzzles Solved', description: 'Most Crosswords completed.' },
  { id: 'snl', label: 'Snakes & Ladders', metricLabel: 'Wins', description: 'Most Snakes & Ladders victories.' },
  { id: 'boss', label: 'Boss Battle', metricLabel: 'Bosses Beaten', description: 'Most bosses defeated in Boss Battle.' },
  { id: 'pet', label: 'Study Buddies', metricLabel: 'Growth', description: 'The best-raised Study Buddies. Tap one to visit.' },
];

export function formatLeaderboardScore(board: LeaderboardBoard, score: number): string {
  const n = Math.round(score);
  switch (board) {
    case 'overall':
      return `${n.toLocaleString()} XP`;
    case 'lightning':
      return `${n} pts`;
    case 'match':
      return `${n}s`;
    case 'run':
      return `${n} ${n === 1 ? 'run' : 'runs'}`;
    case 'crossword':
      return `${n} solved`;
    case 'snl':
      return `${n} ${n === 1 ? 'win' : 'wins'}`;
    case 'daily':
      return `${n}/5`;
    case 'boss':
      return `${n} ${n === 1 ? 'boss' : 'bosses'}`;
    case 'pet':
      return `${n} growth`;
  }
}

/** Calls `onData` with the last ranking right away (if this one was opened before), then with the fresh one. */
export function fetchLeaderboard(board: LeaderboardBoard, track: TrackId | 'all', onData: (res: LeaderboardResponse) => void): Promise<void> {
  const qs = new URLSearchParams({ board, track });
  return apiCached<LeaderboardResponse>(`/api/leaderboard?${qs.toString()}`, onData);
}
