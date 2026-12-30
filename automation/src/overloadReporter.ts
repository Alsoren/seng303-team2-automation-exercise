import type { Reporter, TestCase, TestResult } from '@playwright/test/reporter';

export const OVERLOAD_ANNOTATION = 'site-overloaded';
export const OVERLOAD_MESSAGE = 'SITE OVERLOADED, this run is not valid';
export const OVERLOAD_TEXT = /under heavy load|queue full/i;

/**
 * Prints a warning at the end of a run when the demo site answered with its "heavy load (queue full)" page (risk R12).
 * Such a test fails before it reaches the step it checks, so the failure says nothing about a defect.
 * The reporter only prints. It never changes a result.
 */
export default class OverloadReporter implements Reporter {
  private readonly affected = new Set<string>();

  onTestEnd(test: TestCase, result: TestResult): void {
    if (result.status === 'passed' || result.status === 'skipped') return;
    const marked = result.annotations.some((a) => a.type === OVERLOAD_ANNOTATION);
    // API calls get the same page as text, for example when a test creates its account.
    const inError = result.errors.some((e) => OVERLOAD_TEXT.test(e.message ?? ''));
    if (marked || inError) this.affected.add(test.title);
  }

  onEnd(): void {
    if (!this.affected.size) return;
    const line = '='.repeat(78);
    console.log(`\n${line}\n${OVERLOAD_MESSAGE}.\nTests stopped by the "heavy load (queue full)" page:`);
    for (const title of this.affected) console.log(`  - ${title}`);
    console.log(`Log this run as not valid, wait a few minutes and run again.\n${line}`);
  }

  printsToStdio(): boolean {
    return false;
  }
}
