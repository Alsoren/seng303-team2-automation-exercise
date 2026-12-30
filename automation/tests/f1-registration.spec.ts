import { test, expect } from '../src/fixtures';
import { requireEnv, hasEnv } from '../src/config';
import { duplicateSignupName, regCaseInput } from '../src/data';

// Risk R2 (CAT II): registration stores invalid contact data.
test.describe('F1 Registration', () => {
  test.beforeEach(() => {
    test.skip(!hasEnv('TEAM2_TEST_PASSWORD'), 'Set TEAM2_TEST_PASSWORD in .env');
  });

  test('TC-REG-001 [R2] Registration with valid data creates the account', async ({
    homePage,
    loginPage,
    signupPage,
    freshEmail,
  }) => {
    const input = regCaseInput(requireEnv('TEAM2_TEST_PASSWORD'), freshEmail('reg001'));

    await loginPage.open();
    await loginPage.startSignup(input.name, input.email);
    await signupPage.fillForm(input);
    await signupPage.createAccount();

    await expect(signupPage.accountCreated).toHaveText(/Account Created!/i);
    await signupPage.continueButton.click();
    await expect(homePage.loggedInAs).toContainText('Logged in as Team2 Reg');
  });

  test('TC-REG-002 [R2] Signup rejects letters in Mobile Number', async ({
    cleanPage: page,
    loginPage,
    signupPage,
    freshEmail,
  }, testInfo) => {
    testInfo.annotations.push({ type: 'known-defect', description: 'DEF-007: invalid mobile number accepted (manual runs 14, 15)' });
    const input = regCaseInput(requireEnv('TEAM2_TEST_PASSWORD'), freshEmail('reg002'), { mobile: 'abdx' });

    await loginPage.open();
    await loginPage.startSignup(input.name, input.email);
    await signupPage.fillForm(input);
    await signupPage.createAccount();
    await signupPage.waitForPossibleCreation();

    // Expected: an error for Mobile Number and no "ACCOUNT CREATED!" page.
    await expect(signupPage.accountCreated).toHaveCount(0);
    await expect(page).not.toHaveURL(/account_created/);
    expect(await signupPage.mobileNumberShowsError(), 'An error message for Mobile Number should be shown').toBe(true);
  });

  test('TC-REG-004 [R2] Signup rejects letters in Zipcode', async ({
    cleanPage: page,
    loginPage,
    signupPage,
    freshEmail,
  }, testInfo) => {
    testInfo.annotations.push({ type: 'known-defect', description: 'DEF-008: alphabetic zipcode accepted (manual runs 18, 19)' });
    const input = regCaseInput(requireEnv('TEAM2_TEST_PASSWORD'), freshEmail('reg004'), { zipcode: 'abdx' });

    await loginPage.open();
    await loginPage.startSignup(input.name, input.email);
    await signupPage.fillForm(input);
    await signupPage.createAccount();
    await signupPage.waitForPossibleCreation();

    await expect(signupPage.accountCreated).toHaveCount(0);
    await expect(page).not.toHaveURL(/account_created/);
    expect(await signupPage.zipcodeShowsError(), 'An error message for Zipcode should be shown').toBe(true);
  });

  test('TC-REG-016 [R2] Signup rejects an email that is already registered', async ({
    loginPage,
    signupPage,
  }, testInfo) => {
    test.skip(!hasEnv('T2_07_EMAIL'), 'Set T2_07_EMAIL in .env');
    testInfo.annotations.push({
      type: 'note',
      description: 'DEF-009 (#9) was Rejected after independent re-runs 108 (Firefox) and 113 (Chrome) passed; run 32 was not reproduced.',
    });

    await loginPage.open();
    await loginPage.startSignup(duplicateSignupName, requireEnv('T2_07_EMAIL'));

    await expect(loginPage.signupError).toHaveText('Email Address already exist!');
    await expect(signupPage.password).toHaveCount(0);
  });
});
