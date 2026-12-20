import { defineConfig } from '@playwright/test';
const baseURL = process.env.APP_URL ?? 'http://127.0.0.1:5173';
export default defineConfig({
  testDir: './tests/e2e',
  use: { baseURL, headless: true, channel: process.env.PLAYWRIGHT_BROWSER_CHANNEL === 'chrome' ? 'chrome' : undefined },
  webServer: process.env.APP_URL ? undefined : {
    command: process.platform === 'win32' ? 'npm.cmd run dev --prefix ../Excercise_0 -- --host 127.0.0.1 --port 5173' : 'npm run dev --prefix ../Excercise_0 -- --host 127.0.0.1 --port 5173',
    url: baseURL, reuseExistingServer: !process.env.CI, timeout: 120_000,
  },
});
