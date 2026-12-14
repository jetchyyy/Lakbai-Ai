import React from 'react';
import mark from '../../assets/brand/lakbai-mark.svg';

/**
 * Lakbai AI app mark: the compass (its needle is an AI spark) on a navy tile. The tile carries its own background,
 * so the same artwork works on light, dark and navy surfaces.
 * The Odyssey logo (BrandMark) is kept for "Built by ODC" credits only.
 */
export const AppMark: React.FC<{ size?: number; className?: string }> = ({ size = 32, className }) => (
  <img src={mark} alt="Lakbai AI" width={size} height={size} className={className} draggable={false} />
);

export default AppMark;

/** "Lakbai AI" with AI in brand orange, as in the logo. Darker orange on light surfaces for contrast. */
export const AppWordmark: React.FC<{ onDark?: boolean }> = ({ onDark }) => (
  <>
    Lakbai <span className={onDark ? 'text-[#ff8a3d]' : 'text-[#b8470a] dark:text-[#ff8a3d]'}>AI</span>
  </>
);
