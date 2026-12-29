import { loadSubjects, type ContentKind } from '../data/content';
import type { SubjectCode } from '../types';

/** The pages people open next from Home. Same paths as the lazy() routes in App.tsx, so they share one download. */
const PAGES: (() => Promise<unknown>)[] = [
  () => import('../pages/Review'),
  () => import('../pages/Subjects'),
  () => import('../pages/Play'),
  () => import('../pages/MockBoards'),
  () => import('../pages/Quiz'),
  () => import('../pages/Practice'),
  () => import('../pages/Profile'),
  () => import('../pages/Mistakes'),
  () => import('../pages/Flashcards'),
  () => import('../pages/MockExam'),
];
const KINDS: ContentKind[] = ['quizzes', 'flashcards', 'glossary', 'situations'];

const idle = () =>
  new Promise<void>((done) => {
    if ('requestIdleCallback' in window) window.requestIdleCallback(() => done(), { timeout: 4000 });
    else setTimeout(done, 300);
  });

/** Respect Data Saver and very slow connections: pages then load when opened, as before. */
function canPrefetch(): boolean {
  const c = (navigator as { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
  return navigator.onLine && !c?.saveData && !/2g/.test(c?.effectiveType ?? '');
}

/**
 * Downloads the next pages and the license's questions while the app is idle, one at a time, so
 * a tap opens them without a loading screen. Returns a stop function.
 */
export function prefetchApp(subjects: readonly SubjectCode[]): () => void {
  let live = true;
  void (async () => {
    if (!canPrefetch()) return;
    const jobs = [...PAGES, ...KINDS.flatMap((kind) => subjects.map((s) => () => loadSubjects([s], [kind], true)))];
    for (const job of jobs) {
      await idle();
      if (!live) return;
      await job().catch(() => undefined); // offline or a new deploy: the page handles it when opened
    }
  })();
  return () => {
    live = false;
  };
}
