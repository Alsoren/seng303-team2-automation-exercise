import { test, expect } from '../src/fixtures';
import { requireEnv, hasEnv } from '../src/config';
import { openSignupLogin, submitLogin, loggedInAs } from '../src/pages';


test.describe('F2 Login', () => {
  // Skip in beforeEach: it runs before the disposableUser fixture, which needs the password.
  test.beforeEach(() => {
    test.skip(!hasEnv('TEAM2_TEST_PASSWORD'), 'Set TEAM2_TEST_PASSWORD in .env');
  });

  test('TC-LOGIN-001 Login with registered email and correct password', async ({ cleanPage: page }) => {
    test.skip(!hasEnv('T2_01_EMAIL', 'TEAM2_TEST_PASSWORD'), 'Set T2_01_EMAIL and TEAM2_TEST_PASSWORD in .env');

    await openSignupLogin(page);
    await submitLogin(page, requireEnv('T2_01_EMAIL'), requireEnv('TEAM2_TEST_PASSWORD'));

    await expect(page).toHaveURL(/automationexercise\.com\/?$/);
    await expect(loggedInAs(page)).toContainText('Logged in as Team2 Tester01');
  });

  test('TC-LOGIN-002 Login rejects registered email with wrong password', async ({ cleanPage: page }) => {
    test.skip(!hasEnv('T2_07_EMAIL'), 'Set T2_07_EMAIL in .env');

    await openSignupLogin(page);
    await submitLogin(page, requireEnv('T2_07_EMAIL'), 'WrongPass!1');

    await expect(page.locator('form[action="/login"] p')).toHaveText('Your email or password is incorrect!');
    await expect(page.locator('a[href="/login"]').first()).toBeVisible();
    await expect(loggedInAs(page)).toHaveCount(0);
  });

  test('TC-LOGIN-003 Login rejects an unregistered email', async ({ cleanPage: page }) => {
    test.skip(!hasEnv('TEAM2_TEST_PASSWORD'), 'Set TEAM2_TEST_PASSWORD in .env');

    await openSignupLogin(page);
    await submitLogin(page, 'team2.notregistered@example.com', requireEnv('TEAM2_TEST_PASSWORD'));

    await expect(page.locator('form[action="/login"] p')).toHaveText('Your email or password is incorrect!');
    await expect(page.locator('a[href="/login"]').first()).toBeVisible();
    await expect(loggedInAs(page)).toHaveCount(0);
  });

  test('TC-LOGIN-004 Account created through API 11 can log in through the UI', async ({ cleanPage: page, disposableUser }) => {
    await openSignupLogin(page);
    await submitLogin(page, disposableUser.email, disposableUser.password);
    await expect(page).toHaveURL(/automationexercise\.com\/?$/);
    await expect(loggedInAs(page)).toContainText(`Logged in as ${disposableUser.name}`);
  });
});
