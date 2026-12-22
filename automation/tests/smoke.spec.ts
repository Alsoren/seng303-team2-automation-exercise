import { test, expect } from '../src/fixtures';
import { hasEnv, requireEnv } from '../src/config';
import { verifyLogin } from '../src/api';


test('home page loads', async ({ cleanPage }) => {
  await cleanPage.goto('/');
  await expect(cleanPage).toHaveTitle(/Automation Exercise/i);
  await expect(cleanPage.locator('a[href="/login"]').first()).toBeVisible();
});

test('API helper parses responseCode even though HTTP status is 200 (defects #14, #15)', async ({ request }) => {
  test.skip(!hasEnv('T2_07_EMAIL', 'TEAM2_TEST_PASSWORD'), 'Set T2_07_EMAIL and TEAM2_TEST_PASSWORD in .env');
  const ok = await verifyLogin(request, requireEnv('T2_07_EMAIL'), requireEnv('TEAM2_TEST_PASSWORD'));
  expect(ok.httpStatus).toBe(200);
  expect(ok.responseCode).toBe(200);
  expect(ok.message).toBe('User exists!');

  const bad = await verifyLogin(request, 'team2.unknown@example.com', 'wrong');
  expect(bad.httpStatus).toBe(200); // HTTP 200 on errors (defect #14)
  expect(bad.responseCode).toBe(404);
});

test.describe('disposable account', () => {
  // Skip in beforeEach: it runs before the disposableUser fixture, which needs the password.
  test.beforeEach(() => {
    test.skip(!hasEnv('TEAM2_TEST_PASSWORD'), 'Set TEAM2_TEST_PASSWORD in .env');
  });

  test('disposable account fixture creates and removes an account', async ({ disposableUser, request }) => {
    const res = await verifyLogin(request, disposableUser.email, disposableUser.password);
    expect(res.responseCode).toBe(200);
  });
});
