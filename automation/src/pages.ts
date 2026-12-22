import { Page, Locator, expect } from '@playwright/test';


export interface SignupForm {
  title: 'Mr' | 'Mrs';
  name: string;
  email: string;
  password: string;
  day: string;
  month: string; 
  year: string;
  firstName: string;
  lastName: string;
  company: string;
  address1: string;
  address2: string;
  country: string;
  state: string;
  city: string;
  zipcode: string;
  mobile: string;
}


// fill() writes the typed value into the HTML report, so passwords are set directly on the field.
export async function fillSecret(field: Locator, value: string): Promise<void> {
  await expect(field).toBeEditable();
  await field.evaluate((el, v) => {
    (el as HTMLInputElement).value = v;
    el.dispatchEvent(new Event('input', { bubbles: true }));
    el.dispatchEvent(new Event('change', { bubbles: true }));
  }, value);
}


export async function openSignupLogin(page: Page): Promise<void> {
  await page.goto('/');
  await page.locator('a[href="/login"]').first().click();
  await expect(page.locator('[data-qa="signup-name"]')).toBeVisible();
}


export async function submitNewUserSignup(page: Page, name: string, email: string): Promise<void> {
  await page.locator('[data-qa="signup-name"]').fill(name);
  await page.locator('[data-qa="signup-email"]').fill(email);
  await page.locator('[data-qa="signup-button"]').click();
}


export async function fillAccountForm(page: Page, f: SignupForm): Promise<void> {
  await expect(page.locator('[data-qa="password"]')).toBeVisible();
  await page.locator(f.title === 'Mr' ? '#id_gender1' : '#id_gender2').check();
  await fillSecret(page.locator('[data-qa="password"]'), f.password);
  await page.locator('[data-qa="days"]').selectOption(f.day);
  await page.locator('[data-qa="months"]').selectOption({ label: f.month });
  await page.locator('[data-qa="years"]').selectOption(f.year);
  await page.locator('[data-qa="first_name"]').fill(f.firstName);
  await page.locator('[data-qa="last_name"]').fill(f.lastName);
  await page.locator('[data-qa="company"]').fill(f.company);
  await page.locator('[data-qa="address"]').fill(f.address1);
  await page.locator('[data-qa="address2"]').fill(f.address2);
  await page.locator('[data-qa="country"]').selectOption({ label: f.country });
  await page.locator('[data-qa="state"]').fill(f.state);
  await page.locator('[data-qa="city"]').fill(f.city);
  await page.locator('[data-qa="zipcode"]').fill(f.zipcode);
  await page.locator('[data-qa="mobile_number"]').fill(f.mobile);
}


export async function clickCreateAccount(page: Page): Promise<void> {
  await page.locator('[data-qa="create-account"]').click();
}


export async function submitLogin(page: Page, email: string, password: string): Promise<void> {
  await page.locator('[data-qa="login-email"]').fill(email);
  await fillSecret(page.locator('[data-qa="login-password"]'), password);
  await page.locator('[data-qa="login-button"]').click();
}


export function loggedInAs(page: Page): Locator {
  return page.locator('a:has-text("Logged in as")');
}


export async function fieldShowsError(page: Page, field: Locator, fieldName: RegExp): Promise<boolean> {
  const invalid = await field
    .evaluate((el) => !(el as HTMLInputElement).validity.valid, undefined, { timeout: 2_000 })
    .catch(() => false);
  if (invalid) return true;
  const problem = /invalid|not valid|valid|digits|numeric|numbers? only|only numbers?|must|incorrect|error/i;
  const messages = page.getByText(fieldName).filter({ hasText: problem, visible: true });
  return (await messages.count()) > 0;
}
