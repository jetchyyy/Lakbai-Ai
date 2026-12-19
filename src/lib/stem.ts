/**
 * A question stem split into its parts, so numbered statements written inline
 * ("Which ...? 1) A 2) B 3) C. Select all that apply.") can be shown as a list.
 */
export type StemParts = { lead: string; items: string[]; trail: string };

const TRAIL_RE = /\s*\(?\bselect all that apply\b\.?\)?\s*$/i;

/**
 * Splits `text` at markers "1) ", "2) ", ... that appear in order, each at the start or after a space.
 * Returns null when there are fewer than two such markers (the stem is shown as written).
 * A closing "Select all that apply." after the last statement goes to `trail`.
 */
export function splitNumberedStem(text: string): StemParts | null {
  const cuts: { at: number; end: number }[] = [];
  let from = 0;
  for (let n = 1; ; n++) {
    const re = new RegExp(`(^|\\s)${n}\\)\\s`, 'g');
    re.lastIndex = from;
    const m = re.exec(text);
    if (!m) break;
    const at = m.index + m[1].length;
    cuts.push({ at, end: m.index + m[0].length });
    from = m.index + m[0].length;
  }
  if (cuts.length < 2) return null;

  const lead = text.slice(0, cuts[0].at).trim();
  const items = cuts.map((c, i) => text.slice(c.end, i + 1 < cuts.length ? cuts[i + 1].at : undefined).trim());
  let trail = '';
  const last = items[items.length - 1];
  const m = last.match(TRAIL_RE);
  if (m && m.index !== undefined && m.index > 0) {
    trail = 'Select all that apply.';
    items[items.length - 1] = last.slice(0, m.index).trim();
  }
  if (items.some((s) => s === '')) return null;
  return { lead, items, trail };
}
