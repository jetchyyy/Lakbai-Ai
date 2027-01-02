import { describe, expect, it } from 'vitest';
import { staticFallback } from './staticFallback';

const site = 'https://example.com';
const assets = (asked: string[]) => ({
  fetch: async (input: RequestInfo | URL) => {
    asked.push((input as Request).url);
    return new Response('<!doctype html>', { headers: { 'Content-Type': 'text/html' } });
  },
});

describe('staticFallback', () => {
  it('answers a missing build file with a 404 that is never stored', async () => {
    const asked: string[] = [];
    const res = await staticFallback(new Request(`${site}/assets/Play-old.js`), assets(asked));
    expect(res.status).toBe(404);
    expect(res.headers.get('Cache-Control')).toBe('no-store');
    expect(asked).toEqual([]);
  });

  it('serves the app shell for app pages', async () => {
    const asked: string[] = [];
    const res = await staticFallback(new Request(`${site}/play/run?x=1`), assets(asked));
    expect(res.status).toBe(200);
    expect(asked).toEqual([`${site}/`]);
  });
});
