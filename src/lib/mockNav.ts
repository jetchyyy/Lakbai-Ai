import { isEngineeringBoardId } from './engineeringBoards';
import { isTwoDayBoardId } from './twoDayBoards';
import type { TrackId } from '../shared/sync-keys';

/** Licenses with fixed, full-length mock boards. */
export const hasMockBoards = (id: TrackId): boolean => id === 'nle' || id === 'let' || isTwoDayBoardId(id) || id === 'cse' || isEngineeringBoardId(id);

/** Where the Mock tab goes: the mock boards, or the timed mock exam for licenses without them. */
export const mockNav = (id: TrackId): { to: string; label: string; short: string } =>
  hasMockBoards(id) ? { to: '/mock-boards', label: 'Mock boards', short: 'Boards' } : { to: '/mock-exam', label: 'Mock exam', short: 'Mock' };
