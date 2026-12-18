import { describe, expect, it } from 'vitest';
import { detectStoreApp } from './storeApp';

function fakeWindow(href: string, referrer = '', stored: Record<string, string> = {}) {
  const store = { ...stored };
  return {
    location: { href },
    document: { referrer },
    sessionStorage: {
      getItem: (k: string) => store[k] ?? null,
      setItem: (k: string, v: string) => {
        store[k] = v;
      },
    },
    store,
  };
}

describe('detectStoreApp', () => {
  it('detects the Play app launch URL and remembers it for the session', () => {
    const w = fakeWindow('https://lakbai.odysseyph.com/?app=android');
    expect(detectStoreApp(w as unknown as Window)).toBe(true);
    expect(w.store['lakbai-store-app']).toBe('android');
  });

  it('detects a TWA referrer', () => {
    const w = fakeWindow('https://lakbai.odysseyph.com/', 'android-app://com.odysseyph.lakbai/');
    expect(detectStoreApp(w as unknown as Window)).toBe(true);
  });

  it('stays on after navigating within the session', () => {
    const w = fakeWindow('https://lakbai.odysseyph.com/play', '', { 'lakbai-store-app': 'android' });
    expect(detectStoreApp(w as unknown as Window)).toBe(true);
  });

  it('is off in a normal browser', () => {
    expect(detectStoreApp(fakeWindow('https://lakbai.odysseyph.com/plans') as unknown as Window)).toBe(false);
    expect(detectStoreApp(undefined)).toBe(false);
  });
});
