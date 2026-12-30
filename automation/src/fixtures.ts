import { test as base, expect, APIRequestContext } from '@playwright/test';
import { THROWAWAY_PASSWORD } from './config';
import { buildUser, uniqueEmail, UserData } from './data';
import { createAccount, deleteAccount } from './api';
import { OVERLOAD_ANNOTATION, OVERLOAD_MESSAGE, OVERLOAD_TEXT } from './overloadReporter';
import { CartPage, CheckoutPage, HomePage, LoginPage, PaymentPage, SignupPage } from './pages';

const BLOCKED_HOSTS = [
  'googlesyndication.com',
  'doubleclick.net',
  'googleadservices.com',
  'adservice.google.com',
  'pagead2.googlesyndication.com',
];

export const test = base.extend<{
  cleanPage: import('@playwright/test').Page;
  /** A new account for this test only: created with API 11, deleted with API 12 even when the test fails. */
  disposableUser: UserData;
  freshEmail: (tag: string) => string;
  homePage: HomePage;
  loginPage: LoginPage;
  signupPage: SignupPage;
  cartPage: CartPage;
  checkoutPage: CheckoutPage;
  paymentPage: PaymentPage;
}>({
  cleanPage: async ({ page }, use, testInfo) => {
    await page.route('**/*', (route) => {
      const host = new URL(route.request().url()).hostname;
      if (BLOCKED_HOSTS.some((h) => host.endsWith(h))) return route.abort();
      return route.continue();
    });
    page.on('load', async () => {
      const consent = page.locator('button.fc-cta-consent, .fc-button.fc-cta-consent').first();
      if (await consent.isVisible().catch(() => false)) {
        await consent.click().catch(() => undefined);
      }
    });
    await use(page);

    // Mark a failure caused by the overload page of the demo site (risk R12). The result itself does not change.
    if (testInfo.status !== testInfo.expectedStatus) {
      const overloaded = await page.getByText(OVERLOAD_TEXT).first().isVisible().catch(() => false);
      if (overloaded) testInfo.annotations.push({ type: OVERLOAD_ANNOTATION, description: OVERLOAD_MESSAGE });
    }
  },

  freshEmail: async ({ playwright, baseURL }, use) => {
    const used: string[] = [];
    await use((tag: string) => {
      const email = uniqueEmail(tag);
      used.push(email);
      return email;
    });
    const api: APIRequestContext = await playwright.request.newContext({ baseURL });
    const leftBehind: string[] = [];
    for (const email of used) {
      const res = await deleteAccount(api, email, THROWAWAY_PASSWORD).catch(() => undefined);
      if (res?.responseCode !== 200 && res?.responseCode !== 404) leftBehind.push(email);
    }
    await api.dispose();
    expect(leftBehind, 'Test accounts not deleted, remove them by hand').toEqual([]);
  },

  disposableUser: async ({ playwright, baseURL }, use) => {
    const api: APIRequestContext = await playwright.request.newContext({ baseURL });
    const user = buildUser(THROWAWAY_PASSWORD);
    const created = await createAccount(api, user);
    expect(created.responseCode, `API 11 failed: ${created.raw}`).toBe(201);
    await use(user);
    const removed = await deleteAccount(api, user.email, user.password);
    await api.dispose();
    expect(removed.responseCode, `Test account ${user.email} not deleted: ${removed.raw}`).toBe(200);
  },

  // Page objects. All of them use cleanPage, so ads stay blocked in every test.
  homePage: async ({ cleanPage }, use) => use(new HomePage(cleanPage)),
  loginPage: async ({ cleanPage }, use) => use(new LoginPage(cleanPage)),
  signupPage: async ({ cleanPage }, use) => use(new SignupPage(cleanPage)),
  cartPage: async ({ cleanPage }, use) => use(new CartPage(cleanPage)),
  checkoutPage: async ({ cleanPage }, use) => use(new CheckoutPage(cleanPage)),
  paymentPage: async ({ cleanPage }, use) => use(new PaymentPage(cleanPage)),
});

export { expect };
