import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './styles/index.css'
import { isStandaloneMode } from './lib/pwaInstall'
import { ErrorBoundary } from './components/common/ErrorBoundary'
import { reloadOnceForChunkError } from './lib/chunkRecovery'

// Auto-recover when Vite fails to preload a stale chunk after a new deploy.
window.addEventListener('vite:preloadError', (event) => {
  event.preventDefault()
  reloadOnceForChunkError()
})

// The installed app doesn't pinch or double-tap zoom, like other phone apps.
// Browser tabs still can: people with low vision rely on it.
if (isStandaloneMode()) {
  document.querySelector('meta[name="viewport"]')?.setAttribute('content', 'width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no, viewport-fit=cover')
  document.documentElement.style.touchAction = 'pan-x pan-y'
  // iPhones ignore the viewport setting, so stop the pinch itself.
  document.addEventListener('gesturestart', (e) => e.preventDefault(), { passive: false })
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  </React.StrictMode>,
)
