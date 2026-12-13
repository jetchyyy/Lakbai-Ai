import React, { useEffect } from 'react';
import { MotionConfig } from 'framer-motion';
import { useMotionLevel } from '../../hooks/useMotionLevel';

/**
 * Applies the motion setting app-wide:
 * - framer-motion follows the OS reduced-motion setting, or skips all motion when "off"
 * - <html data-motion="full|subtle|off"> lets CSS drop idle loops ("subtle") or everything ("off")
 * - <html data-tab-hidden> pauses idle loops while the tab is in the background
 */
export const MotionProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [level] = useMotionLevel();

  useEffect(() => {
    document.documentElement.dataset.motion = level;
  }, [level]);

  useEffect(() => {
    const root = document.documentElement;
    const sync = () => root.toggleAttribute('data-tab-hidden', document.hidden);
    sync();
    document.addEventListener('visibilitychange', sync);
    return () => document.removeEventListener('visibilitychange', sync);
  }, []);

  return <MotionConfig reducedMotion={level === 'off' ? 'always' : 'user'}>{children}</MotionConfig>;
};

export default MotionProvider;
