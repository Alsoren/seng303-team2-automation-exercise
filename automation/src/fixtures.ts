import { test as base, expect, APIRequestContext } from '@playwright/test';
import { requireEnv } from './config';
import { buildUser, UserData } from './data';
import { createAccount, deleteAccount } from './api';

/** Ad and tracking hosts that can cover the page or block clicks (risk R11). */
const BLOCKED_HOSTS = [
  'googlesyndication.com',
  'doubleclick.net',
  'googleadservices.com',
  'adservice.google.com',
  'pagead2.googlesyndication.com',
];

export const test = base.extend<{
  /** Page with ad requests blocked and the consent banner dismissed when it appears. */
  cleanPage: import('@playwright/test').Page;
  /** Creates a disposable account through API 11 and deletes it (API 12) after the test. */
  disposableUser: UserData;
}>({
  cleanPage: async ({ page }, use) => {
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
  },

  disposableUser: async ({ playwright, baseURL }, use) => {
    const api: APIRequestContext = await playwright.request.newContext({ baseURL });
    const password = requireEnv('TEAM2_TEST_PASSWORD');
    const user = buildUser(password);
    const created = await createAccount(api, user);
    expect(created.responseCode, `API 11 failed: ${created.raw}`).toBe(201);
    await use(user);
    // Cleanup: only the account this fixture created. T2-01..T2-07 are never touched.
    await deleteAccount(api, user.email, user.password);
    await api.dispose();
  },
});

export { expect };
