import { describe, expect, it } from 'vitest';

// Regex lookbehind ((?<= / (?<!) is a syntax error on iOS Safari < 16.4: the whole chunk
// fails to load and the page shows "A new update is ready" forever.
const sources = import.meta.glob<string>(['/src/**/*.{ts,tsx}', '!/src/**/*.test.{ts,tsx}'], {
  query: '?raw',
  import: 'default',
  eager: true,
});

describe('older iPhone support', () => {
  it('uses no regex lookbehind in app code', () => {
    const offenders = Object.entries(sources)
      .filter(([, code]) => /\(\?<[=!]/.test(code))
      .map(([path]) => path);
    expect(Object.keys(sources).length).toBeGreaterThan(50);
    expect(offenders).toEqual([]);
  });
});
