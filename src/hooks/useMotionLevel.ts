import { useLocalStorage } from './useLocalStorage';
import { MOTION_LEVEL_KEY, type MotionLevel } from '../lib/motion';

/** The user's animation setting, shared by every component (Settings writes it). */
export function useMotionLevel() {
  return useLocalStorage<MotionLevel>(MOTION_LEVEL_KEY, 'full');
}
export default useMotionLevel;
