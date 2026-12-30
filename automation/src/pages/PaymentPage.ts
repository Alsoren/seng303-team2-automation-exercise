import type { Locator, Page } from '@playwright/test';
import { DEMO_ORIGIN } from '../config';
import type { Card, CardField } from '../data';
import { fieldShowsError } from './shared';

/** Payment page (/payment) and the "Order Placed!" page after it. */
export class PaymentPage {
  readonly orderPlaced: Locator;
  readonly confirmation: Locator;

  constructor(private readonly page: Page) {
    this.orderPlaced = page.getByTestId('order-placed');
    this.confirmation = page.getByText('Congratulations! Your order has been confirmed!', { exact: true });
  }

  async pay(card: Readonly<Card>): Promise<void> {
    await this.page.getByTestId('name-on-card').fill(card.nameOnCard);
    await this.page.getByTestId('card-number').fill(card.number);
    await this.page.getByTestId('cvc').fill(card.cvc);
    await this.page.getByTestId('expiry-month').fill(card.expiryMonth);
    await this.page.getByTestId('expiry-year').fill(card.expiryYear);
    await this.page.getByTestId('pay-button').click();
  }

  async showsErrorFor(field: CardField, label: RegExp): Promise<boolean> {
    return fieldShowsError(this.page, this.page.getByTestId(field), label);
  }

  /** What the site did with the payment so far. "pending" is not proof of rejection. */
  async outcome(field: CardField, label: RegExp): Promise<'order placed' | 'field error' | 'pending'> {
    if (this.page.url().startsWith(DEMO_ORIGIN + '/payment_done/') || (await this.orderPlaced.isVisible())) {
      return 'order placed';
    }
    if (await this.showsErrorFor(field, label)) return 'field error';
    return 'pending';
  }
}
