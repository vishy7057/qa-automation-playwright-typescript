import { Page, Locator } from '@playwright/test';

export class InventoryPage {
  readonly page: Page;
  readonly pageTitle: Locator;
  readonly inventoryItems: Locator;
  readonly sortDropdown: Locator;
  readonly cartBadge: Locator;
  readonly cartLink: Locator;
  readonly burgerMenu: Locator;
  readonly logoutLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.pageTitle = page.locator('.title');
    this.inventoryItems = page.locator('.inventory_item');
    this.sortDropdown = page.locator('[data-test="product-sort-container"]');
    this.cartBadge = page.locator('.shopping_cart_badge');
    this.cartLink = page.locator('.shopping_cart_link');
    this.burgerMenu = page.locator('#react-burger-menu-btn');
    this.logoutLink = page.locator('#logout_sidebar_link');
  }

  async addItemToCartByIndex(index: number) {
    const buttons = this.page.locator('.inventory_item .btn_inventory');
    await buttons.nth(index).click();
  }

  async getItemNameByIndex(index: number): Promise<string> {
    const names = this.page.locator('.inventory_item_name');
    return await names.nth(index).innerText();
  }

  async getItemPriceByIndex(index: number): Promise<string> {
    const prices = this.page.locator('.inventory_item_price');
    return await prices.nth(index).innerText();
  }

  async sortBy(value: 'az' | 'za' | 'lohi' | 'hilo') {
    await this.sortDropdown.selectOption(value);
  }

  async logout() {
    await this.burgerMenu.click();
    await this.logoutLink.click();
  }

  async getItemNames(): Promise<string[]> {
    return await this.page.locator('.inventory_item_name').allInnerTexts();
  }

  async getItemPrices(): Promise<number[]> {
    const raw = await this.page.locator('.inventory_item_price').allInnerTexts();
    return raw.map(p => parseFloat(p.replace('$', '')));
  }
}
