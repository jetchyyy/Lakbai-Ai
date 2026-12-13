import React, { useCallback, useEffect, useRef, useState } from 'react';
import { authProviders } from '../../lib/authProviders';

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

let scriptLoad: Promise<TurnstileApi | null> | null = null;
function loadTurnstile(): Promise<TurnstileApi | null> {
  return (scriptLoad ??= new Promise((resolve) => {
    if (window.turnstile) return resolve(window.turnstile);
    const s = document.createElement('script');
    s.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
    s.async = true;
    s.onload = () => resolve(window.turnstile ?? null);
    s.onerror = () => {
      scriptLoad = null;
      resolve(null);
    };
    document.head.appendChild(s);
  }));
}

/**
 * Cloudflare Turnstile bot check for the forms that send emails. Usually invisible; it only
 * shows a checkbox when Cloudflare is unsure. Tokens are single-use, so call `reset()` after
 * each request. While the check is off (no site key), `token` is undefined and `ready` is true.
 */
export function useTurnstile() {
  // callback ref: the form can unmount and come back (e.g. "use a different email")
  const [box, setBox] = useState<HTMLDivElement | null>(null);
  const widget = useRef<string | null>(null);
  const [siteKey, setSiteKey] = useState<string | null | undefined>(undefined);
  const [token, setToken] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let alive = true;
    void authProviders().then((p) => alive && setSiteKey(p.turnstileSiteKey));
    return () => {
      alive = false;
    };
  }, []);

  useEffect(() => {
    if (!siteKey || !box) return;
    let alive = true;
    void loadTurnstile().then((ts) => {
      if (!alive) return;
      if (!ts) return setFailed(true);
      widget.current = ts.render(box, {
        sitekey: siteKey,
        appearance: 'interaction-only',
        theme: document.documentElement.classList.contains('dark') ? 'dark' : 'light',
        callback: (t: string) => {
          setToken(t);
          setFailed(false);
        },
        'expired-callback': () => setToken(null),
        'error-callback': () => {
          setToken(null);
          setFailed(true);
        },
      });
    });
    return () => {
      alive = false;
      if (widget.current) window.turnstile?.remove(widget.current);
      widget.current = null;
      setToken(null);
    };
  }, [siteKey, box]);

  const reset = useCallback(() => {
    if (!widget.current) return;
    setToken(null);
    window.turnstile?.reset(widget.current);
  }, []);

  const required = !!siteKey;
  return {
    /** Put this inside the form. */
    widget: <div ref={setBox} className="flex justify-center empty:hidden" />,
    /** Send as `turnstile` in the request body. */
    token: required ? token ?? '' : undefined,
    ready: siteKey === null || (required && !!token),
    failed,
    reset,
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

export const BOT_CHECK_WAIT = 'Checking you’re not a bot…';
export const BOT_CHECK_FAILED = 'The security check didn’t load. Refresh the page, or continue with Google.';

export type Turnstile = ReturnType<typeof useTurnstile>;
export const TurnstileNote: React.FC<{ ts: Turnstile }> = ({ ts }) =>
  ts.failed ? <p role="alert" className="text-sm text-red-600 dark:text-red-400 text-center">{BOT_CHECK_FAILED}</p> : null;
