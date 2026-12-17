import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { isChunkLoadError, reloadOnceForChunkError } from './chunkRecovery';

describe('isChunkLoadError', () => {
  it('detects Vite/browser dynamic import and chunk errors', () => {
    expect(isChunkLoadError(new TypeError('Failed to fetch dynamically imported module: https://x/assets/Play-123.js'))).toBe(true);
    expect(isChunkLoadError(new Error('Importing a module script failed.'))).toBe(true);
    expect(isChunkLoadError(new Error('Loading chunk 42 failed.'))).toBe(true);
    expect(isChunkLoadError(new Error('Unable to preload CSS for /assets/foo.css'))).toBe(true);
  });

  it('ignores ordinary application errors', () => {
    expect(isChunkLoadError(new Error('Cannot read properties of undefined'))).toBe(false);
    expect(isChunkLoadError(null)).toBe(false);
  });
});

describe('reloadOnceForChunkError', () => {
  const store = new Map<string, string>();
  const replace = vi.fn();

  beforeEach(() => {
    store.clear();
    replace.mockClear();
    vi.stubGlobal('sessionStorage', {
      getItem: (k: string) => store.get(k) ?? null,
      setItem: (k: string, v: string) => { store.set(k, v); },
    });
    vi.stubGlobal('window', { location: { href: 'https://lakbai.odysseyph.com/play', replace } });
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('reloads once and suppresses immediate repeat reloads within cooldown', () => {
    expect(reloadOnceForChunkError(100_000)).toBe(true);
    expect(replace).toHaveBeenCalledTimes(1);
    expect(replace).toHaveBeenCalledWith('https://lakbai.odysseyph.com/play?_r=100000');

    // Within 15s cooldown -> does not reload again
    expect(reloadOnceForChunkError(105_000)).toBe(false);
    expect(replace).toHaveBeenCalledTimes(1);

    // After 15s cooldown -> allows reload again
    expect(reloadOnceForChunkError(120_000)).toBe(true);
    expect(replace).toHaveBeenCalledTimes(2);
  });
});
