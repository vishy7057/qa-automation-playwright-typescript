import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';

test.describe('Shopping cart', () => {
  let inventoryPage: InventoryPage;
  let cartPage: CartPage;

  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.loginAsStandardUser();
    inventoryPage = new InventoryPage(page);
    cartPage = new CartPage(page);
  });

  test('TC-CART-01 — cart is empty on fresh login', async ({ page }) => {
    await cartPage.goto();
    await expect(cartPage.cartItems).toHaveCount(0);
    await expect(inventoryPage.cartBadge).not.toBeVisible();
  });

  test('TC-CART-02 — added item appears in cart with correct name', async () => {
    const itemName = await inventoryPage.getItemNameByIndex(0);
    await inventoryPage.addItemToCartByIndex(0);
    await inventoryPage.cartLink.click();
    const cartNames = await cartPage.getCartItemNames();
    expect(cartNames).toContain(itemName);
  });

  test('TC-CART-03 — multiple items are preserved in cart', async () => {
    await inventoryPage.addItemToCartByIndex(0);
    await inventoryPage.addItemToCartByIndex(1);
    await inventoryPage.addItemToCartByIndex(2);
    await inventoryPage.cartLink.click();
    await expect(cartPage.cartItems).toHaveCount(3);
  });

  test('TC-CART-04 — removing item from cart updates count', async () => {
    await inventoryPage.addItemToCartByIndex(0);
    await inventoryPage.addItemToCartByIndex(1);
    await inventoryPage.cartLink.click();
    await cartPage.removeItemByIndex(0);
    await expect(cartPage.cartItems).toHaveCount(1);
    await expect(inventoryPage.cartBadge).toHaveText('1');
  });

  test('TC-CART-05 — cart persists after navigating back to inventory', async ({ page }) => {
    await inventoryPage.addItemToCartByIndex(0);
    await inventoryPage.cartLink.click();
    await cartPage.continueShoppingButton.click();
    await expect(page).toHaveURL(/inventory/);
    await expect(inventoryPage.cartBadge).toHaveText('1');
  });

  test('TC-CART-06 — checkout button navigates to checkout step one', async ({ page }) => {
    await inventoryPage.addItemToCartByIndex(0);
    await inventoryPage.cartLink.click();
    await cartPage.proceedToCheckout();
    await expect(page).toHaveURL(/checkout-step-one/);
  });
});
