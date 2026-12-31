import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { api, clearApiCache } from '../../lib/api';
import { slimStoredHistory } from '../../lib/history';
import { AuthContext, SUSPENDED_FLAG, type AuthStatus, type Session } from '../../lib/auth';
import {
  LAST_USER_KEY,
  PENDING_PROFILE_KEY,
  PROFILE_KEY,
  applyProfile,
  applyRemoteState,
  clearLocalState,
  pushState,
  snapshotState,
  startAutoSync,
  takePendingProfile,
  toApiProfile,
} from '../../lib/sync';
import type { Offer } from '../../shared/billing';
import type { Announcement, MeResponse } from '../../shared/sync-keys';
import { pausePush } from '../../lib/push';
import { clearRefCode, readRefCode } from '../../lib/referral';

/** Pages that handle signing in themselves, and admin, always wait for the server. */
const WAIT_FOR_SERVER = /^\/(admin|auth|login|signup|onboarding|forgot-password|reset-password|welcome|r)(\/|$)/;

const lastUser = (): Session | null => {
  try {
    return JSON.parse(localStorage.getItem(LAST_USER_KEY) ?? 'null') as Session | null;
  } catch {
    return null;
  }
};

/**
 * Asks the Worker who is signed in (the session is an HttpOnly cookie), puts the
 * account's profile and progress on the device, then keeps syncing. Someone already signed in on
 * this device sees the app at once from its saved copy while the server answers.
 */
export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [status, setStatus] = useState<AuthStatus>('loading');
  const [session, setSession] = useState<Session | null>(null);
  const [synced, setSynced] = useState(false);
  const [dataVersion, setDataVersion] = useState(0);
  const [signedOutToLogin, setSignedOutToLogin] = useState(false);
  const [announcement, setAnnouncement] = useState<Announcement | null>(null);
  const [offer, setOffer] = useState<Offer | null>(null);
  const stopSyncRef = useRef<(() => void) | null>(null);
  const sessionRef = useRef<Session | null>(null);

  /** Signed out. Only wipe the device when someone was actually signed in on it. */
  const reset = useCallback((wasSignedIn: boolean) => {
    stopSyncRef.current?.();
    stopSyncRef.current = null;
    sessionRef.current = null;
    setSynced(false);
    clearApiCache();
    // Visitors who studied before accounts existed keep their progress; it is
    // uploaded on their first sign-in.
    if (wasSignedIn) {
      clearLocalState();
      setSignedOutToLogin(true);
    }
    setSession(null);
    setStatus('signed-out');
  }, []);

  const begin = useCallback(
    (s: Session) => {
      sessionRef.current = s;
      setSignedOutToLogin(false);
      setSession(s);
      try {
        localStorage.setItem(LAST_USER_KEY, JSON.stringify(s));
      } catch {
        /* ignore */
      }
      stopSyncRef.current?.();
      stopSyncRef.current = startAutoSync(() => reset(true));
      setSynced(true);
      setStatus('ready');
    },
    [reset],
  );

  /** Re-checks the session with the Worker (on load, and after login, sign-up or an email link). */
  const refresh = useCallback(async (openEarly = false) => {
    let me: MeResponse;
    let base: Map<string, string | null> | undefined;
    const last = openEarly ? lastUser() : null;
    if (last?.userId && !last.needsOnboarding && !readRefCode() && !localStorage.getItem(PENDING_PROFILE_KEY) && !WAIT_FOR_SERVER.test(window.location.pathname)) {
      // Nothing is uploaded until the account has answered: begin() starts the sync.
      base = snapshotState();
      setSession(last);
      setStatus('ready');
    }
    try {
      me = await api<MeResponse>('/api/me');
    } catch {
      // Offline: open with whoever was last signed in on this device, if anyone.
      const offlineUser = lastUser();
      if (offlineUser) return begin(offlineUser);
      return reset(false);
    }

    if (!me.user) {
      if (me.suspended) {
        try {
          sessionStorage.setItem(SUSPENDED_FLAG, '1');
        } catch {
          /* ignore */
        }
      }
      if (base) {
        // The saved login has expired: ask them to log in, and don't open early again until they do.
        localStorage.removeItem(LAST_USER_KEY);
        setSignedOutToLogin(true);
      }
      return reset(sessionRef.current !== null || Boolean(me.suspended));
    }

    if (!base) setStatus('syncing');
    const profileBefore = localStorage.getItem(PROFILE_KEY);
    let replaced = applyRemoteState(me.state ?? [], last?.userId === me.user.id ? base : undefined);
    slimStoredHistory(localStorage);
    let profile = me.profile;
    const pending = takePendingProfile(); // answers from a Google sign-up that just finished (Terms already accepted there)
    if (pending) {
      const p = toApiProfile(pending);
      await api('/api/profile', { method: 'PUT', body: { ...p, acceptTerms: true } }).catch((e) => console.warn('Could not save onboarding answers.', e));
      profile = { ...p, firstName: profile?.firstName ?? '' };
    }
    applyProfile(profile);
    replaced ||= localStorage.getItem(PROFILE_KEY) !== profileBefore;
    // Came in through an invite link (e.g. via Google sign-in): link this new account to the inviter.
    // The server ignores it for older accounts or ones already linked, so it is safe to send once and forget.
    const refCode = readRefCode();
    if (refCode) {
      clearRefCode();
      await api('/api/referrals/claim', { body: { code: refCode } }).catch(() => undefined);
    }
    pushState().catch((e) => console.warn('First sync failed; will retry.', e)); // uploads pre-login progress
    if (base && replaced) setDataVersion((n) => n + 1);

    setAnnouncement(me.announcement ?? null);
    setOffer(me.offer ?? null);
    begin({
      userId: me.user.id,
      name: me.user.name,
      email: me.user.email,
      role: me.user.role ?? 'user',
      needsOnboarding: !profile?.status,
      proUntil: me.user.proUntil ?? null,
      features: { nursing: Boolean(me.features?.nursing), nclex: Boolean(me.features?.nclex), let: Boolean(me.features?.let), civil: Boolean(me.features?.civil), electrical: Boolean(me.features?.electrical), mechanical: Boolean(me.features?.mechanical), pharmacy: Boolean(me.features?.pharmacy), civilService: Boolean(me.features?.civilService), psychometrician: Boolean(me.features?.psychometrician), medtech: Boolean(me.features?.medtech), criminology: Boolean(me.features?.criminology), driversLicense: Boolean(me.features?.driversLicense), aiTutor: Boolean(me.features?.aiTutor), odyChat: Boolean(me.features?.odyChat) },
    });
  }, [begin, reset]);

  useEffect(() => {
    // Leftovers from the device-only login used before accounts.
    try {
      localStorage.removeItem('cpa-session');
      localStorage.removeItem('cpa-last-account');
    } catch {
      /* ignore */
    }
    void refresh(true);
    return () => stopSyncRef.current?.();
  }, [refresh]);

  const recheck = useCallback(() => refresh(), [refresh]);

  const signOut = useCallback(async () => {
    setStatus('signing-out');
    if (stopSyncRef.current) await pushState().catch(() => undefined); // last save before the device is cleared
    await pausePush().catch(() => undefined); // the next person on this device shouldn't get these
    await api('/api/auth/logout', { body: {} }).catch(() => undefined);
    reset(true);
  }, [reset]);

  /** Updates fields of the signed-in session in place (after a payment or a profile edit). */
  const patchSession = useCallback((patch: Partial<Pick<Session, 'proUntil' | 'name'>>) => {
    const s = sessionRef.current;
    if (!s || Object.entries(patch).every(([k, v]) => s[k as keyof Session] === v)) return;
    const next = { ...s, ...patch };
    sessionRef.current = next;
    setSession(next);
    try {
      localStorage.setItem(LAST_USER_KEY, JSON.stringify(next));
    } catch {
      /* ignore */
    }
  }, []);
  const setProUntil = useCallback((proUntil: string | null) => patchSession({ proUntil }), [patchSession]);
  const setName = useCallback((name: string) => patchSession({ name }), [patchSession]);

  const value = useMemo(
    () => ({ status, session, synced, dataVersion, signOut, signedOutToLogin, refresh: recheck, setProUntil, setName, announcement, offer }),
    [status, session, synced, dataVersion, signOut, signedOutToLogin, recheck, setProUntil, setName, announcement, offer],
  );
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export default AuthProvider;
