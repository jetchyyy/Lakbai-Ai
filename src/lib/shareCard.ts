import { APP_NAME } from './brand';

export interface ShareCardStats {
  name: string;
  license: string;
  streak: number;
  answered: number;
  accuracy: number | null;
  /** Total study time in minutes. */
  minutes: number;
}

const W = 1080;
const H = 1350;
const NAVY = '#152839';
const ORANGE = '#FF6F07';
const CREAM = '#F9F8F3';

const studyTime = (m: number) => (m < 60 ? `${m} min` : `${Math.floor(m / 60)} h`);

/** Draws the profile stats card as a PNG (1080×1350, fits Instagram and Messenger). */
export async function drawShareCard(s: ShareCardStats, inviteUrl: string | null): Promise<Blob | null> {
  if (typeof document === 'undefined') return null;
  try {
    await document.fonts?.ready;
  } catch {
    /* use fallback fonts */
  }
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  const display = (size: number, weight = 800) => `${weight} ${size}px Outfit, Inter, system-ui, sans-serif`;
  const body = (size: number, weight = 500) => `${weight} ${size}px Inter, system-ui, sans-serif`;

  ctx.fillStyle = NAVY;
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = ORANGE;
  ctx.fillRect(0, 0, W, 16);

  // App name
  ctx.textBaseline = 'alphabetic';
  ctx.fillStyle = CREAM;
  ctx.font = display(44, 700);
  ctx.fillText(APP_NAME, 90, 150);
  const nameWidth = ctx.measureText(APP_NAME).width;
  ctx.fillStyle = 'rgba(249,248,243,0.6)';
  ctx.font = body(32);
  ctx.fillText('by ODC', 90 + nameWidth + 16, 150);

  // Name and license
  ctx.fillStyle = CREAM;
  ctx.font = display(96);
  ctx.fillText(fit(ctx, s.name || 'Reviewee', W - 180), 90, 330);
  ctx.fillStyle = ORANGE;
  ctx.font = body(40, 600);
  ctx.fillText(fit(ctx, `Reviewing for ${s.license}`, W - 180), 90, 400);

  // 2×2 stats
  const tiles: [string, string][] = [
    [String(s.streak), 'day streak'],
    [s.answered.toLocaleString('en-PH'), 'questions answered'],
    [s.accuracy === null ? '—' : `${s.accuracy}%`, 'accuracy'],
    [studyTime(s.minutes), 'studied'],
  ];
  const tileW = (W - 180 - 40) / 2;
  const tileH = 260;
  tiles.forEach(([value, label], i) => {
    const x = 90 + (i % 2) * (tileW + 40);
    const y = 500 + Math.floor(i / 2) * (tileH + 40);
    ctx.fillStyle = 'rgba(249,248,243,0.08)';
    roundRect(ctx, x, y, tileW, tileH, 36);
    ctx.fill();
    ctx.fillStyle = CREAM;
    ctx.font = display(104);
    ctx.fillText(fit(ctx, value, tileW - 80), x + 40, y + 150);
    ctx.fillStyle = 'rgba(249,248,243,0.7)';
    ctx.font = body(34);
    ctx.fillText(label, x + 40, y + 210);
  });

  // Invite
  ctx.fillStyle = CREAM;
  ctx.font = body(38, 600);
  ctx.fillText('Review with me', 90, 1180);
  ctx.fillStyle = ORANGE;
  ctx.font = body(36, 600);
  ctx.fillText(fit(ctx, (inviteUrl ?? 'lakbai.odysseyph.com').replace(/^https?:\/\//, ''), W - 180), 90, 1235);

  return new Promise((resolve) => canvas.toBlob((b) => resolve(b), 'image/png'));
}

/** Shares the card with the phone's share sheet, or downloads it where sharing files isn't supported. */
export async function shareProfileCard(s: ShareCardStats, inviteUrl: string | null): Promise<'shared' | 'downloaded' | 'cancelled'> {
  const text = `I'm reviewing for ${s.license} on ${APP_NAME}. Review with me!`;
  const blob = await drawShareCard(s, inviteUrl);
  const file = blob ? new File([blob], 'lakbai-profile.png', { type: 'image/png' }) : null;
  const nav = navigator as Navigator & { canShare?: (d: ShareData) => boolean };

  try {
    if (file && nav.share && nav.canShare?.({ files: [file] })) {
      await nav.share({ files: [file], text: inviteUrl ? `${text} ${inviteUrl}` : text });
      return 'shared';
    }
    if (nav.share && !file) {
      await nav.share({ text, url: inviteUrl ?? undefined });
      return 'shared';
    }
  } catch (e) {
    if (e instanceof DOMException && e.name === 'AbortError') return 'cancelled';
  }
  if (!blob) return 'cancelled';
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'lakbai-profile.png';
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 10_000);
  return 'downloaded';
}

function fit(ctx: CanvasRenderingContext2D, text: string, max: number): string {
  if (ctx.measureText(text).width <= max) return text;
  let t = text;
  while (t.length > 1 && ctx.measureText(`${t}…`).width > max) t = t.slice(0, -1);
  return `${t}…`;
}

function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}
