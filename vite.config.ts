import { mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { defineConfig, loadEnv, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import { cloudflare } from '@cloudflare/vite-plugin'
import { AI_KB_PREFIX, AI_KB_SHARDS, aiShardOf, type AiKbQuestion } from './src/shared/aiTutor.ts'
import { aiKbQuestion, type AiKbSource } from './src/lib/aiKb.ts'
import { SEO_PAGES } from './src/data/public/seoPages.ts'
import { renderPublicPage } from './src/lib/prerender.ts'

/** Public pages search engines should index (the rest of the app is behind login). */
const PUBLIC_ROUTES = [...SEO_PAGES.map((p) => p.path), '/login', '/signup', '/terms', '/privacy', '/sources']

/**
 * After the build, writes one HTML file per public page next to index.html (/drivers-license is served from
 * drivers-license.html: Workers Assets answers /x from x.html without a redirect), each with its own title,
 * description, canonical, share tags and a short crawlable summary. No work per request.
 */
function prerenderPages(siteUrl: string): Plugin {
  return {
    name: 'ceepa-prerender-pages',
    apply: 'build',
    applyToEnvironment: (environment) => environment.name === 'client',
    writeBundle(options) {
      const dir = options.dir
      if (!dir) return
      const shell = readFileSync(join(dir, 'index.html'), 'utf8')
      for (const page of SEO_PAGES) {
        const file = join(dir, `${page.path.slice(1)}.html`)
        mkdirSync(dirname(file), { recursive: true })
        writeFileSync(file, renderPublicPage(shell, page, siteUrl))
      }
    },
  }
}

/** Emits robots.txt and sitemap.xml for the site address in VITE_SITE_URL. */
function seoFiles(siteUrl: string): Plugin {
  return {
    name: 'ceepa-seo-files',
    apply: 'build',
    // Only the browser bundle gets these files, not the Worker.
    applyToEnvironment: (environment) => environment.name === 'client',
    generateBundle() {
      const today = new Date().toISOString().slice(0, 10)
      this.emitFile({
        type: 'asset',
        fileName: 'robots.txt',
        source: `User-agent: *\nAllow: /\nDisallow: /admin\nDisallow: /api/\n\nSitemap: ${siteUrl}/sitemap.xml\n`,
      })
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source:
          `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
          PUBLIC_ROUTES.map((p) => `  <url><loc>${siteUrl}${p}</loc><lastmod>${today}</lastmod></url>`).join('\n') +
          `\n</urlset>\n`,
      })
    },
  }
}

const SUBJECT_FILES = ['far', 'afar', 'aud', 'tax', 'rfbt', 'mas']
/** Technician certifications: counted in the totals, but not used as "board question" samples. */
const CERT_FILES = ['ctt', 'ctb', 'cb', 'cat']
const readJson = (path: string) => JSON.parse(readFileSync(new URL(path, import.meta.url), 'utf8'))

/**
 * `virtual:site-data`: the landing and login pages' numbers and sample questions,
 * worked out at build time so visitors don't download the whole question bank
 * (about 3 MB) just to see "2,041 questions".
 */
function siteData(): Plugin {
  const id = 'virtual:site-data'
  return {
    name: 'ceepa-site-data',
    resolveId: (source) => (source === id ? '\0' + id : undefined),
    load(resolved) {
      if (resolved !== '\0' + id) return
      const count = (dir: string, codes = [...SUBJECT_FILES, ...CERT_FILES]) =>
        Object.fromEntries(codes.map((f) => {
          const file = `./src/data/${dir}/${f}.json`
          this.addWatchFile(new URL(file, import.meta.url).pathname)
          return [f.toUpperCase(), (readJson(file) as unknown[]).length]
        })) as Record<string, number>
      const sum = (o: Record<string, number>) => Object.values(o).reduce((a, b) => a + b, 0)

      const questionsBySubject = count('quizzes')
      const allFiles = (dir: string) => readdirSync(new URL(`./src/data/${dir}/`, import.meta.url)).filter((n) => n.endsWith('.json')).map((n) => n.replace('.json', ''))
      type Q = { question: string; options: string[] }
      const samples = SUBJECT_FILES.flatMap((f) =>
        (readJson(`./src/data/quizzes/${f}.json`) as Q[]).filter(
          (q) => q.question.length <= 120 && q.options.length === 4 && q.options.every((o) => o.length <= 48),
        ),
      )
      const stats = {
        questions: sum(questionsBySubject),
        questionsBySubject,
        flashcards: sum(count('flashcards')),
        lightning: sum(count('lightning')),
        glossary: sum(count('glossary')),
        allQuestions: count('quizzes', allFiles('quizzes')),
        allFlashcards: count('flashcards', allFiles('flashcards')),
      }
      return `export const STATS = ${JSON.stringify(stats)};\nexport const SAMPLE_QUESTIONS = ${JSON.stringify(samples)};\n`
    },
  }
}

/**
 * The Worker's private copy of the question bank for Ask Ody: /ai-kb/<subject>/<shard>.json,
 * small shards so one lookup parses ~40 KB. The Worker blocks these paths from the public
 * (wrangler.jsonc run_worker_first) and reads them through its ASSETS binding.
 */
function aiKnowledge(): Plugin {
  const shards = () => {
    const files = new Map<string, AiKbQuestion[]>()
    const dir = new URL('./src/data/quizzes/', import.meta.url)
    for (const f of readdirSync(dir).filter((n) => n.endsWith('.json'))) {
      const subject = f.replace('.json', '')
      for (const q of readJson(`./src/data/quizzes/${f}`) as AiKbSource[]) {
        if (!q?.id || !Array.isArray(q.options)) continue
        const key = `${subject}/${aiShardOf(q.id)}`
        const list = files.get(key) ?? []
        list.push(aiKbQuestion(q))
        files.set(key, list)
      }
    }
    return files
  }
  return {
    name: 'ceepa-ai-knowledge',
    applyToEnvironment: (environment) => environment.name === 'client',
    generateBundle() {
      for (const [key, list] of shards()) {
        this.emitFile({ type: 'asset', fileName: `${AI_KB_PREFIX.slice(1)}${key}.json`, source: JSON.stringify(list) })
      }
    },
    // Dev: serve the same files from memory.
    configureServer(server) {
      let cache: Map<string, AiKbQuestion[]> | null = null
      server.middlewares.use((req, res, next) => {
        const m = req.url?.match(/^\/ai-kb\/([a-z0-9]+)\/(\d+)\.json$/)
        if (!m || Number(m[2]) >= AI_KB_SHARDS) return next()
        cache ??= shards()
        res.setHeader('Content-Type', 'application/json')
        res.end(JSON.stringify(cache.get(`${m[1]}/${m[2]}`) ?? []))
      })
    },
  }
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_')
  const siteUrl = (env.VITE_SITE_URL || '').replace(/\/+$/, '')
  if (!/^https?:\/\/[^/]+$/.test(siteUrl)) {
    throw new Error(`VITE_SITE_URL must be the site origin, like https://ceepa.example.com (got "${siteUrl}")`)
  }
  return {
    // cloudflare(): runs worker/index.ts (the /api) inside Vite in dev and builds it for deploy.
    plugins: [react(), cloudflare(), siteData(), seoFiles(siteUrl), aiKnowledge(), prerenderPages(siteUrl)],
  }
})
