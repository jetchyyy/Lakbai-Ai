import { describe, expect, it } from 'vitest';
import licensesSource from '../licenses.ts?raw';
import swSource from '../../../public/sw.js?raw';
import { renderPublicPage } from '../../lib/prerender';
import { SEO_PAGES } from './seoPages';
import sample from './dl-sample.json';
import { validateFigure } from '../../lib/figures';
import type { Question } from '../../types';

const shell = `<html lang="en-PH"><head><title>x</title><meta name="description" content="x" /><meta property="og:url" content="u/welcome" /><meta property="og:title" content="x" /><meta property="og:description" content="x" /><meta name="twitter:title" content="x" /><meta name="twitter:description" content="x" />\n<script type="application/ld+json">{ "url": "u/welcome" }</script></head><body><div id="root">\n    <div id="odc-boot"></div>\n  </div>\n  <script>\n    if ('serviceWorker' in navigator) {}\n  </script></body></html>`;

describe('public page HTML', () => {
  it('covers every open license page and the driver’s license page in two languages', () => {
    const paths = SEO_PAGES.map((p) => p.path);
    // licenses.ts imports a build-time virtual module, so read its entries as text.
    const entries = licensesSource.split("    id: '").slice(1).map((b) => ({ path: /path: '([^']+)'/.exec(b)![1], hidden: b.includes('hiddenUntilOpen: true') }));
    expect(entries.length).toBeGreaterThan(8);
    for (const l of entries.filter((x) => !x.hidden)) expect(paths, l.path).toContain(l.path);
    expect(paths).toContain('/drivers-license/fil');
    expect(new Set(paths).size).toBe(paths.length);
    expect(new Set(SEO_PAGES.map((p) => p.title)).size).toBe(SEO_PAGES.length);
  });

  it('gives each page its own title, description, canonical and summary', () => {
    for (const page of SEO_PAGES) {
      const html = renderPublicPage(shell, page, 'https://site.test');
      expect(html).toContain(`<title>${page.title.replace(/&/g, '&amp;')}</title>`);
      expect(html).toContain(`<link rel="canonical" href="https://site.test${page.path}" />`);
      expect(html).toContain('og:url" content="https://site.test' + page.path);
      expect(html).toContain('"url": "https://site.test' + page.path);
      expect(html).toMatch(/<main id="seo-summary"[^>]*><h1>/);
      expect(html.indexOf('odc-boot')).toBeLessThan(html.indexOf('seo-summary'));
    }
    expect(renderPublicPage(shell, SEO_PAGES.find((p) => p.path === '/drivers-license/fil')!, 'https://site.test')).toContain('<html lang="fil"');
  });

  it('keeps the service worker’s list of public pages in step', () => {
    const re = new RegExp(/const PRERENDERED = (\/.*\/);/.exec(swSource)![1].slice(1, -1));
    for (const p of SEO_PAGES) expect(re.test(p.path), p.path).toBe(true);
  });
});

describe('driver’s license sample', () => {
  const items = [...(sample as { questions: Question[]; signs: Question[] }).questions, ...(sample as { signs: Question[] }).signs];
  it('is well formed: ids, four options, key in range, matching Filipino, drawings that validate', () => {
    expect(new Set(items.map((q) => q.id)).size).toBe(items.length);
    for (const q of items) {
      expect(q.options.length, q.id).toBe(4);
      expect(q.answer, q.id).toBeGreaterThanOrEqual(0);
      expect(q.answer, q.id).toBeLessThan(4);
      expect(q.fil?.options.length, q.id).toBe(4);
      if (q.figure) expect(validateFigure(q.figure), q.id).toEqual([]);
    }
  });
});
