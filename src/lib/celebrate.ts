/**
 * Tiny event bus for celebration moments. Any page calls `celebrate(...)`;
 * <CelebrateHost /> (mounted once in the app shell) draws the effect.
 */
export type CelebrateKind =
  | 'coins'     // coins earned: amount
  | 'streak'    // streak extended: amount = new streak
  | 'correct'   // answer was right
  | 'wrong'     // answer was wrong
  | 'confetti'; // big win: level up, Pro unlocked, daily challenge done

export interface CelebrateDetail {
  kind: CelebrateKind;
  amount?: number;
  /** Where the effect starts, in viewport px (defaults to screen centre). */
  x?: number;
  y?: number;
}

export const CELEBRATE_EVENT = 'ceepa:celebrate';

export function celebrate(kind: CelebrateKind, opts: Omit<CelebrateDetail, 'kind'> = {}) {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new CustomEvent<CelebrateDetail>(CELEBRATE_EVENT, { detail: { kind, ...opts } }));
}

/** Start point from an element, e.g. the button that was tapped. */
export function originOf(el: Element | null | undefined): { x?: number; y?: number } {
  if (!el) return {};
  const r = el.getBoundingClientRect();
  return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
}
