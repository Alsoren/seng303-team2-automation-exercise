import { test, expect } from '../src/fixtures';
import { DEMO_ORIGIN, requireDemoSite } from '../src/config';
import { validCard } from '../src/data';

// DELIBERATE FAILURE. This is TC-CHK-001 with one expected value changed on purpose:
// the site shows "Order Placed!", but the test expects "Order Shipped!".
// It is not part of the suite and not a defect of the site. Run it with: npm run test:deliberate-failure
test('DELIBERATE FAILURE: TC-CHK-001 [R1] with a wrong expected confirmation text', async ({
  cleanPage: page,
  baseURL,
  loginPage,
  homePage,
  cartPage,
  checkoutPage,
  paymentPage,
  disposableUser,
}) => {
  // The same site checks as in tests/f3-checkout.spec.ts.
  requireDemoSite(baseURL);

  await loginPage.open();
  await expect(page).toHaveURL(DEMO_ORIGIN + '/login');
  await loginPage.expectFormPostsToSite();
  await loginPage.login(disposableUser.email, disposableUser.password);
  await expect(homePage.loggedInAs).toContainText('Logged in as Team2 Tester01');

  await cartPage.prepareWithBlueTop();
  await cartPage.proceedToCheckout();
  await expect(page).toHaveURL(DEMO_ORIGIN + '/checkout');
  await checkoutPage.expectSingleBlueTop();
  await checkoutPage.placeOrder();
  await expect(page).toHaveURL(DEMO_ORIGIN + '/payment');
  await paymentPage.pay(validCard);

  await expect(paymentPage.orderPlaced, 'Changed on purpose: the correct text is "Order Placed!"')
    .toHaveText(/order shipped!/i);
});
