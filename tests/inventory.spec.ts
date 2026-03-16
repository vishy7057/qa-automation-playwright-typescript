import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';

test.describe('Inventory / Product listing', () => {
  let inventoryPage: InventoryPage;

  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.loginAsStandardUser();
    inventoryPage = new InventoryPage(page);
  });

  test('TC-INV-01 — all 6 products are displayed', async () => {
    await expect(inventoryPage.inventoryItems).toHaveCount(6);
  });

  test('TC-INV-02 — each product shows name, description, price, and image', async ({ page }) => {
    const items = inventoryPage.inventoryItems;
    const count = await items.count();
    for (let i = 0; i < count; i++) {
      const item = items.nth(i);
      await expect(item.locator('.inventory_item_name')).not.toBeEmpty();
      await expect(item.locator('.inventory_item_desc')).not.toBeEmpty();
      await expect(item.locator('.inventory_item_price')).not.toBeEmpty();
      await expect(item.locator('img')).toBeVisible();
    }
  });

  test('TC-INV-03 — sort A→Z orders products alphabetically', async () => {
    await inventoryPage.sortBy('az');
    const names = await inventoryPage.getItemNames();
    const sorted = [...names].sort();
    expect(names).toEqual(sorted);
  });

  test('TC-INV-04 — sort Z→A orders products in reverse', async () => {
    await inventoryPage.sortBy('za');
    const names = await inventoryPage.getItemNames();
    const sorted = [...names].sort().reverse();
    expect(names).toEqual(sorted);
  });

  test('TC-INV-05 — sort low→high orders by ascending price', async () => {
    await inventoryPage.sortBy('lohi');
    const prices = await inventoryPage.getItemPrices();
    const sorted = [...prices].sort((a, b) => a - b);
    expect(prices).toEqual(sorted);
  });

  test('TC-INV-06 — sort high→low orders by descending price', async () => {
    await inventoryPage.sortBy('hilo');
    const prices = await inventoryPage.getItemPrices();
    const sorted = [...prices].sort((a, b) => b - a);
    expect(prices).toEqual(sorted);
  });

  test('TC-INV-07 — clicking product name navigates to detail page', async ({ page }) => {
    const firstName = await inventoryPage.getItemNameByIndex(0);
    await page.locator('.inventory_item_name').first().click();
    await expect(page).toHaveURL(/inventory-item/);
    await expect(page.locator('.inventory_details_name')).toHaveText(firstName);
  });

  test('TC-INV-08 — add to cart increments cart badge', async () => {
    await inventoryPage.addItemToCartByIndex(0);
    await expect(inventoryPage.cartBadge).toHaveText('1');
    await inventoryPage.addItemToCartByIndex(1);
    await expect(inventoryPage.cartBadge).toHaveText('2');
  });

  test('TC-INV-09 — remove item from inventory page decrements cart badge', async ({ page }) => {
    await inventoryPage.addItemToCartByIndex(0);
    await expect(inventoryPage.cartBadge).toHaveText('1');
    // Button toggles to "Remove" after adding
    await page.locator('.btn_secondary').first().click();
    await expect(inventoryPage.cartBadge).not.toBeVisible();
  });
});
