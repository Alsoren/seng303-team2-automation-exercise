import { test, expect } from '../src/fixtures';
import { requireEnv, hasEnv } from '../src/config';
import { regCaseInput } from '../src/data';
import {
  openSignupLogin,
  submitNewUserSignup,
  fillAccountForm,
  clickCreateAccount,
  loggedInAs,
  fieldShowsError,
} from '../src/pages';

test.describe('F1 Registration', () => {
  test.beforeEach(() => {
    test.skip(!hasEnv('TEAM2_TEST_PASSWORD'), 'Set TEAM2_TEST_PASSWORD in .env');
  });

  test('TC-REG-001 Registration with valid data creates the account', async ({ cleanPage: page, freshEmail }) => {
    const input = regCaseInput(requireEnv('TEAM2_TEST_PASSWORD'), freshEmail('reg001'));

    await openSignupLogin(page);
    await submitNewUserSignup(page, input.name, input.email);
    await fillAccountForm(page, input);
    await clickCreateAccount(page);

    await expect(page.locator('[data-qa="account-created"]')).toHaveText(/Account Created!/i);
    await page.locator('[data-qa="continue-button"]').click();
    await expect(loggedInAs(page)).toContainText('Logged in as Team2 Reg');
  });

  test('TC-REG-002 Signup rejects letters in Mobile Number', async ({ cleanPage: page, freshEmail }, testInfo) => {
    testInfo.annotations.push({ type: 'known-defect', description: 'DEF-007: invalid mobile number accepted (manual runs 14, 15)' });
    const input = regCaseInput(requireEnv('TEAM2_TEST_PASSWORD'), freshEmail('reg002'), { mobile: 'abdx' });

    await openSignupLogin(page);
    await submitNewUserSignup(page, input.name, input.email);
    await fillAccountForm(page, input);
    await clickCreateAccount(page);
    await page.waitForURL(/account_created/, { timeout: 5_000 }).catch(() => undefined);

    // Expected: an error for Mobile Number and no "ACCOUNT CREATED!" page.
    await expect(page.locator('[data-qa="account-created"]')).toHaveCount(0);
    await expect(page).not.toHaveURL(/account_created/);
    expect(
      await fieldShowsError(page, page.locator('[data-qa="mobile_number"]'), /mobile|phone/i),
      'An error message for Mobile Number should be shown',
    ).toBe(true);
  });

  test('TC-REG-004 Signup rejects letters in Zipcode', async ({ cleanPage: page, freshEmail }, testInfo) => {
    testInfo.annotations.push({ type: 'known-defect', description: 'DEF-008: alphabetic zipcode accepted (manual runs 18, 19)' });
    const input = regCaseInput(requireEnv('TEAM2_TEST_PASSWORD'), freshEmail('reg004'), { zipcode: 'abdx' });

    await openSignupLogin(page);
    await submitNewUserSignup(page, input.name, input.email);
    await fillAccountForm(page, input);
    await clickCreateAccount(page);

    await page.waitForURL(/account_created/, { timeout: 5_000 }).catch(() => undefined);

    await expect(page.locator('[data-qa="account-created"]')).toHaveCount(0);
    await expect(page).not.toHaveURL(/account_created/);
    expect(
      await fieldShowsError(page, page.locator('[data-qa="zipcode"]'), /zip/i),
      'An error message for Zipcode should be shown',
    ).toBe(true);
  });

  test('TC-REG-016 Signup rejects an email that is already registered', async ({ cleanPage: page }, testInfo) => {
    test.skip(!hasEnv('T2_07_EMAIL'), 'Set T2_07_EMAIL in .env');
    testInfo.annotations.push({
      type: 'note',
      description: 'DEF-009 (#9) was Rejected after independent re-runs 108 (Firefox) and 113 (Chrome) passed; run 32 was not reproduced.',
    });

    await openSignupLogin(page);
    await submitNewUserSignup(page, 'Team2 Dup', requireEnv('T2_07_EMAIL'));

    await expect(page.locator('form[action="/signup"] p')).toHaveText('Email Address already exist!');
    await expect(page.locator('[data-qa="password"]')).toHaveCount(0);
  });
});
