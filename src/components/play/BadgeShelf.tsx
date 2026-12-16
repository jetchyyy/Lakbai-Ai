import React from 'react';
import { Award } from 'lucide-react';
import { iconByName } from '../../lib/icons';
import { BADGES } from '../../game/badges';
import { ranksFor } from '../../game/xp';
import { Card } from '../common/Card';
import { useTrack } from '../../lib/tracks';

export const BadgeShelf: React.FC<{ earned: string[]; xp?: number }> = ({ earned, xp }) => {
  const owned = new Set(earned);
  const { id: trackId, subjects } = useTrack();
  const trackRanks = ranksFor(trackId);
  const rankMap = new Map(trackRanks.map((r) => [`rank_${r.id}`, r]));
  // Subject badges of other tracks are hidden unless already earned.
  const shown = BADGES.filter((b) => {
    const code = b.id.startsWith('subject_80_') ? b.id.slice('subject_80_'.length) : null;
    return !code || (subjects as string[]).includes(code) || owned.has(b.id);
  }).map((b) => {
    const rank = rankMap.get(b.id);
    return rank ? { ...b, name: rank.name, description: `Reach the ${rank.name} rank`, rankMinXp: rank.minXp } : { ...b, rankMinXp: undefined };
  });
  const isEarned = (b: (typeof shown)[number]) => (b.rankMinXp !== undefined && xp !== undefined ? xp >= b.rankMinXp : owned.has(b.id));
  return (
    <Card className="p-5">
      <h3 className="font-display font-bold text-base text-slate-900 dark:text-slate-50 mb-1">Badges</h3>
      <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">{shown.filter(isEarned).length} of {shown.length} earned</p>
      <ul className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 gap-3">
        {shown.map((b) => {
          const Icon = iconByName(b.icon, Award);
          const has = isEarned(b);
          return (
            <li
              key={b.id}
              title={b.description}
              className={`flex flex-col items-center text-center gap-1.5 p-2 rounded-xl ${has ? '' : 'opacity-40 grayscale'}`}
            >
              <span className={`p-2.5 rounded-full ${has ? 'bg-blue-50 text-blue-600 dark:bg-blue-950/40 dark:text-blue-400' : 'bg-slate-100 text-slate-500 dark:bg-slate-800'}`}>
                <Icon className="w-5 h-5" />
              </span>
              <span className="text-[11px] font-semibold leading-tight text-slate-700 dark:text-slate-200">{b.name}</span>
              <span className="sr-only">{has ? 'Earned' : 'Locked'}: {b.description}</span>
            </li>
          );
        })}
      </ul>
    </Card>
  );
};
export default BadgeShelf;
