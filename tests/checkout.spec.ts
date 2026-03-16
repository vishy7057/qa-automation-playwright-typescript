import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';

test.describe('Checkout flow', () => {
  let inventoryPage: InventoryPage;
  let cartPage: CartPage;
  let checkoutPage: CheckoutPage;

  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.loginAsStandardUser();
    inventoryPage = new InventoryPage(page);
    cartPage = new CartPage(page);
    checkoutPage = new CheckoutPage(page);

    // Add one item and proceed to checkout step 1
    await inventoryPage.addItemToCartByIndex(0);
    await inventoryPage.cartLink.click();
    await cartPage.proceedToCheckout();
  });

  test('TC-CHK-01 — valid shipping info proceeds to order summary', async ({ page }) => {
    await checkoutPage.fillShippingInfo('Jane', 'Doe', '90210');
    await expect(page).toHaveURL(/checkout-step-two/);
  });

  test('TC-CHK-02 — missing first name shows validation error', async () => {
    await checkoutPage.fillShippingInfo('', 'Doe', '90210');
    await expect(checkoutPage.errorMessage).toContainText('First Name is required');
  });

  test('TC-CHK-03 — missing last name shows validation error', async () => {
    await checkoutPage.fillShippingInfo('Jane', '', '90210');
    await expect(checkoutPage.errorMessage).toContainText('Last Name is required');
  });

  test('TC-CHK-04 — missing postal code shows validation error', async () => {
    await checkoutPage.fillShippingInfo('Jane', 'Doe', '');
    await expect(checkoutPage.errorMessage).toContainText('Postal Code is required');
  });

  test('TC-CHK-05 — order summary shows correct item', async ({ page }) => {
    await checkoutPage.fillShippingInfo('Jane', 'Doe', '90210');
    await expect(page.locator('.inventory_item_name').first()).toBeVisible();
    const summaryItemName = await page.locator('.inventory_item_name').first().innerText();
    expect(summaryItemName.length).toBeGreaterThan(0);
  });

  test('TC-CHK-06 — order summary shows item total, tax, and grand total', async ({ page }) => {
    await checkoutPage.fillShippingInfo('Jane', 'Doe', '90210');
    await expect(page.locator('.summary_subtotal_label')).toBeVisible();
    await expect(page.locator('.summary_tax_label')).toBeVisible();
    await expect(page.locator('.summary_total_label')).toBeVisible();
  });

  test('TC-CHK-07 — completing order shows confirmation screen', async ({ page }) => {
    await checkoutPage.fillShippingInfo('Jane', 'Doe', '90210');
    await checkoutPage.finish();
    await expect(page).toHaveURL(/checkout-complete/);
    await expect(checkoutPage.confirmationHeader).toHaveText('Thank you for your order!');
  });

  test('TC-CHK-08 — back home after order completion clears cart', async ({ page }) => {
    await checkoutPage.fillShippingInfo('Jane', 'Doe', '90210');
    await checkoutPage.finish();
    await page.locator('[data-test="back-to-products"]').click();
    await expect(page).toHaveURL(/inventory/);
    await expect(inventoryPage.cartBadge).not.toBeVisible();
  });
});
