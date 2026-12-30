import { expect, type Locator, type Page } from '@playwright/test';

// Helpers that more than one page file needs.

// fill() writes the typed value into the HTML report, so passwords are set directly on the field.
export async function fillSecret(field: Locator, value: string): Promise<void> {
  await expect(field).toBeEditable();
  await field.evaluate((el, v) => {
    (el as HTMLInputElement).value = v;
    el.dispatchEvent(new Event('input', { bubbles: true }));
    el.dispatchEvent(new Event('change', { bubbles: true }));
  }, value);
}

// True when the browser marks the field as invalid or the page shows an error message about it.
export async function fieldShowsError(page: Page, field: Locator, fieldName: RegExp): Promise<boolean> {
  const invalid = await field
    .evaluate((el) => !(el as HTMLInputElement).validity.valid, undefined, { timeout: 2_000 })
    .catch(() => false);
  if (invalid) return true;
  const problem = /invalid|not valid|valid|digits|numeric|numbers? only|only numbers?|must|incorrect|error/i;
  const messages = page.getByText(fieldName).filter({ hasText: problem, visible: true });
  return (await messages.count()) > 0;
}

// The cart page and the checkout page show the same product table.
export async function expectSingleBlueTop(page: Page): Promise<void> {
  const items = page.locator('tbody tr:has(.cart_description)');
  await expect(items).toHaveCount(1);
  await expect(items.locator('.cart_description a')).toHaveText('Blue Top');
  await expect(items.locator('.cart_quantity')).toHaveText('1');
}
