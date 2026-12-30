import { expect, type Locator, type Page } from '@playwright/test';

/** Product details page of Blue Top (/product_details/1). Used only to prepare the cart. */
export class ProductPage {
  private readonly details: Locator;
  private readonly addedWindow: Locator;

  constructor(private readonly page: Page) {
    this.details = page.locator('.product-information');
    this.addedWindow = page.locator('#cartModal');
  }

  async open(): Promise<void> {
    await this.page.goto('/product_details/1', { waitUntil: 'domcontentloaded' });
    await expect(this.details.locator('h2')).toHaveText('Blue Top');
  }

  async addToCartAndViewCart(): Promise<void> {
    // The View Cart window opens only if this request succeeds, so check it and report the real cause.
    const [added] = await Promise.all([
      this.page.waitForResponse((r) => new URL(r.url()).pathname === '/add_to_cart/1', { timeout: 30_000 }),
      this.details.getByRole('button', { name: /add to cart/i }).click(),
    ]);
    expect(added.status(), 'The site did not accept the add to cart request').toBe(200);
    await this.addedWindow.getByRole('link', { name: 'View Cart' }).click();
  }
}
