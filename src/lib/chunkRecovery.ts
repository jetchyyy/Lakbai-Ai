import { lazy, type ComponentType, type LazyExoticComponent } from 'react';

const RELOAD_KEY = 'lakbai-chunk-reload-at';
const RELOAD_COOLDOWN_MS = 15_000;

const CHUNK_ERROR_RE =
  /Failed to fetch dynamically imported module|Importing a module script failed|error loading dynamically imported module|Loading chunk [\d]+ failed|ChunkLoadError|Unable to preload CSS|not a valid JavaScript MIME type|Load failed|_result\.default/i;

export function isChunkLoadError(err: unknown): boolean {
  if (!err) return false;
  const msg = err instanceof Error ? `${err.name}: ${err.message}` : String(err);
  return CHUNK_ERROR_RE.test(msg);
}

/**
 * Triggers a one-time page reload when a stale deploy chunk fails to load.
 * Uses a short sessionStorage cooldown so it never causes an infinite reload loop.
 */
export function reloadOnceForChunkError(now = Date.now()): boolean {
  try {
    const last = Number(sessionStorage.getItem(RELOAD_KEY) ?? '0');
    if (Number.isFinite(last) && now - last < RELOAD_COOLDOWN_MS) {
      return false;
    }
    sessionStorage.setItem(RELOAD_KEY, String(now));
  } catch {
    // If sessionStorage is blocked, avoid looping
    return false;
  }
  try {
    const url = new URL(window.location.href);
    url.searchParams.set('_r', String(now));
    window.location.replace(url.toString());
  } catch {
    window.location.reload();
  }
  return true;
}

/**
 * React.lazy wrapper that automatically reloads once if a new deploy replaced the chunk,
 * preventing blank screens after updates.
 */
export function lazyWithRetry<T extends ComponentType<any>>(
  importer: () => Promise<{ default: T }>,
): LazyExoticComponent<T> {
  return lazy(async () => {
    try {
      const mod = await importer();
      if (!mod || !mod.default) {
        if (reloadOnceForChunkError()) {
          return new Promise<{ default: T }>(() => {});
        }
        throw new Error('ChunkLoadError: Module resolved without default export');
      }
      return mod;
    } catch (err) {
      if (isChunkLoadError(err) && reloadOnceForChunkError()) {
        // Keep the Suspense fallback visible while the browser reloads
        return new Promise<{ default: T }>(() => {});
      }
      throw err;
    }
  });
}
