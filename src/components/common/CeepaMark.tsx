import React from 'react';
import mark from '../../assets/brand/ceepa-mark.svg';

/**
 * CEEPA app mark: the sail C on a navy tile. The tile carries its own background,
 * so the same artwork works on light, dark and navy surfaces.
 * The Odyssey logo (BrandMark) is kept for "Built by ODC" credits only.
 */
export const CeepaMark: React.FC<{ size?: number; className?: string }> = ({ size = 32, className }) => (
  <img src={mark} alt="CEEPA" width={size} height={size} className={className} draggable={false} />
);

export default CeepaMark;
