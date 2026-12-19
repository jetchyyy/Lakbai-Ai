import qrcode from 'qrcode-generator';
import { APP_NAME } from './brand';
import type { WrappedStats } from './wrapped';

export interface ShareCardStats {
  name: string;
  initials: string;
  /** Short license name, e.g. "CPALE". */
  license: string;
  /** XP rank, e.g. "Senior Associate". */
  rank: string;
  wrapped: WrappedStats;
}

// Story size (9:16): fits Instagram, Facebook and Messenger stories.
const W = 1080;
const H = 1920;
const M = 56; // side margin
const GAP = 28;

const INK = '#0B0B0C';
const PAPER = '#F5F3EE';
const LIME = '#D4FF3F';
const PINK = '#FF4FBF';
const LAVENDER = '#C9B8FF';
const ORANGE = '#FF6F07';
const BLUE = '#3546F5';
const SUBJECT_COLORS = [LIME, PINK, LAVENDER, ORANGE, BLUE];
const HEAT = ['#1d1d20', '#5a2a0c', '#9a440d', '#d75b0a', '#FF6F07'];

const DISPLAY = (size: number, weight = 800) => `${weight} ${size}px Outfit, Inter, system-ui, sans-serif`;
const MONO = (size: number, weight = 600) => `${weight} ${size}px ui-monospace, "SF Mono", Menlo, Consolas, monospace`;

/** Draws the "Wrapped" style stats card as a PNG, with a QR code to `inviteUrl`. */
export async function drawShareCard(s: ShareCardStats, inviteUrl: string): Promise<Blob | null> {
  if (typeof document === 'undefined') return null;
  try {
    await document.fonts?.load(DISPLAY(100));
    await document.fonts?.ready;
  } catch {
    /* fallback fonts */
  }
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;
  const w = s.wrapped;
  const inner = W - 2 * M;

  ctx.fillStyle = INK;
  ctx.fillRect(0, 0, W, H);
  ctx.textBaseline = 'alphabetic';

  // Header: avatar tile, "My 2026", name and chips.
  let y = 72;
  const av = 200;
  tile(ctx, M, y, av, av, 52, ORANGE);
  ctx.fillStyle = INK;
  shrink(ctx, s.initials || 'PH', av - 50, 110);
  ctx.textAlign = 'center';
  ctx.fillText(s.initials || 'PH', M + av / 2, y + av / 2 + 36);
  ctx.textAlign = 'left';
  const hx = M + av + 40;
  ctx.fillStyle = PAPER;
  ctx.font = DISPLAY(124);
  ctx.fillText(`My ${w.year}`, hx, y + 110);
  ctx.font = MONO(34, 500);
  const name = fit(ctx, s.name || 'Reviewee', W - M - hx - 220);
  ctx.fillText(name, hx, y + 180);
  chip(ctx, hx + ctx.measureText(name).width + 24, y + 134, s.license);

  // Row 1: questions with monthly bars, and the streak.
  y += av + 48;
  const r1 = 400;
  const qW = Math.round(inner * 0.57);
  const sW = inner - qW - GAP;
  tile(ctx, M, y, qW, r1, 52, LIME);
  label(ctx, 'QUESTIONS', M + 40, y + 68, INK);
  ctx.fillStyle = INK;
  shrink(ctx, w.questions.toLocaleString('en-PH'), qW - 80, 132);
  ctx.fillText(w.questions.toLocaleString('en-PH'), M + 40, y + 200);
  const peak = Math.max(1, ...w.months);
  const best = w.months.indexOf(Math.max(...w.months));
  const barW = (qW - 80 - 11 * 10) / 12;
  w.months.forEach((v, i) => {
    const h = Math.max(10, (v / peak) * 100);
    ctx.fillStyle = i === best && v > 0 ? INK : 'rgba(11,11,12,0.28)';
    roundRect(ctx, M + 40 + i * (barW + 10), y + r1 - 44 - h, barW, h, 8);
    ctx.fill();
  });

  const sx = M + qW + GAP;
  tile(ctx, sx, y, sW, r1, 52, PINK);
  label(ctx, 'BEST STREAK', sx + 40, y + 68, INK);
  ctx.fillStyle = INK;
  shrink(ctx, String(w.longestStreak), sW - 80, 180);
  ctx.fillText(String(w.longestStreak), sx + 36, y + 225);
  ctx.font = DISPLAY(36, 700);
  ctx.fillText(w.longestStreak === 1 ? 'day in a row' : 'days in a row', sx + 40, y + 280);
  const dot = (sW - 80 - 6 * 10) / 7;
  w.lastWeek.forEach((on, i) => {
    ctx.fillStyle = on ? INK : 'rgba(11,11,12,0.22)';
    roundRect(ctx, sx + 40 + i * (dot + 10), y + r1 - 44 - dot, dot, dot, 8);
    ctx.fill();
  });

  // Row 2: best month, best day, active days.
  y += r1 + GAP;
  const r2 = 260;
  const cW = (inner - 2 * GAP) / 3;
  const small: [string, string, string, string, string | null][] = [
    ['BEST MONTH', w.bestMonth ?? '—', LAVENDER, INK, null],
    ['BEST DAY', w.bestDay ?? '—', ORANGE, INK, null],
    ['ACTIVE', String(w.activeDays), BLUE, PAPER, w.activeDays === 1 ? 'day' : 'days'],
  ];
  small.forEach(([title, value, bg, fg, unit], i) => {
    const x = M + i * (cW + GAP);
    tile(ctx, x, y, cW, r2, 48, bg);
    label(ctx, title, x + 34, y + 62, fg);
    ctx.fillStyle = fg;
    shrink(ctx, value, cW - 68, unit ? 110 : 84);
    ctx.fillText(value, x + 32, y + (unit ? 180 : 220));
    if (unit) {
      ctx.font = DISPLAY(40, 700);
      ctx.fillText(unit, x + 34, y + 228);
    }
  });

  // Subjects: stacked bar and legend.
  y += r2 + 60;
  label(ctx, 'SUBJECTS', M, y, PAPER);
  if (w.subjects[0]) {
    ctx.fillStyle = PAPER;
    ctx.font = DISPLAY(46);
    ctx.textAlign = 'right';
    ctx.fillText(fit(ctx, w.subjects[0].name, inner - 300), W - M, y + 6);
    ctx.textAlign = 'left';
  }
  y += 36;
  ctx.save();
  roundRect(ctx, M, y, inner, 40, 20);
  ctx.clip();
  ctx.fillStyle = '#2a2a2e';
  ctx.fillRect(M, y, inner, 40);
  let bx = M;
  w.subjects.forEach((sub, i) => {
    const bw = sub.share * inner;
    ctx.fillStyle = SUBJECT_COLORS[i % SUBJECT_COLORS.length];
    ctx.fillRect(bx, y, bw + 1, 40);
    bx += bw;
  });
  ctx.restore();
  y += 84;
  ctx.font = MONO(30, 500);
  let lx = M;
  let ly = y;
  if (!w.subjects.length) {
    ctx.fillStyle = 'rgba(245,243,238,0.6)';
    ctx.fillText('Answer questions to fill this in', M, ly);
  }
  w.subjects.forEach((sub, i) => {
    const text = `${sub.code} ${Math.round(sub.share * 100)}%`;
    const itemW = 34 + ctx.measureText(text).width + 40;
    if (lx + itemW > W - M) {
      lx = M;
      ly += 48;
    }
    ctx.fillStyle = SUBJECT_COLORS[i % SUBJECT_COLORS.length];
    roundRect(ctx, lx, ly - 24, 24, 24, 6);
    ctx.fill();
    ctx.fillStyle = PAPER;
    ctx.fillText(text, lx + 34, ly);
    lx += itemW;
  });

  // Rank
  y = ly + 44;
  ctx.strokeStyle = PAPER;
  ctx.lineWidth = 3;
  roundRect(ctx, M + 1.5, y, inner - 3, 108, 36);
  ctx.stroke();
  label(ctx, 'RANK', M + 40, y + 65, PAPER);
  ctx.fillStyle = PAPER;
  ctx.font = DISPLAY(56);
  ctx.textAlign = 'right';
  ctx.fillText(fit(ctx, s.rank, inner - 260), W - M - 40, y + 73);
  ctx.textAlign = 'left';

  // Year heatmap
  y += 108 + 40;
  const cols = w.heatmap.length;
  const pitch = inner / cols;
  const cell = pitch - 4;
  w.heatmap.forEach((week, c) => {
    week.forEach((v, r) => {
      if (v < 0) return;
      ctx.fillStyle = HEAT[v];
      roundRect(ctx, M + c * pitch, y + r * pitch, cell, cell, 3);
      ctx.fill();
    });
  });

  // Footer: QR code to the invite link.
  const q = 220;
  const fy = H - 56 - q;
  tile(ctx, M, fy, q, q, 28, '#FFFFFF');
  drawQr(ctx, inviteUrl, M + 18, fy + 18, q - 36);
  const tx = M + q + 36;
  ctx.fillStyle = PAPER;
  ctx.font = DISPLAY(52);
  ctx.fillText('Review with me', tx, fy + 76);
  ctx.font = MONO(30, 500);
  ctx.fillStyle = 'rgba(245,243,238,0.75)';
  ctx.fillText('Scan to join and play', tx, fy + 126);
  ctx.fillStyle = ORANGE;
  ctx.fillText(fit(ctx, inviteUrl.replace(/^https?:\/\//, ''), W - M - tx), tx, fy + 172);
  ctx.fillStyle = 'rgba(245,243,238,0.55)';
  ctx.font = MONO(28, 600);
  ctx.fillText(`${APP_NAME.toUpperCase()} · WRAPPED ${w.year}`, tx, fy + q - 8);

  return new Promise((resolve) => canvas.toBlob((b) => resolve(b), 'image/png'));
}

/** Shares the card with the phone's share sheet, or downloads it where sharing files isn't supported. */
export async function shareProfileCard(s: ShareCardStats, inviteUrl: string): Promise<'shared' | 'downloaded' | 'cancelled'> {
  const text = `My ${s.wrapped.year} on ${APP_NAME}: ${s.wrapped.questions.toLocaleString('en-PH')} questions for the ${s.license}. Review with me! ${inviteUrl}`;
  const blob = await drawShareCard(s, inviteUrl);
  const file = blob ? new File([blob], `lakbai-wrapped-${s.wrapped.year}.png`, { type: 'image/png' }) : null;
  const nav = navigator as Navigator & { canShare?: (d: ShareData) => boolean };

  try {
    if (file && nav.share && nav.canShare?.({ files: [file] })) {
      await nav.share({ files: [file], text });
      return 'shared';
    }
    if (nav.share && !file) {
      await nav.share({ text, url: inviteUrl });
      return 'shared';
    }
  } catch (e) {
    if (e instanceof DOMException && e.name === 'AbortError') return 'cancelled';
  }
  if (!blob) return 'cancelled';
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `lakbai-wrapped-${s.wrapped.year}.png`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 10_000);
  return 'downloaded';
}

function drawQr(ctx: CanvasRenderingContext2D, text: string, x: number, y: number, size: number) {
  const qr = qrcode(0, 'M');
  qr.addData(text);
  qr.make();
  const n = qr.getModuleCount();
  const m = Math.floor(size / n);
  const off = Math.floor((size - m * n) / 2);
  ctx.fillStyle = INK;
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) if (qr.isDark(r, c)) ctx.fillRect(x + off + c * m, y + off + r * m, m, m);
  }
}

function label(ctx: CanvasRenderingContext2D, text: string, x: number, y: number, color: string) {
  ctx.fillStyle = color;
  ctx.font = MONO(30, 700);
  ctx.fillText(text, x, y);
}

function chip(ctx: CanvasRenderingContext2D, x: number, baseline: number, text: string) {
  ctx.font = MONO(30, 700);
  const tw = ctx.measureText(text).width;
  if (x + tw + 48 > W - M) return;
  ctx.fillStyle = PAPER;
  roundRect(ctx, x, baseline, tw + 48, 64, 32);
  ctx.fill();
  ctx.fillStyle = INK;
  ctx.fillText(text, x + 24, baseline + 43);
}

function tile(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number, color: string) {
  ctx.fillStyle = color;
  roundRect(ctx, x, y, w, h, r);
  ctx.fill();
}

/** Sets the display font at `size`, smaller if needed so `text` fits in `max`. */
function shrink(ctx: CanvasRenderingContext2D, text: string, max: number, size: number) {
  let px = size;
  ctx.font = DISPLAY(px);
  while (px > 24 && ctx.measureText(text).width > max) {
    px -= 4;
    ctx.font = DISPLAY(px);
  }
}

function fit(ctx: CanvasRenderingContext2D, text: string, max: number): string {
  if (ctx.measureText(text).width <= max) return text;
  let t = text;
  while (t.length > 1 && ctx.measureText(`${t}…`).width > max) t = t.slice(0, -1);
  return `${t}…`;
}

function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  const rr = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rr, y);
  ctx.arcTo(x + w, y, x + w, y + h, rr);
  ctx.arcTo(x + w, y + h, x, y + h, rr);
  ctx.arcTo(x, y + h, x, y, rr);
  ctx.arcTo(x, y, x + w, y, rr);
  ctx.closePath();
}
