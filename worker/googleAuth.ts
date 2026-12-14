/**
 * Google sign-in handled by the Worker, so Google redirects to our own domain
 * (https://lakbai.odysseyph.com/api/auth/google/callback) instead of the Supabase project URL.
 * That lets the Google consent screen show our domain, and lets the brand pass Google's
 * verification (every redirect domain must be one we own).
 *
 * Flow: /api/auth/google sets two short-lived HttpOnly cookies (state, raw nonce) and redirects
 * to Google with sha256(nonce). The callback checks state, swaps the code for Google's ID token,
 * and the caller signs in to Supabase with signInWithIdToken(token, raw nonce).
 */

export const GOOGLE_AUTH_URL = 'https://accounts.google.com/o/oauth2/v2/auth';
export const GOOGLE_TOKEN_URL = 'https://oauth2.googleapis.com/token';
export const STATE_COOKIE = 'g_oauth_state';
export const NONCE_COOKIE = 'g_oauth_nonce';
/** Ten minutes to finish choosing an account. */
export const OAUTH_COOKIE_MAX_AGE = 600;

export const callbackUrl = (origin: string) => `${origin}/api/auth/google/callback`;

/** Random URL-safe token. */
export function randomToken(bytes = 32): string {
  const a = new Uint8Array(bytes);
  crypto.getRandomValues(a);
  return btoa(String.fromCharCode(...a)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

/** Lower-case hex SHA-256, the form Supabase expects for a hashed nonce. */
export async function sha256Hex(text: string): Promise<string> {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

export function buildGoogleAuthUrl(opts: { clientId: string; origin: string; state: string; hashedNonce: string }): string {
  const u = new URL(GOOGLE_AUTH_URL);
  u.searchParams.set('client_id', opts.clientId);
  u.searchParams.set('redirect_uri', callbackUrl(opts.origin));
  u.searchParams.set('response_type', 'code');
  u.searchParams.set('scope', 'openid email profile');
  u.searchParams.set('state', opts.state);
  u.searchParams.set('nonce', opts.hashedNonce);
  u.searchParams.set('prompt', 'select_account');
  return u.toString();
}

export function oauthCookie(name: string, value: string, secure: boolean, maxAge = OAUTH_COOKIE_MAX_AGE): string {
  return `${name}=${value}; Path=/api/auth/google; HttpOnly; SameSite=Lax; Max-Age=${maxAge}${secure ? '; Secure' : ''}`;
}

export function readCookie(header: string | null, name: string): string | null {
  for (const part of (header ?? '').split(';')) {
    const [k, ...v] = part.trim().split('=');
    if (k === name) return v.join('=') || null;
  }
  return null;
}

/** Constant-time string compare for the state check. */
export function safeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

/** Swaps the authorization code for Google's ID token. Returns null on any failure. */
export async function exchangeCode(opts: { code: string; clientId: string; clientSecret: string; origin: string; fetcher?: typeof fetch }): Promise<string | null> {
  const res = await (opts.fetcher ?? fetch)(GOOGLE_TOKEN_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      code: opts.code,
      client_id: opts.clientId,
      client_secret: opts.clientSecret,
      redirect_uri: callbackUrl(opts.origin),
      grant_type: 'authorization_code',
    }),
  }).catch(() => null);
  if (!res || !res.ok) return null;
  const data = (await res.json().catch(() => ({}))) as { id_token?: unknown };
  return typeof data.id_token === 'string' && data.id_token ? data.id_token : null;
}
