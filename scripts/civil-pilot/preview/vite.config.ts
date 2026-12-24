// Local-only page to try the Civil pilot items: `npm run pilot:civil`. Never part of the build.
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  root: fileURLToPath(new URL('../../..', import.meta.url)),
  plugins: [react()],
  // reports and Ask Ody need the server and a login, which this page doesn't have
  resolve: { alias: [{ find: /^\.\/(ReportQuestion|AskOdy)$/, replacement: fileURLToPath(new URL('./Nothing.tsx', import.meta.url)) }] },
  server: { port: 5271, strictPort: true, open: '/scripts/civil-pilot/preview/index.html' },
})
