import { defineConfig, devices } from '@playwright/test';
import * as dotenv from 'dotenv';

dotenv.config();

// Failed tests would save a page snapshot in error-context.md that can contain the password.
process.env.PLAYWRIGHT_NO_COPY_PROMPT = '1';

export default defineConfig({
  testDir: './tests',
  timeout: 60_000,
  expect: { timeout: 10_000 },
  // The site is a shared public demo (risk R12/R13) and tests reuse team accounts:
  // run serially to avoid interference between parallel checkouts.
  fullyParallel: false,
  workers: 1,
  retries: 1,
  reporter: [['list'], ['html', { open: 'never' }], ['./src/overloadReporter.ts']],
  use: {
    baseURL: process.env.BASE_URL ?? 'https://automationexercise.com',
    // The site marks its fields with data-qa, so getByTestId uses that attribute.
    testIdAttribute: 'data-qa',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'off',
    navigationTimeout: 30_000,
  },
  projects: [
    { name: 'chrome', use: { ...devices['Desktop Chrome'], channel: 'chrome' } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
  ],
});
