import type { Locator, Page } from '@playwright/test';

/** Home page and the header that every page shares. */
export class HomePage {
  readonly signupLoginLink: Locator;
  readonly loggedInAs: Locator;

  constructor(private readonly page: Page) {
    this.signupLoginLink = page.getByRole('link', { name: 'Signup / Login' });
    // The header shows this as a link without an address, so it has no link role.
    this.loggedInAs = page.locator('a:has-text("Logged in as")');
  }

  async open(): Promise<void> {
    await this.page.goto('/');
  }

  async openSignupLogin(): Promise<void> {
    await this.open();
    await this.signupLoginLink.click();
  }
}
