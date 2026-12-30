import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://automationexercise.com/');
  await page.getByRole('link', { name: ' Signup / Login' }).click();
  await page.getByTestId('login-email').click();
  await page.getByTestId('login-email').fill('team2.notregistered@example.com');
  await page.getByTestId('login-password').click();
  await page.getByTestId('login-password').click();
  await page.getByTestId('login-password').fill('WrongPass!1');
  await page.getByTestId('login-button').click();
});