import {
  DELEGATION_TASKS,
  type DelegationRole,
  type DelegationTask,
  type DelegationUnit,
} from '../data/nursing/delegationTasks';
import { shuffleArray } from '../lib/utils';

/**
 * Builds a randomized round of Delegation Desk scenarios, optionally filtered by nursing unit.
 */
export function buildDelegationRound(
  count = 8,
  unit: DelegationUnit | 'ALL' = 'ALL',
  tasks: DelegationTask[] = DELEGATION_TASKS,
): DelegationTask[] {
  const pool = unit === 'ALL' ? tasks : tasks.filter((item) => item.unit === unit);
  return shuffleArray(pool).slice(0, Math.max(0, count));
}

/**
 * Returns true if the player selected the appropriate delegation role for the task.
 */
export function isDelegationCorrect(
  task: DelegationTask,
  chosen: DelegationRole,
): boolean {
  return task.role === chosen;
}
