/**
 * Answers requests that match no static file (wrangler.jsonc sends those here).
 *
 * A build file under /assets/ that isn't there, e.g. in the first minutes of a deploy, must be a 404 that
 * nobody keeps. It used to get index.html with the one-year cache of /assets/*, which left that page broken
 * for whoever asked. Every other path (/play/run on refresh) gets the app shell so React Router handles it.
 */
export async function staticFallback(request: Request, assets: Pick<Fetcher, 'fetch'>): Promise<Response> {
  const url = new URL(request.url);
  if (url.pathname.startsWith('/assets/')) {
    return new Response('Not found', { status: 404, headers: { 'Cache-Control': 'no-store' } });
  }
  return assets.fetch(new Request(new URL('/', url), request));
}
