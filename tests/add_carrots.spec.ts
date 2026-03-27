import { test, expect } from '@playwright/test';

test('Add 3 kg banana to cart and go to checkout', async ({ page }) => {
  await page.goto('https://rahulshettyacademy.com/seleniumPractise/');

  const bananaProduct = page
    .locator('.product')
    .filter({ has: page.getByRole('heading', { name: 'Banana - 1 Kg' }) });

  await bananaProduct.locator('.increment').click();
  await bananaProduct.locator('.increment').click();
  await bananaProduct.getByRole('button', { name: 'ADD TO CART' }).click();

  await page.getByRole('link', { name: 'Cart' }).click();
  await expect(page.locator('.cart-preview.active')).toContainText('Banana - 1 Kg');
  await expect(page.locator('.cart-preview.active')).toContainText('3 Nos.');

  await page.getByRole('button', { name: 'PROCEED TO CHECKOUT' }).click();

  await expect(page).toHaveURL(/#\/cart$/);
  await expect(page.locator('tbody')).toContainText('Banana - 1 Kg');
  await expect(page.locator('tbody')).toContainText('3');
});
