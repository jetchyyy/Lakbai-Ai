#!/usr/bin/env node
/**
 * Renders the Lakbai AI app icons from public/brand/lakbai-mark.svg.
 * Run after changing the mark:  node scripts/build-icons.mjs
 * Uses sharp, which is already installed via wrangler/miniflare.
 */
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const sharp = createRequire(join(ROOT, 'package.json'))('sharp');
const mark = readFileSync(join(ROOT, 'public/brand/lakbai-mark.svg'), 'utf8');
// Full-bleed square for PNGs: the OS (Android mask, iOS corners, Google's circle) does the rounding.
// The compass sits inside the central 70%, within the maskable safe zone.
const square = Buffer.from(mark.replace(' rx="112"', ''));

const out = [
  ['public/icons/icon-192.png', 192],
  ['public/icons/icon-512.png', 512],
  ['public/icons/apple-touch-icon.png', 180],
  ['public/brand/lakbai-logo-120.png', 120], // Google OAuth consent screen logo
];
for (const [file, size] of out) {
  await sharp(square, { density: 300 }).resize(size, size).flatten({ background: '#152839' }).png().toFile(join(ROOT, file));
  console.log(`${file} (${size}x${size})`);
}
