import { defineConfig } from '@playwright/test';
import base from './playwright.config';
import { reportFolder } from './src/reportFolder';

// The 8 cases without an open defect. All of them should pass.
// No retries: a test that passes only on the second attempt must be visible as a failure.
export default defineConfig(base, {
  grep: /TC-/,
  grepInvert: /@known-defect/,
  retries: 0,
  outputDir: './test-results/passing',
  reporter: [['list'], ['html', { open: 'never', outputFolder: reportFolder('passing') }], ['./src/overloadReporter.ts']],
  use: { trace: 'off' },
});
