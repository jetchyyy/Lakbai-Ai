import { api } from './api';

export interface AuthProviders {
  google: boolean;
  /** Cloudflare Turnstile site key; null while the bot check is off. */
  turnstileSiteKey: string | null;
}

/** Asked once per page load. */
let check: Promise<AuthProviders> | null = null;
export const authProviders = () =>
  (check ??= api<Partial<AuthProviders>>('/api/auth/providers')
    .then((r) => ({ google: !!r.google, turnstileSiteKey: r.turnstileSiteKey ?? null }))
    .catch(() => ({ google: false, turnstileSiteKey: null })));
