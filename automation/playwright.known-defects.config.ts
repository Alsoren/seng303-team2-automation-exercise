import { defineConfig } from '@playwright/test';
import base from './playwright.config';
import { reportFolder } from './src/reportFolder';

// The 14 cases linked to open defects. All of them should fail until the site is fixed.
export default defineConfig(base, {
  grep: /@known-defect/,
  retries: 0,
  outputDir: './test-results/known-defects',
  reporter: [['list'], ['html', { open: 'never', outputFolder: reportFolder('known-defects') }], ['./src/overloadReporter.ts']],
  use: { trace: 'off' },
});
