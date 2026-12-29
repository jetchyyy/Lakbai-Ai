/** Calls the Lakbai AI Worker's /api. The session travels in HttpOnly cookies, never in JS. */
export class ApiError extends Error {
  status: number;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

export async function api<T = unknown>(path: string, init: { method?: string; body?: unknown; keepalive?: boolean } = {}): Promise<T> {
  const body = init.body === undefined ? undefined : JSON.stringify(init.body);
  const res = await fetch(path, {
    method: init.method ?? (init.body === undefined ? 'GET' : 'POST'),
    credentials: 'same-origin',
    headers: { 'Content-Type': 'application/json', 'X-CEEPA': '1' },
    body,
    // Lets a save finish after the app is closed. Browsers cap these requests at 64 KB.
    keepalive: init.keepalive && body !== undefined && body.length < 30_000,
  });
  const data = (await res.json().catch(() => ({}))) as { error?: string };
  if (!res.ok) throw new ApiError(res.status, data.error ?? `Request failed (${res.status})`);
  return data as T;
}

const cache = new Map<string, unknown>();

/**
 * Shows the last answer right away, then the fresh one. For screens people reopen (leaderboard,
 * plans, invites). Kept in memory only, and cleared on sign-out.
 */
export async function apiCached<T>(path: string, onData: (data: T) => void): Promise<void> {
  if (cache.has(path)) onData(cache.get(path) as T);
  const fresh = await api<T>(path);
  cache.set(path, fresh);
  onData(fresh);
}

export const clearApiCache = (): void => cache.clear();
