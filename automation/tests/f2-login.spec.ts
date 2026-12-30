import { test, expect } from '../src/fixtures';
import { requireEnv, hasEnv } from '../src/config';
import { unregisteredEmail, wrongPassword } from '../src/data';

// Risk R4 (CAT II): login accepts a wrong password or rejects a valid registered user.
test.describe('F2 Login', () => {
  // Skip in beforeEach: it runs before the disposableUser fixture, which needs the password.
  test.beforeEach(() => {
    test.skip(!hasEnv('TEAM2_TEST_PASSWORD'), 'Set TEAM2_TEST_PASSWORD in .env');
  });

  test('TC-LOGIN-001 [R4] Login with registered email and correct password', async ({
    cleanPage: page,
    homePage,
    loginPage,
  }) => {
    test.skip(!hasEnv('T2_01_EMAIL'), 'Set T2_01_EMAIL in .env');

    await loginPage.open();
    await loginPage.login(requireEnv('T2_01_EMAIL'), requireEnv('TEAM2_TEST_PASSWORD'));

    await expect(page).toHaveURL(/automationexercise\.com\/?$/);
    await expect(homePage.loggedInAs).toContainText('Logged in as Team2 Tester01');
  });

  test('TC-LOGIN-002 [R4] Login rejects registered email with wrong password', async ({ homePage, loginPage }) => {
    test.skip(!hasEnv('T2_07_EMAIL'), 'Set T2_07_EMAIL in .env');

    await loginPage.open();
    await loginPage.login(requireEnv('T2_07_EMAIL'), wrongPassword);

    await expect(loginPage.loginError).toHaveText('Your email or password is incorrect!');
    await expect(homePage.signupLoginLink).toBeVisible();
    await expect(homePage.loggedInAs).toHaveCount(0);
  });

  test('TC-LOGIN-003 [R4] Login rejects an unregistered email', async ({ homePage, loginPage }) => {
    await loginPage.open();
    await loginPage.login(unregisteredEmail, requireEnv('TEAM2_TEST_PASSWORD'));

    await expect(loginPage.loginError).toHaveText('Your email or password is incorrect!');
    await expect(homePage.signupLoginLink).toBeVisible();
    await expect(homePage.loggedInAs).toHaveCount(0);
  });

  test('TC-LOGIN-004 [R4] Account created through API 11 can log in through the UI', async ({
    cleanPage: page,
    homePage,
    loginPage,
    disposableUser,
  }) => {
    await loginPage.open();
    await loginPage.login(disposableUser.email, disposableUser.password);

    await expect(page).toHaveURL(/automationexercise\.com\/?$/);
    await expect(homePage.loggedInAs).toContainText(`Logged in as ${disposableUser.name}`);
  });
});
