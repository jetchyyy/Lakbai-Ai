/** A run of columns that must be at least `min` px wide, so a label or a symbol fits in it. */
export interface Span { from: number; to: number; min: number }

/**
 * Moves columns apart where a label needs more room and takes the space from wide gaps.
 * `at` holds the current px of the sorted columns; the total grows only up to `room`.
 * Returns the new px, starting at 0, or null when everything already fits.
 */
export function spread(at: number[], spans: Span[], room: number): number[] | null {
  const width = at.slice(1).map((x, i) => x - at[i]);
  const least = width.map(() => 0);
  let tight = false;
  for (const { from, to, min } of spans) {
    const have = at[to] - at[from];
    if (have < min - 0.5) tight = true;
    for (let i = from; i < to; i++) least[i] = Math.max(least[i], (min * width[i]) / have);
  }
  if (!tight) return null;
  const sum = (list: number[]) => list.reduce((a, b) => a + b, 0);
  const total = Math.min(room, Math.max(sum(width), sum(least)));
  let next = least;
  if (sum(least) > total) next = least.map((v) => (v * total) / sum(least));
  else {
    // largest shrink factor for the roomy gaps that still leaves every gap its least width
    let lo = 0;
    let hi = Math.max(1, total / sum(width));
    for (let i = 0; i < 30; i++) {
      const k = (lo + hi) / 2;
      if (sum(width.map((w, j) => Math.max(least[j], w * k))) > total) hi = k;
      else lo = k;
    }
    next = width.map((w, j) => Math.max(least[j], w * lo));
  }
  return next.reduce((list, w) => [...list, list[list.length - 1] + w], [0]);
}
