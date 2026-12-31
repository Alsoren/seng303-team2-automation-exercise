# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: f3-checkout.spec.ts >> F3 Checkout >> TC-CHK-008 [R1] Payment rejects four-digit CVC
- Location: tests\f3-checkout.spec.ts:60:5

# Error details

```
Error: Invalid payment must stay on the payment page

expect(page).toHaveURL(expected) failed

Expected: "https://automationexercise.com/payment"
Received: "https://automationexercise.com/payment_done/500"
Timeout:  1000ms

Call log:
  - Invalid payment must stay on the payment page with timeout 1000ms
    9 × locator resolved to <html lang="en">…</html>
      - unexpected value "https://automationexercise.com/payment_done/500"

```

```yaml
- banner:
  - link "Automation Exercise website":
    - /url: /
    - img "Automation Exercise website"
  - list:
    - listitem:
      - link " Home":
        - /url: /
    - listitem:
      - link " Products":
        - /url: /products
    - listitem:
      - link " Cart":
        - /url: /view_cart
    - listitem:
      - link " Logout":
        - /url: /logout
    - listitem:
      - link " Delete Account":
        - /url: /delete_account
    - listitem:
      - link " Test Cases":
        - /url: /test_cases
    - listitem:
      - link " API Testing":
        - /url: /api_list
    - listitem:
      - link " Video Tutorials":
        - /url: https://www.youtube.com/c/AutomationExercise
    - listitem:
      - link " Contact us":
        - /url: /contact_us
    - listitem:  Logged in as Team2 Tester01
- heading "Order Placed!" [level=2]
- paragraph: Congratulations! Your order has been confirmed!
- link "Download Invoice":
  - /url: /download_invoice/500
- link "Continue":
  - /url: /
- contentinfo:
  - heading "Subscription" [level=2]
  - textbox "Your email address" [required]
  - button ""
  - paragraph: Get the most recent updates from our site and be updated your self...
  - paragraph: Copyright © 2021 All rights reserved
```

# Test source

```ts
  1  | import { test, expect } from '../src/fixtures';
  2  | import { DEMO_ORIGIN, requireDemoSite } from '../src/config';
  3  | import { invalidPayments, validCard } from '../src/data';
  4  | 
  5  | // Cases that fail because of an open defect. They stay red until the site is fixed.
  6  | const knownDefect = { tag: '@known-defect' };
  7  | 
  8  | // Capture failure evidence while keeping traces and video disabled.
  9  | test.use({
  10 |   trace: 'off',
  11 |   video: 'off',
  12 |   screenshot: 'only-on-failure',
  13 | });
  14 | 
  15 | // Risk R1 (CAT I): the payment form accepts invalid card data and completes the order.
  16 | test.describe('F3 Checkout', () => {
  17 |   // A retry after a missing confirmation could submit a second order.
  18 |   test.describe.configure({ retries: 0 });
  19 | 
  20 |   test.beforeEach(async ({
  21 |     cleanPage: page,
  22 |     baseURL,
  23 |     homePage,
  24 |     loginPage,
  25 |     cartPage,
  26 |     checkoutPage,
  27 |     disposableUser,
  28 |   }) => {
  29 |     requireDemoSite(baseURL);
  30 | 
  31 |     await loginPage.open();
  32 |     await expect(page).toHaveURL(DEMO_ORIGIN + '/login');
  33 |     await loginPage.expectFormPostsToSite();
  34 |     try {
  35 |       await loginPage.login(disposableUser.email, disposableUser.password);
  36 |     } catch {
  37 |       // A failed fill can include its input in Playwright's call log.
  38 |       throw new Error('Login could not be submitted. Check the login form locally.');
  39 |     }
  40 |     await expect(homePage.loggedInAs).toContainText('Logged in as Team2 Tester01');
  41 | 
  42 |     await cartPage.prepareWithBlueTop();
  43 |     await cartPage.proceedToCheckout();
  44 |     await expect(page).toHaveURL(DEMO_ORIGIN + '/checkout');
  45 |     await checkoutPage.expectSingleBlueTop();
  46 |     await checkoutPage.placeOrder();
  47 |     await expect(page).toHaveURL(DEMO_ORIGIN + '/payment');
  48 |   });
  49 | 
  50 |   test('TC-CHK-001 [R1] Payment with valid data places the order', async ({ cleanPage: page, paymentPage }) => {
  51 |     await paymentPage.pay(validCard);
  52 | 
  53 |     await expect(page).toHaveURL(/^https:\/\/automationexercise\.com\/payment_done\/\d+\/?$/);
  54 |     await expect(paymentPage.orderPlaced).toBeVisible();
  55 |     await expect(paymentPage.orderPlaced).toHaveText(/order placed!/i);
  56 |     await expect(paymentPage.confirmation).toBeVisible();
  57 |   });
  58 | 
  59 |   for (const { id, title, change, field, label, defect } of invalidPayments) {
  60 |     test(`TC-CHK-${id} [R1] Payment rejects ${title}`, knownDefect, async ({ cleanPage: page, paymentPage }, testInfo) => {
  61 |       testInfo.annotations.push({ type: 'known-defect', description: defect });
  62 |       await paymentPage.pay({ ...validCard, ...change });
  63 | 
  64 |       // A slow response is not proof of rejection. Wait for a concrete outcome.
  65 |       await expect
  66 |         .poll(() => paymentPage.outcome(field, label), {
  67 |           timeout: 10_000,
  68 |           message: `Expected rejection of ${title}`,
  69 |         })
  70 |         .not.toBe('pending');
  71 | 
  72 |       await expect(page, 'Invalid payment must stay on the payment page')
> 73 |         .toHaveURL(DEMO_ORIGIN + '/payment', { timeout: 1000 });
     |          ^ Error: Invalid payment must stay on the payment page
  74 |       await expect(paymentPage.orderPlaced).toBeHidden();
  75 |       expect(await paymentPage.showsErrorFor(field, label)).toBe(true);
  76 |     });
  77 |   }
  78 | });
  79 | 
```