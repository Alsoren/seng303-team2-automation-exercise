import type { Page } from '@playwright/test';
import { test, expect } from '../src/fixtures';
import { expectSingleBlueTop, prepareCart } from '../src/cart';
import { hasEnv, requireEnv } from '../src/config';
import { validCard } from '../src/data';
import { fieldShowsError, loggedInAs, openSignupLogin, submitLogin } from '../src/pages';

const demoOrigin = 'https://automationexercise.com';

async function openPayment(page: Page): Promise<void> {
  await prepareCart(page);
  await page.getByText('Proceed To Checkout', { exact: true }).click();
  await expect(page).toHaveURL(demoOrigin + '/checkout');
  await expectSingleBlueTop(page);
  await page.getByRole('link', { name: 'Place Order', exact: true }).click();
  await expect(page).toHaveURL(demoOrigin + '/payment');
}

async function pay(page: Page, card: Readonly<typeof validCard>): Promise<void> {
  await page.locator('[data-qa="name-on-card"]').fill(card.nameOnCard);
  await page.locator('[data-qa="card-number"]').fill(card.number);
  await page.locator('[data-qa="cvc"]').fill(card.cvc);
  await page.locator('[data-qa="expiry-month"]').fill(card.expiryMonth);
  await page.locator('[data-qa="expiry-year"]').fill(card.expiryYear);
  await page.locator('[data-qa="pay-button"]').click();
}

// Capture failure evidence while keeping traces and video disabled.
test.use({
  trace: 'off',
  video: 'off',
  screenshot: 'only-on-failure',
});

test.describe('F3 Checkout', () => {
  // A retry after a missing confirmation could submit a second order.
  test.describe.configure({ retries: 0 });

  test.beforeEach(async ({ cleanPage: page, baseURL }) => {
    test.skip(!hasEnv('T2_01_EMAIL', 'TEAM2_TEST_PASSWORD'), 'Set the T2-01 credentials in .env');
    if (!baseURL || new URL(baseURL).origin !== demoOrigin) {
      throw new Error('Checkout requires the Automation Exercise demo site.');
    }

    await openSignupLogin(page);
    await expect(page).toHaveURL(demoOrigin + '/login');
    await expect(page.locator('form').filter({ has: page.locator('[data-qa="login-button"]') }))
      .toHaveAttribute('action', /^\/login\/?$/);
    try {
      await submitLogin(page, requireEnv('T2_01_EMAIL'), requireEnv('TEAM2_TEST_PASSWORD'));
    } catch {
      // A failed fill can include its input in Playwright's call log.
      throw new Error('T2-01 login could not be submitted. Check the login form locally.');
    }
    await expect(loggedInAs(page)).toContainText('Logged in as Team2 Tester01');

    await openPayment(page);
  });

  test('TC-CHK-001 Payment with valid data places the order', async ({ cleanPage: page }) => {
    await pay(page, validCard);
    await expect(page).toHaveURL(/^https:\/\/automationexercise\.com\/payment_done\/\d+\/?$/);
    const heading = page.locator('[data-qa="order-placed"]');
    await expect(heading).toBeVisible();
    await expect(heading).toHaveText(/order placed!/i);
    await expect(page.getByText('Congratulations! Your order has been confirmed!', { exact: true }))
      .toBeVisible();
  });

  const invalidPayments = [
    {
      id: '002',
      title: 'letters in card number',
      change: { number: 'abcd' },
      field: 'card-number',
      label: /card\s*(number|no\b)/i,
      defect: 'DEF-011: letters in card number accepted (manual runs 40, 46)',
    },
    {
      id: '003',
      title: '15-digit Visa number',
      change: { number: '411111111111111' },
      field: 'card-number',
      label: /card\s*(number|no\b)/i,
      defect: 'DEF-012: 15-digit card number accepted (manual runs 47, 48, 119)',
    },
    {
      id: '004',
      title: '17-digit card number',
      change: { number: '41111111111111111' },
      field: 'card-number',
      label: /card\s*(number|no\b)/i,
      defect: 'DEF-012: 17-digit card number accepted (manual runs 49, 50, 120)',
    },
    {
      id: '007',
      title: 'two-digit CVC',
      change: { cvc: '12' },
      field: 'cvc',
      label: /cvc|cvv|security code/i,
      defect: 'DEF-022: 2-digit CVC accepted (manual runs 57, 80)',
    },
    {
      id: '008',
      title: 'four-digit CVC',
      change: { cvc: '1234' },
      field: 'cvc',
      label: /cvc|cvv|security code/i,
      defect: 'DEF-022: 4-digit CVC accepted (manual runs 58, 83)',
    },
    {
      id: '009',
      title: 'letters in CVC',
      change: { cvc: 'abc' },
      field: 'cvc',
      label: /cvc|cvv|security code/i,
      defect: 'DEF-022: letters in CVC accepted (manual runs 59, 85)',
    },
    {
      id: '011',
      title: 'expiry month 00',
      change: { expiryMonth: '00' },
      field: 'expiry-month',
      label: /month|\bmm\b/i,
      defect: 'DEF-013: expiry month 00 accepted (manual runs 41, 81, 115)',
    },
    {
      id: '014',
      title: 'expiry month 13',
      change: { expiryMonth: '13' },
      field: 'expiry-month',
      label: /month|\bmm\b/i,
      defect: 'DEF-013: expiry month 13 accepted (manual runs 44, 82, 96, 116)',
    },
    {
      id: '016',
      title: 'an expired card (06/2025)',
      change: { expiryYear: '2025' },
      field: 'expiry-year',
      label: /year|\byyyy\b|expir/i,
      defect: 'DEF-017: expired card accepted (manual runs 63, 84, 117)',
    },
    {
      id: '018',
      title: 'letters in expiry year',
      change: { expiryYear: 'abcd' },
      field: 'expiry-year',
      label: /year|\byyyy\b|expir/i,
      defect: 'DEF-018: letters in expiry year accepted (manual runs 64, 86, 118)',
    },
    {
      id: '031',
      title: 'a card number that fails the Luhn check',
      change: { number: '4111111111111112' },
      field: 'card-number',
      label: /card\s*(number|no\b)/i,
      defect: 'DEF-020: card number failing the Luhn check accepted (manual runs 76, 111)',
    },
    {
      id: '032',
      title: 'digits only in Name on Card',
      change: { nameOnCard: '12345' },
      field: 'name-on-card',
      label: /name\s*on\s*card|card\s*holder/i,
      defect: 'DEF-021: digits-only name accepted (manual runs 77, 112)',
    },
  ] as const;

  for (const scenario of invalidPayments) {
    test(`TC-CHK-${scenario.id} Payment rejects ${scenario.title}`, async ({ cleanPage: page }, testInfo) => {
      testInfo.annotations.push({ type: 'known-defect', description: scenario.defect });
      await pay(page, { ...validCard, ...scenario.change });
      const field = page.locator(`[data-qa="${scenario.field}"]`);

      // A slow response is not proof of rejection. Wait for a concrete outcome.
      await expect.poll(async () => {
        if (page.url().startsWith(demoOrigin + '/payment_done/') ||
          await page.locator('[data-qa="order-placed"]').isVisible()) {
          return 'order placed';
        }
        if (await fieldShowsError(page, field, scenario.label)) return 'field error';
        return 'pending';
      }, { timeout: 10000, message: `Expected rejection of ${scenario.title}` })
        .not.toBe('pending');

      await expect(page, 'Invalid payment must stay on the payment page')
        .toHaveURL(demoOrigin + '/payment', { timeout: 1000 });
      await expect(page.locator('[data-qa="order-placed"]')).toBeHidden();
      expect(await fieldShowsError(page, field, scenario.label)).toBe(true);
    });
  }
});
