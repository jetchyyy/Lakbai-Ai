/**
 * Store app mode: the site running inside the Google Play app (a Trusted Web Activity).
 *
 * Google Play requires Play Billing for digital purchases, so inside the store app we
 * hide every way to buy (Plans, Ody top-ups, offers) and the "Install app" prompt.
 * Pro bought on the website still works in the app.
 *
 * The Play app opens /?app=android; we remember that for the session, because the TWA
 * shares storage with Chrome and a localStorage flag would leak into the browser.
 */
const KEY = 'lakbai-store-app';

export function detectStoreApp(win: Window | undefined = typeof window !== 'undefined' ? window : undefined): boolean {
  if (!win) return false;
  try {
    const fromUrl = new URL(win.location.href).searchParams.get('app') === 'android';
    const fromReferrer = Boolean(win.document?.referrer?.startsWith('android-app://'));
    if (fromUrl || fromReferrer) {
      win.sessionStorage.setItem(KEY, 'android');
      return true;
    }
    return win.sessionStorage.getItem(KEY) === 'android';
  } catch {
    return false;
  }
}

/** True inside the Google Play app. Fixed for the page's lifetime. */
export const IS_STORE_APP = detectStoreApp();
