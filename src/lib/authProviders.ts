import { api } from './api';

export interface AuthProviders {
  google: boolean;
  /** Cloudflare Turnstile site key; null while the bot check is off. */
  turnstileSiteKey: string | null;
}

/**
 * Asked once per page load. A failed request is not cached (it would wrongly read as
 * "bot check off" and every email request would then be refused), so the next call retries.
 */
let check: Promise<AuthProviders> | null = null;
export const authProviders = (): Promise<AuthProviders> =>
  (check ??= api<Partial<AuthProviders>>('/api/auth/providers').then(
    (r) => ({ google: !!r.google, turnstileSiteKey: r.turnstileSiteKey ?? null }),
    (err) => {
      check = null;
      throw err;
    },
  ));

/** Forget the cached answer (e.g. the server just refused a request for a missing bot check). */
export const resetAuthProviders = () => {
  check = null;
};
