import { test, expect } from '../src/fixtures';
import { verifyLogin } from '../src/api';


test('home page loads', async ({ cleanPage, homePage }) => {
  await homePage.open();
  await expect(cleanPage).toHaveTitle(/Automation Exercise/i);
  await expect(homePage.signupLoginLink).toBeVisible();
});

test('API helper parses responseCode even though HTTP status is 200 (defects #14, #15)', async ({
  request,
  disposableUser,
}) => {
  const ok = await verifyLogin(request, disposableUser.email, disposableUser.password);
  expect(ok.httpStatus).toBe(200);
  expect(ok.responseCode).toBe(200);
  expect(ok.message).toBe('User exists!');

  const bad = await verifyLogin(request, 'team2.unknown@example.com', 'wrong');
  expect(bad.httpStatus).toBe(200); // HTTP 200 on errors (defect #14)
  expect(bad.responseCode).toBe(404);
});
