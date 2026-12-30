import type { Locator, Page } from '@playwright/test';
import { expectSingleBlueTop } from './shared';

/** Checkout page (/checkout): address details and order review. */
export class CheckoutPage {
  readonly deliveryAddress: Locator;
  readonly billingAddress: Locator;
  private readonly placeOrderLink: Locator;

  constructor(private readonly page: Page) {
    this.deliveryAddress = page.locator('#address_delivery');
    this.billingAddress = page.locator('#address_invoice');
    this.placeOrderLink = page.getByRole('link', { name: 'Place Order', exact: true });
  }

  async expectSingleBlueTop(): Promise<void> {
    await expectSingleBlueTop(this.page);
  }

  async placeOrder(): Promise<void> {
    await this.placeOrderLink.click();
  }
}
