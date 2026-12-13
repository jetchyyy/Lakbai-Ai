import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ApiError } from '../../lib/api';
import { authProviders, resetAuthProviders } from '../../lib/authProviders';

interface TurnstileApi {
  render: (el: HTMLElement, opts: Record<string, unknown>) => string;
  reset: (id: string) => void;
  remove: (id: string) => void;
}
declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

/** Loads Cloudflare's script once. A failed load isn't cached, so a later call tries again. */
let scriptLoad: Promise<TurnstileApi> | null = null;
function loadTurnstile(): Promise<TurnstileApi> {
  return (scriptLoad ??= new Promise<TurnstileApi>((resolve, reject) => {
    if (window.turnstile) return resolve(window.turnstile);
    const s = document.createElement('script');
    s.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
    s.async = true;
    s.onload = () => (window.turnstile ? resolve(window.turnstile) : reject(new Error('turnstile missing')));
    s.onerror = () => {
      s.remove();
      reject(new Error('turnstile blocked'));
    };
    document.head.appendChild(s);
  }).catch((err) => {
    scriptLoad = null;
    throw err;
  }));
}

export const BOT_CHECK_FAILED = 'The security check couldn’t finish. Check your connection, turn off ad blockers for this site, or continue with Google.';

/** How long a click waits for the check to finish before giving up. */
const WAIT_MS = 45_000; // long enough to tick the checkbox if Cloudflare shows one
/** Automatic re-tries of the widget after an error, before telling the person. */
const MAX_AUTO_RETRIES = 3;

/** Shown as-is by authErrorText (status 0 = never reached the server). */
class BotCheckError extends ApiError {
  constructor(message: string) {
    super(0, message);
  }
}

/**
 * Cloudflare Turnstile bot check for the forms that send emails. Usually invisible; it only
 * shows a checkbox when Cloudflare is unsure.
 *
 * Use `run(token => api(...))`: it waits for a token (no "wait and click again"), retries the
 * widget after errors, and if the server rejects the token (expired or already used) it gets
 * a fresh one and tries once more. Tokens are single-use, so it resets the widget afterwards.
 */
export function useTurnstile() {
  const [box, setBox] = useState<HTMLDivElement | null>(null); // callback ref: the form can unmount and come back
  const widget = useRef<string | null>(null);
  const siteKey = useRef<string | null | undefined>(undefined);
  const token = useRef<string | null>(null);
  const waiters = useRef<((t: string | null) => void)[]>([]);
  const errors = useRef(0);
  const [renderKey, setRenderKey] = useState(0);
  const [failed, setFailed] = useState(false);

  const settle = (t: string | null) => {
    token.current = t;
    if (t) {
      errors.current = 0;
      setFailed(false);
      waiters.current.splice(0).forEach((w) => w(t));
    }
  };
  const giveUp = () => {
    setFailed(true);
    waiters.current.splice(0).forEach((w) => w(null));
  };

  const loadSiteKey = useCallback(async () => {
    if (siteKey.current !== undefined) return siteKey.current;
    try {
      siteKey.current = (await authProviders()).turnstileSiteKey;
      if (siteKey.current) setRenderKey((k) => k + 1);
    } catch {
      // unknown (network): ask again on the next try
    }
    return siteKey.current;
  }, []);

  useEffect(() => {
    void loadSiteKey();
  }, [loadSiteKey]);

  // (re)render the widget whenever the container mounts, the key arrives, or a retry asks for it
  useEffect(() => {
    if (!box || !siteKey.current) return;
    let alive = true;
    loadTurnstile().then(
      (ts) => {
        if (!alive) return;
        widget.current = ts.render(box, {
          sitekey: siteKey.current,
          appearance: 'interaction-only',
          theme: document.documentElement.classList.contains('dark') ? 'dark' : 'light',
          retry: 'auto',
          'retry-interval': 3000,
          'refresh-expired': 'auto',
          callback: (t: string) => settle(t),
          'expired-callback': () => settle(null),
          'timeout-callback': () => settle(null),
          'error-callback': () => {
            settle(null);
            errors.current += 1;
            if (errors.current > MAX_AUTO_RETRIES) giveUp();
            else window.setTimeout(() => widget.current && window.turnstile?.reset(widget.current), 1500 * errors.current);
            return true; // handled here
          },
        });
      },
      () => alive && giveUp(), // script blocked or offline; getToken() tries loading again
    );
    return () => {
      alive = false;
      if (widget.current) window.turnstile?.remove(widget.current);
      widget.current = null;
      token.current = null;
    };
  }, [box, renderKey]); // eslint-disable-line react-hooks/exhaustive-deps

  /** Starts over: fresh widget, fresh token. */
  const retry = useCallback(() => {
    errors.current = 0;
    token.current = null;
    setFailed(false);
    if (widget.current && window.turnstile) window.turnstile.reset(widget.current);
    else setRenderKey((k) => k + 1); // script never loaded or widget gone: load and render again
  }, []);

  /** A token for one request: waits for the check (up to 45 s), undefined when the check is off. */
  const getToken = useCallback(async (): Promise<string | undefined> => {
    const key = await loadSiteKey();
    if (key === null) return undefined; // bot check is off
    if (key === undefined) throw new BotCheckError(BOT_CHECK_FAILED); // couldn't even ask (offline)
    if (token.current) return token.current;
    if (failed || !widget.current) retry();
    const t = await new Promise<string | null>((resolve) => {
      const timer = window.setTimeout(() => {
        waiters.current = waiters.current.filter((w) => w !== done);
        resolve(null);
      }, WAIT_MS);
      const done = (v: string | null) => {
        window.clearTimeout(timer);
        resolve(v);
      };
      waiters.current.push(done);
    });
    if (!t) {
      setFailed(true);
      throw new BotCheckError(BOT_CHECK_FAILED);
    }
    return t;
  }, [failed, loadSiteKey, retry]);

  /**
   * Runs one email request with a token. If the server says the check failed (403: expired,
   * already used, or missing), it gets a fresh token and tries once more.
   */
  const run = useCallback(
    async <T,>(send: (turnstile: string | undefined) => Promise<T>): Promise<T> => {
      try {
        return await send(await getToken());
      } catch (err) {
        if (!(err instanceof ApiError && err.status === 403)) throw err;
        // the check may have been switched on after this page loaded: ask the server again
        resetAuthProviders();
        siteKey.current = undefined;
        retry();
        return await send(await getToken());
      } finally {
        token.current = null; // single-use
        if (widget.current) window.turnstile?.reset(widget.current);
      }
    },
    [getToken, retry],
  );

  return {
    /** Put this inside the form; usually empty unless Cloudflare needs a click. */
    widget: <div ref={setBox} className="flex justify-center empty:hidden" />,
    run,
    failed,
  };
}

/** Counts down from `seconds` after `start()`; 0 when idle. */
export function useCooldown(seconds: number, startNow = false) {
  const [until, setUntil] = useState(() => (startNow ? Date.now() + seconds * 1000 : 0));
  const [, tick] = useState(0);
  const left = Math.max(0, Math.ceil((until - Date.now()) / 1000));
  useEffect(() => {
    if (left <= 0) return;
    const t = window.setInterval(() => tick((n) => n + 1), 1000);
    return () => window.clearInterval(t);
  }, [left > 0]); // eslint-disable-line react-hooks/exhaustive-deps
  return { left, start: () => setUntil(Date.now() + seconds * 1000) };
}

/** Seconds between account emails to the same address (matches the server's claim_auth_email). */
export const EMAIL_COOLDOWN_S = 30;

export type Turnstile = ReturnType<typeof useTurnstile>;
export const TurnstileNote: React.FC<{ ts: Turnstile }> = ({ ts }) =>
  ts.failed ? (
    <p role="status" className="text-sm text-amber-700 dark:text-amber-400 text-center">
      The security check is having trouble loading. It will try again when you continue.
    </p>
  ) : null;
