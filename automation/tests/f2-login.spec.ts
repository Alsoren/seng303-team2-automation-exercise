import { test, expect } from '../src/fixtures';
import { THROWAWAY_PASSWORD } from '../src/config';
import { unregisteredEmail, wrongPassword } from '../src/data';

// Risk R4 (CAT II): login accepts a wrong password or rejects a valid registered user.
test.describe('F2 Login', () => {
  test('TC-LOGIN-001 [R4] Login with registered email and correct password', async ({
    cleanPage: page,
    homePage,
    loginPage,
    disposableUser,
  }) => {
    await loginPage.open();
    await loginPage.login(disposableUser.email, disposableUser.password);

    await expect(page).toHaveURL(/automationexercise\.com\/?$/);
    await expect(homePage.loggedInAs).toContainText('Logged in as Team2 Tester01');
  });

  test('TC-LOGIN-002 [R4] Login rejects registered email with wrong password', async ({
    homePage,
    loginPage,
    disposableUser,
  }) => {
    await loginPage.open();
    await loginPage.login(disposableUser.email, wrongPassword);

    await expect(loginPage.loginError).toHaveText('Your email or password is incorrect!');
    await expect(homePage.signupLoginLink).toBeVisible();
    await expect(homePage.loggedInAs).toHaveCount(0);
  });

  test('TC-LOGIN-003 [R4] Login rejects an unregistered email', async ({ homePage, loginPage }) => {
    await loginPage.open();
    await loginPage.login(unregisteredEmail, THROWAWAY_PASSWORD);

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
