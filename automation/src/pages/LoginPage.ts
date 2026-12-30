import { expect, type Locator, type Page } from '@playwright/test';
import { HomePage } from './HomePage';
import { fillSecret } from './shared';

/** Signup / Login page (/login): the login form and the "New User Signup!" form. */
export class LoginPage {
  readonly loginEmail: Locator;
  readonly loginPassword: Locator;
  readonly loginButton: Locator;
  readonly loginError: Locator;
  readonly signupName: Locator;
  readonly signupEmail: Locator;
  readonly signupButton: Locator;
  readonly signupError: Locator;
  private readonly loginForm: Locator;

  constructor(private readonly page: Page) {
    this.loginEmail = page.getByTestId('login-email');
    this.loginPassword = page.getByTestId('login-password');
    this.loginButton = page.getByTestId('login-button');
    this.loginForm = page.locator('form').filter({ has: this.loginButton });
    // The site gives its error messages no role, label or test id.
    this.loginError = page.locator('form[action="/login"] p');
    this.signupName = page.getByTestId('signup-name');
    this.signupEmail = page.getByTestId('signup-email');
    this.signupButton = page.getByTestId('signup-button');
    this.signupError = page.locator('form[action="/signup"] p');
  }

  /** Opens the page the way a user does: home page, then Signup / Login in the header. */
  async open(): Promise<void> {
    await new HomePage(this.page).openSignupLogin();
    await expect(this.signupName).toBeVisible();
  }

  /** Checks that the form sends the password to this site before anything is typed. */
  async expectFormPostsToSite(): Promise<void> {
    await expect(this.loginForm).toHaveAttribute('action', /^\/login\/?$/);
  }

  async login(email: string, password: string): Promise<void> {
    await this.loginEmail.fill(email);
    await fillSecret(this.loginPassword, password);
    await this.loginButton.click();
  }

  async startSignup(name: string, email: string): Promise<void> {
    await this.signupName.fill(name);
    await this.signupEmail.fill(email);
    await this.signupButton.click();
  }
}
