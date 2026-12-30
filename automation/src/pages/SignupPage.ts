import { expect, type Locator, type Page } from '@playwright/test';
import type { SignupForm } from '../data';
import { fieldShowsError, fillSecret } from './shared';

/** "Enter Account Information" page (/signup) and the "Account Created!" page after it. */
export class SignupPage {
  readonly password: Locator;
  readonly mobileNumber: Locator;
  readonly zipcode: Locator;
  readonly accountCreated: Locator;
  readonly continueButton: Locator;

  constructor(private readonly page: Page) {
    this.password = page.getByTestId('password');
    this.mobileNumber = page.getByTestId('mobile_number');
    this.zipcode = page.getByTestId('zipcode');
    this.accountCreated = page.getByTestId('account-created');
    this.continueButton = page.getByTestId('continue-button');
  }

  async fillForm(form: SignupForm): Promise<void> {
    const { page } = this;
    await expect(this.password).toBeVisible();
    await page.locator(form.title === 'Mr' ? '#id_gender1' : '#id_gender2').check();
    await fillSecret(this.password, form.password);
    await page.getByTestId('days').selectOption(form.day);
    await page.getByTestId('months').selectOption({ label: form.month });
    await page.getByTestId('years').selectOption(form.year);
    await page.getByTestId('first_name').fill(form.firstName);
    await page.getByTestId('last_name').fill(form.lastName);
    await page.getByTestId('company').fill(form.company);
    await page.getByTestId('address').fill(form.address1);
    await page.getByTestId('address2').fill(form.address2);
    await page.getByTestId('country').selectOption({ label: form.country });
    await page.getByTestId('state').fill(form.state);
    await page.getByTestId('city').fill(form.city);
    await this.zipcode.fill(form.zipcode);
    await this.mobileNumber.fill(form.mobile);
  }

  async createAccount(): Promise<void> {
    await this.page.getByTestId('create-account').click();
  }

  /** Gives the site time to open the "Account Created!" page. Staying on the form is not an error here. */
  async waitForPossibleCreation(): Promise<void> {
    await this.page.waitForURL(/account_created/, { timeout: 5_000 }).catch(() => undefined);
  }

  async mobileNumberShowsError(): Promise<boolean> {
    return fieldShowsError(this.page, this.mobileNumber, /mobile|phone/i);
  }

  async zipcodeShowsError(): Promise<boolean> {
    return fieldShowsError(this.page, this.zipcode, /zip/i);
  }
}
