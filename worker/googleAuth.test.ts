import { describe, it, expect, vi } from 'vitest';
import { buildGoogleAuthUrl, callbackUrl, exchangeCode, oauthCookie, randomToken, readCookie, safeEqual, sha256Hex } from './googleAuth';

describe('Google sign-in on our own domain', () => {
  it('sends Google back to our callback with state and the hashed nonce', () => {
    const u = new URL(buildGoogleAuthUrl({ clientId: 'cid', origin: 'https://lakbai.odysseyph.com', state: 's1', hashedNonce: 'h1' }));
    expect(u.origin + u.pathname).toBe('https://accounts.google.com/o/oauth2/v2/auth');
    expect(u.searchParams.get('redirect_uri')).toBe('https://lakbai.odysseyph.com/api/auth/google/callback');
    expect(u.searchParams.get('client_id')).toBe('cid');
    expect(u.searchParams.get('response_type')).toBe('code');
    expect(u.searchParams.get('scope')).toBe('openid email profile');
    expect(u.searchParams.get('state')).toBe('s1');
    expect(u.searchParams.get('nonce')).toBe('h1');
  });

  it('hashes the nonce as lower-case hex SHA-256', async () => {
    expect(await sha256Hex('abc')).toBe('ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad');
  });

  it('makes unguessable URL-safe tokens', () => {
    const a = randomToken();
    expect(a).toMatch(/^[A-Za-z0-9_-]{40,}$/);
    expect(randomToken()).not.toBe(a);
  });

  it('reads and writes the short-lived cookies', () => {
    expect(oauthCookie('g_oauth_state', 'x', true)).toBe('g_oauth_state=x; Path=/api/auth/google; HttpOnly; SameSite=Lax; Max-Age=600; Secure');
    expect(oauthCookie('g_oauth_state', '', false, 0)).toContain('Max-Age=0');
    expect(readCookie('a=1; g_oauth_state=abc-_; b=2', 'g_oauth_state')).toBe('abc-_');
    expect(readCookie(null, 'g_oauth_state')).toBeNull();
  });

  it('compares state safely', () => {
    expect(safeEqual('abc', 'abc')).toBe(true);
    expect(safeEqual('abc', 'abd')).toBe(false);
    expect(safeEqual('abc', 'ab')).toBe(false);
  });

  it('exchanges the code for the ID token, or null on failure', async () => {
    const ok = vi.fn(async (_u: RequestInfo | URL, init?: RequestInit) => {
      const p = new URLSearchParams(String(init?.body));
      expect(p.get('redirect_uri')).toBe(callbackUrl('https://lakbai.odysseyph.com'));
      expect(p.get('grant_type')).toBe('authorization_code');
      return new Response(JSON.stringify({ id_token: 'tok' }), { status: 200 });
    });
    expect(await exchangeCode({ code: 'c', clientId: 'id', clientSecret: 's', origin: 'https://lakbai.odysseyph.com', fetcher: ok as typeof fetch })).toBe('tok');
    const bad = vi.fn(async () => new Response('{}', { status: 400 }));
    expect(await exchangeCode({ code: 'c', clientId: 'id', clientSecret: 's', origin: 'x', fetcher: bad as typeof fetch })).toBeNull();
  });
});
