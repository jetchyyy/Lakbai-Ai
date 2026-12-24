import React, { Suspense } from 'react';
import { lazyWithRetry } from '../../lib/chunkRecovery';
import type { Figure } from '../../types/figure';

const Drawing = lazyWithRetry(() => import('./FigureView'));

/** FigureView in its own download, fetched only when a question has a figure. Use this in pages. */
export const FigureView: React.FC<{ figure: Figure; className?: string }> = (props) => (
  <Suspense fallback={<div className="mx-auto h-56 w-full max-w-md" aria-busy="true" />}>
    <Drawing {...props} />
  </Suspense>
);
