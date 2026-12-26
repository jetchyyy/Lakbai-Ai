import type { PrescriptionFigure } from '../../types/figure';
import { pt, Sheet, textWidth, W, wrap } from './primitives';

const PAD = 14;
const CARD_X0 = 8;
const CARD_X1 = W - 8;
const INNER_X0 = CARD_X0 + PAD;
const INNER_X1 = CARD_X1 - PAD;
const INNER_W = INNER_X1 - INNER_X0;
const LINE_SIZE = 13.5;
const SMALL_SIZE = 12.5;
const LH = LINE_SIZE * 1.2;
const SMALL_LH = SMALL_SIZE * 1.2;

const prefix = (value: string, label: string, pattern: RegExp) => (pattern.test(value.trim()) ? value.trim() : `${label}: ${value.trim()}`);

interface Block {
  x: number;
  y: number;
  text: string;
  size: number;
  anchor: 'start' | 'middle' | 'end';
  maxWidth: number;
  bold?: boolean;
}

/** Draws a Philippine prescription (standard or PDEA yellow Rx) or dispensing/compounding label. */
export function drawPrescription(s: Sheet, f: PrescriptionFigure) {
  const blocks: Block[] = [];
  const dividers: number[] = [];
  let y = 12;

  const pushText = (x: number, text: string, size: number, anchor: 'start' | 'middle' | 'end', maxWidth: number, bold = false): number => {
    const lines = wrap(text, size, maxWidth);
    const lh = size * 1.18;
    const h = lines.length * lh;
    blocks.push({ x, y: y + h / 2, text, size, anchor, maxWidth, bold });
    return h;
  };

  if (f.kind === 'label') y += 5;

  // Header
  const headerText = f.header?.trim() || (f.kind === 'yellow-rx' ? 'PDEA YELLOW PRESCRIPTION' : f.kind === 'label' ? 'PHARMACY DISPENSING LABEL' : '');
  if (headerText) {
    y += 4;
    const h = pushText(W / 2, headerText, LINE_SIZE, 'middle', INNER_W, true);
    y += h + 6;
  } else {
    y += 2;
  }

  // Patient & Date row
  const patientText = f.patient?.trim() ? prefix(f.patient, 'Patient', /^patient\b/i) : '';
  const dateText = f.date?.trim() ? prefix(f.date, 'Date', /^date\b/i) : '';
  if (patientText || dateText) {
    if (headerText) dividers.push(y);
    y += 7;
    if (patientText && dateText) {
      const pw = textWidth(patientText, SMALL_SIZE);
      const dw = textWidth(dateText, SMALL_SIZE);
      if (pw + dw + 14 <= INNER_W) {
        const h1 = pushText(INNER_X0, patientText, SMALL_SIZE, 'start', INNER_W - dw - 14);
        const h2 = pushText(INNER_X1, dateText, SMALL_SIZE, 'end', dw + 8);
        y += Math.max(h1, h2) + 5;
      } else {
        y += pushText(INNER_X0, dateText, SMALL_SIZE, 'start', INNER_W) + 3;
        y += pushText(INNER_X0, patientText, SMALL_SIZE, 'start', INNER_W) + 5;
      }
    } else {
      const only = patientText || dateText;
      y += pushText(INNER_X0, only, SMALL_SIZE, 'start', INNER_W) + 5;
    }
  }

  // Rx body
  if (headerText || patientText || dateText) dividers.push(y);
  y += 8;
  const rxStartY = y;
  const hasRxSymbol = f.kind !== 'label';
  const bodyX = hasRxSymbol ? INNER_X0 + 26 : INNER_X0;
  const bodyW = INNER_X1 - bodyX;
  if (hasRxSymbol) {
    blocks.push({ x: INNER_X0, y: rxStartY + 11, text: '℞', size: 22, anchor: 'start', maxWidth: 24, bold: true });
  }
  for (const raw of f.rxLines) {
    const line = raw.trim();
    if (!line) continue;
    const h = pushText(bodyX, line, LINE_SIZE, 'start', bodyW);
    y += h + 3;
  }
  if (hasRxSymbol && y - rxStartY < 26) y = rxStartY + 26;
  y += 4;

  // Prescriber / License / PTR / S2 block
  const credLines: { text: string; bold?: boolean }[] = [];
  if (f.prescriber?.trim()) credLines.push({ text: f.prescriber.trim(), bold: true });
  if (f.licenseNo?.trim()) credLines.push({ text: prefix(f.licenseNo, 'Lic. No.', /^(lic|prc)/i) });
  if (f.ptrNo?.trim()) credLines.push({ text: prefix(f.ptrNo, 'PTR No.', /^ptr/i) });
  if (f.s2No?.trim()) credLines.push({ text: prefix(f.s2No, 'S2 No.', /^s-?2/i) });

  if (credLines.length > 0) {
    dividers.push(y);
    y += 7;
    const align = f.kind === 'label' ? 'start' : 'end';
    const cx = align === 'end' ? INNER_X1 : INNER_X0;
    for (const item of credLines) {
      y += pushText(cx, item.text, SMALL_SIZE, align, INNER_W, Boolean(item.bold)) + 2;
    }
    y += 4;
  }

  // Footer
  if (f.footer?.trim()) {
    dividers.push(y);
    y += 7;
    y += pushText(W / 2, f.footer.trim(), SMALL_SIZE, 'middle', INNER_W) + 5;
  }

  const cardBottom = y + 6;
  const card = [pt(CARD_X0, 8), pt(CARD_X1, 8), pt(CARD_X1, cardBottom), pt(CARD_X0, cardBottom)];

  // Background tint (drawn first so lines and labels sit on top)
  if (f.kind === 'yellow-rx') {
    s.poly(card, { w: 0, fill: 'currentColor', className: 'text-amber-400 opacity-20', avoid: false });
  } else if (f.kind === 'label') {
    s.poly([pt(CARD_X0, 8), pt(CARD_X1, 8), pt(CARD_X1, 14), pt(CARD_X0, 14)], {
      w: 0,
      fill: 'currentColor',
      className: 'text-emerald-600 dark:text-emerald-400 opacity-75',
      avoid: false,
    });
  }

  // Card border & dividers
  s.poly(card, {
    w: f.kind === 'yellow-rx' ? 1.8 : 1.4,
    className: f.kind === 'yellow-rx' ? 'text-amber-600 dark:text-amber-500' : 'text-slate-400 dark:text-slate-600',
    avoid: false,
  });
  for (const dy of dividers) {
    s.line(pt(INNER_X0, dy), pt(INNER_X1, dy), { w: 0.8, className: 'opacity-25', avoid: false });
  }

  // Labels pinned in place without opaque white boxes
  for (const b of blocks) {
    s.label(b.x, b.y, b.text, {
      size: b.size,
      anchor: b.anchor,
      maxWidth: b.maxWidth,
      bold: b.bold,
      bare: true,
      pin: true,
    });
  }
}
