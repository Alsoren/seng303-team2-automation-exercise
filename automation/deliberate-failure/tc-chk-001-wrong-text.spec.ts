import { test, expect } from '../src/fixtures';
import { validCard } from '../src/data';

// DELIBERATE FAILURE. This is TC-CHK-001 with one expected value changed on purpose:
// the site shows "Order Placed!", but the test expects "Order Shipped!".
// It is not part of the suite and not a defect of the site. Run it with: npm run test:deliberate-failure
test('DELIBERATE FAILURE: TC-CHK-001 [R1] with a wrong expected confirmation text', async ({
  loginPage,
  homePage,
  cartPage,
  checkoutPage,
  paymentPage,
  disposableUser,
}) => {
  await loginPage.open();
  await loginPage.login(disposableUser.email, disposableUser.password);
  await expect(homePage.loggedInAs).toContainText('Logged in as Team2 Tester01');

  await cartPage.prepareWithBlueTop();
  await cartPage.proceedToCheckout();
  await checkoutPage.expectSingleBlueTop();
  await checkoutPage.placeOrder();
  await paymentPage.pay(validCard);

  await expect(paymentPage.orderPlaced, 'Changed on purpose: the correct text is "Order Placed!"')
    .toHaveText(/order shipped!/i);
});
