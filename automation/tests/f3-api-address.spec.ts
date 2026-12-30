import { test, expect } from '../src/fixtures';
import { updateAccount } from '../src/api';
import { hasEnv } from '../src/config';
import { updatedDetails } from '../src/data';

// Risk R6 (CAT II): the checkout page shows wrong or stale account data after an update.
test.describe('F3 Checkout with API 13', () => {
  // Skip in beforeEach: it runs before the disposableUser fixture, which needs the password.
  test.beforeEach(() => {
    test.skip(!hasEnv('TEAM2_TEST_PASSWORD'), 'Set TEAM2_TEST_PASSWORD in .env');
  });

  test('TC-CHK-021 [R6] Address updated through API 13 appears on the checkout page', async ({
    cleanPage: page,
    homePage,
    loginPage,
    cartPage,
    checkoutPage,
    disposableUser,
    request,
  }, testInfo) => {
    testInfo.annotations.push({
      type: 'note',
      description:
        'Uses a disposable account instead of T2-02. The account is deleted (API 12) instead of restoring the address.',
    });

    const updated = await updateAccount(request, {
      ...updatedDetails,
      email: disposableUser.email,
      password: disposableUser.password,
    });
    expect(updated.responseCode, `API 13 failed: ${updated.raw}`).toBe(200);
    expect(updated.message).toBe('User updated!');

    await loginPage.open();
    await loginPage.login(disposableUser.email, disposableUser.password);
    await expect(homePage.loggedInAs).toBeVisible();

    await cartPage.prepareWithBlueTop();
    await cartPage.proceedToCheckout();
    await expect(page).toHaveURL(/\/checkout$/);

    for (const address of [checkoutPage.deliveryAddress, checkoutPage.billingAddress]) {
      await expect(address).toContainText(updatedDetails.address1);
      await expect(address).toContainText(updatedDetails.city);
      await expect(address).toContainText(updatedDetails.zipcode);
    }
  });
});
