import React from 'react';
import { isChunkLoadError, reloadOnceForChunkError } from '../../lib/chunkRecovery';

interface Props {
  children: React.ReactNode;
}

interface State {
  error: Error | null;
}

async function hardReload() {
  try {
    if ('caches' in window) {
      const keys = await caches.keys();
      await Promise.all(keys.map((k) => caches.delete(k)));
    }
  } catch {
    // ignore cache errors
  }
  window.location.reload();
}

/**
 * Prevents uncaught render or lazy-chunk errors from leaving the user on a blank screen.
 */
export class ErrorBoundary extends React.Component<Props, State> {
  state: State = { error: null };

  static getDerivedStateFromError(error: Error): State {
    return { error };
  }

  componentDidCatch(error: Error) {
    if (isChunkLoadError(error)) {
      reloadOnceForChunkError();
    }
  }

  render() {
    const { error } = this.state;
    if (!error) return this.props.children;

    const isChunk = isChunkLoadError(error);
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950 p-6 text-slate-900 dark:text-slate-100">
        <div className="max-w-md w-full rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-lg text-center space-y-4">
          <div className="mx-auto w-12 h-12 rounded-full bg-amber-100 dark:bg-amber-950/50 text-amber-600 dark:text-amber-400 grid place-items-center text-xl font-bold">
            !
          </div>
          <h1 className="font-display font-bold text-lg">
            {isChunk ? 'A new update is ready' : 'Something went wrong'}
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            {isChunk
              ? 'Lakbai AI was just updated. Tap below to reload the latest version.'
              : 'An unexpected error interrupted this page. Reloading usually fixes it right away.'}
          </p>
          {!isChunk && error.message && (
            <p className="text-[11px] font-mono text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800/80 rounded-lg px-3 py-2 break-words">
              {error.name}: {error.message}
            </p>
          )}
          <div className="flex flex-col sm:flex-row gap-2 justify-center pt-1">
            <button
              type="button"
              onClick={() => void hardReload()}
              className="inline-flex items-center justify-center min-h-[42px] px-5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold"
            >
              Reload app
            </button>
            <button
              type="button"
              onClick={() => {
                this.setState({ error: null });
                window.location.assign('/');
              }}
              className="inline-flex items-center justify-center min-h-[42px] px-5 rounded-xl border border-slate-200 dark:border-slate-700 text-sm font-semibold hover:bg-slate-50 dark:hover:bg-slate-800"
            >
              Go home
            </button>
          </div>
        </div>
      </div>
    );
  }
}

export default ErrorBoundary;
