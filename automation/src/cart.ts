import { expect, type Page } from '@playwright/test';

export async function expectSingleBlueTop(page: Page): Promise<void> {
  const items = page.locator('tbody tr:has(.cart_description)');
  await expect(items).toHaveCount(1);
  await expect(items.locator('.cart_description a')).toHaveText('Blue Top');
  await expect(items.locator('.cart_quantity')).toHaveText('1');
}

// Requires a signed-in session. Leaves the cart page open with one Blue Top.
// An unexpected cart fails the test without modifying its contents.
export async function prepareCart(page: Page): Promise<void> {
  await page.goto('/view_cart', { waitUntil: 'domcontentloaded' });
  const empty = page.locator('#empty_cart');
  const firstItem = page.locator('#cart_info_table tr[id^="product-"]').first();
  await expect(empty.or(firstItem).filter({ visible: true }).first()).toBeVisible();

  // Reuse the correct cart. Never remove another tester's items.
  if (await empty.isVisible()) {
    await page.goto('/product_details/1', { waitUntil: 'domcontentloaded' });
    const product = page.locator('.product-information');
    await expect(product.locator('h2')).toHaveText('Blue Top');
    await product.getByRole('button', { name: /add to cart/i }).click();
    await page.locator('#cartModal a[href="/view_cart"]').click();
  }
  await expectSingleBlueTop(page);
}
