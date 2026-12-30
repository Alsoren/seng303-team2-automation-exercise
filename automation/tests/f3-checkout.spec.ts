import { test, expect } from '../src/fixtures';
import { DEMO_ORIGIN } from '../src/config';
import { invalidPayments, validCard } from '../src/data';

// Cases that fail because of an open defect. They stay red until the site is fixed.
const knownDefect = { tag: '@known-defect' };

// Capture failure evidence while keeping traces and video disabled.
test.use({
  trace: 'off',
  video: 'off',
  screenshot: 'only-on-failure',
});

// Risk R1 (CAT I): the payment form accepts invalid card data and completes the order.
test.describe('F3 Checkout', () => {
  // A retry after a missing confirmation could submit a second order.
  test.describe.configure({ retries: 0 });

  test.beforeEach(async ({
    cleanPage: page,
    baseURL,
    homePage,
    loginPage,
    cartPage,
    checkoutPage,
    disposableUser,
  }) => {
    if (!baseURL || new URL(baseURL).origin !== DEMO_ORIGIN) {
      throw new Error('Checkout requires the Automation Exercise demo site.');
    }

    await loginPage.open();
    await expect(page).toHaveURL(DEMO_ORIGIN + '/login');
    await loginPage.expectFormPostsToSite();
    try {
      await loginPage.login(disposableUser.email, disposableUser.password);
    } catch {
      // A failed fill can include its input in Playwright's call log.
      throw new Error('Login could not be submitted. Check the login form locally.');
    }
    await expect(homePage.loggedInAs).toContainText('Logged in as Team2 Tester01');

    await cartPage.prepareWithBlueTop();
    await cartPage.proceedToCheckout();
    await expect(page).toHaveURL(DEMO_ORIGIN + '/checkout');
    await checkoutPage.expectSingleBlueTop();
    await checkoutPage.placeOrder();
    await expect(page).toHaveURL(DEMO_ORIGIN + '/payment');
  });

  test('TC-CHK-001 [R1] Payment with valid data places the order', async ({ cleanPage: page, paymentPage }) => {
    await paymentPage.pay(validCard);

    await expect(page).toHaveURL(/^https:\/\/automationexercise\.com\/payment_done\/\d+\/?$/);
    await expect(paymentPage.orderPlaced).toBeVisible();
    await expect(paymentPage.orderPlaced).toHaveText(/order placed!/i);
    await expect(paymentPage.confirmation).toBeVisible();
  });

  for (const { id, title, change, field, label, defect } of invalidPayments) {
    test(`TC-CHK-${id} [R1] Payment rejects ${title}`, knownDefect, async ({ cleanPage: page, paymentPage }, testInfo) => {
      testInfo.annotations.push({ type: 'known-defect', description: defect });
      await paymentPage.pay({ ...validCard, ...change });

      // A slow response is not proof of rejection. Wait for a concrete outcome.
      await expect
        .poll(() => paymentPage.outcome(field, label), {
          timeout: 10_000,
          message: `Expected rejection of ${title}`,
        })
        .not.toBe('pending');

      await expect(page, 'Invalid payment must stay on the payment page')
        .toHaveURL(DEMO_ORIGIN + '/payment', { timeout: 1000 });
      await expect(paymentPage.orderPlaced).toBeHidden();
      expect(await paymentPage.showsErrorFor(field, label)).toBe(true);
    });
  }
});
