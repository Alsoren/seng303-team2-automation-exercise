import { expect, type Locator, type Page } from '@playwright/test';
import { ProductPage } from './ProductPage';
import { expectSingleBlueTop } from './shared';

/** Cart page (/view_cart). */
export class CartPage {
  private readonly emptyMessage: Locator;
  private readonly firstItem: Locator;
  private readonly proceedToCheckoutButton: Locator;

  constructor(private readonly page: Page) {
    this.emptyMessage = page.locator('#empty_cart');
    this.firstItem = page.locator('#cart_info_table tr[id^="product-"]').first();
    // The site shows this as a link without an address, so it has no link role.
    this.proceedToCheckoutButton = page.getByText('Proceed To Checkout', { exact: true });
  }

  async open(): Promise<void> {
    await this.page.goto('/view_cart', { waitUntil: 'domcontentloaded' });
    await expect(this.emptyMessage.or(this.firstItem).filter({ visible: true }).first()).toBeVisible();
  }

  /**
   * Requires a signed-in session. Leaves the cart page open with one Blue Top.
   * An unexpected cart fails the test without modifying its contents.
   */
  async prepareWithBlueTop(): Promise<void> {
    await this.open();
    // Reuse the correct cart. Never remove another tester's items.
    if (await this.emptyMessage.isVisible()) {
      const product = new ProductPage(this.page);
      await product.open();
      await product.addToCartAndViewCart();
    }
    await expectSingleBlueTop(this.page);
    // Proceed To Checkout works through page scripts. A click before they load does nothing.
    await this.page.waitForLoadState('domcontentloaded');
  }

  async proceedToCheckout(): Promise<void> {
    await this.proceedToCheckoutButton.click();
  }
}
