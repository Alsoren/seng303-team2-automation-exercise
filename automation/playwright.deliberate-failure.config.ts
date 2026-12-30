import { defineConfig } from '@playwright/test';
import base from './playwright.config';
import { reportFolder } from './src/reportFolder';

// One test with a wrong expected value on purpose, to show how the report points to the cause.
export default defineConfig(base, {
  testDir: './deliberate-failure',
  retries: 0,
  outputDir: './test-results/deliberate-failure',
  reporter: [['list'], ['html', { open: 'never', outputFolder: reportFolder('deliberate-failure') }], ['./src/overloadReporter.ts']],
  use: { trace: 'on', screenshot: 'on' },
});
