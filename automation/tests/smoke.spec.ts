import { test, expect } from '../src/fixtures';
import { hasEnv, requireEnv } from '../src/config';
import { verifyLogin } from '../src/api';

// Setup check for PW-1. These are not the 14 suite cases; they only prove that the
// project, fixtures and helpers work before PW-2/PW-3 add the real scripts.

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

test('disposable account fixture creates and removes an account', async ({ disposableUser, request }) => {
  test.skip(!hasEnv('TEAM2_TEST_PASSWORD'), 'Set TEAM2_TEST_PASSWORD in .env');
  const res = await verifyLogin(request, disposableUser.email, disposableUser.password);
  expect(res.responseCode).toBe(200);
});
