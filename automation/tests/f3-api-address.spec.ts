import { test, expect } from '../src/fixtures';
import { updateAccount } from '../src/api';
import { prepareCart } from '../src/cart';
import { hasEnv } from '../src/config';
import { UserData } from '../src/data';
import { loggedInAs, openSignupLogin, submitLogin } from '../src/pages';

// TC-CHK-021 inputs from the frozen Manual Suite v1.0, except email and password.
const updatedDetails: Omit<UserData, 'email' | 'password'> = {
  name: 'Team2 Tester02',
  title: 'Mrs',
  birth_date: '11',
  birth_month: '01',
  birth_year: '2002',
  firstname: 'Tester02',
  lastname: 'Team2',
  company: 'Team2 QA',
  address1: '202 Updated Avenue',
  address2: 'Apt 2',
  country: 'United States',
  state: 'Texas',
  city: 'Dallas',
  zipcode: '75201',
  mobile_number: '5125550102',
};

test.describe('F3 Checkout with API 13', () => {
  // Skip in beforeEach: it runs before the disposableUser fixture, which needs the password.
  test.beforeEach(() => {
    test.skip(!hasEnv('TEAM2_TEST_PASSWORD'), 'Set TEAM2_TEST_PASSWORD in .env');
  });

  test('TC-CHK-021 Address updated through API 13 appears on the checkout page', async ({
    cleanPage: page,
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

    await openSignupLogin(page);
    await submitLogin(page, disposableUser.email, disposableUser.password);
    await expect(loggedInAs(page)).toBeVisible();

    await prepareCart(page);
    await page.getByText('Proceed To Checkout', { exact: true }).click();
    await expect(page).toHaveURL(/\/checkout$/);

    for (const id of ['#address_delivery', '#address_invoice']) {
      const address = page.locator(id);
      await expect(address).toContainText(updatedDetails.address1);
      await expect(address).toContainText(updatedDetails.city);
      await expect(address).toContainText(updatedDetails.zipcode);
    }
  });
});
