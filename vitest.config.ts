import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    environment: 'node',
    include: ['src/**/*.test.ts', 'worker/**/*.test.ts'],
    // Several suites load every subject's content (now ~70 JSON banks) in beforeAll; 10 s timed out under load.
    hookTimeout: 60_000,
  },
});
