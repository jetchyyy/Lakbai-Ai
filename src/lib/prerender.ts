import type { SeoPage } from '../data/public/seoPages.ts';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Replaces the content of the first `<meta ... name|property="key" content="...">`; adds nothing if the tag is missing. */
const setMeta = (html: string, attr: 'name' | 'property', key: string, value: string) =>
  html.replace(new RegExp(`(<meta\\s+${attr}="${key}"\\s+content=")[^"]*(")`), (_m, a: string, b: string) => `${a}${esc(value)}${b}`);

/**
 * The app's index.html turned into a page of its own: title, description, canonical and share tags,
 * and a plain-text summary inside #root. React replaces #root's content when the app starts, so
 * visitors still get the app; crawlers and link previews get real text. Pure, so it can be tested.
 */
export function renderPublicPage(shell: string, page: SeoPage, siteUrl: string): string {
  const url = `${siteUrl}${page.path}`;
  let html = shell;
  if (page.lang) html = html.replace(/<html lang="[^"]*"/, `<html lang="${page.lang}"`);
  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(page.title)}</title>`);
  html = setMeta(html, 'name', 'description', page.description);
  html = setMeta(html, 'property', 'og:title', page.title);
  html = setMeta(html, 'property', 'og:description', page.description);
  html = setMeta(html, 'property', 'og:url', url);
  html = setMeta(html, 'name', 'twitter:title', page.title);
  html = setMeta(html, 'name', 'twitter:description', page.description);
  html = html.replace(/("url": ")[^"]*(")/, `$1${url}$2`);
  const links = [
    `<link rel="canonical" href="${url}" />`,
    ...(page.alternates ?? []).map((a) => `<link rel="alternate" hreflang="${a.lang}" href="${siteUrl}${a.path}" />`),
  ].join('\n  ');
  html = html.replace('</head>', `  ${links}\n</head>`);

  const faq = page.faq
    ? `<h2>Questions and answers</h2>${page.faq.map((f) => `<h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>`).join('')}`
    : '';
  const summary = `<main id="seo-summary" style="max-width:40rem;margin:0 auto;padding:24px 16px;font:16px/1.5 system-ui,sans-serif"><h1>${esc(page.heading)}</h1>${page.paragraphs.map((p) => `<p>${esc(p)}</p>`).join('')}${faq}</main>`;
  // The loading screen comes first and fills the first screen; the summary sits below it in the same #root and goes with it.
  const end = '  </div>\n  <script>\n    if (\'serviceWorker\'';
  if (!html.includes(end)) throw new Error('prerender: the end of #root in index.html changed; update src/lib/prerender.ts');
  return html.replace(end, `${summary}\n${end}`);
}
