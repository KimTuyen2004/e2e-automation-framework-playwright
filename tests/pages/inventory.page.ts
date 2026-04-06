import { Page, Locator } from '@playwright/test';

export class InventoryPage {
  readonly page: Page;
  readonly addToCartButtons: Locator;
  readonly cartBadge: Locator;

  constructor(page: Page) {
    this.page = page;
    this.addToCartButtons = page.locator('button:has-text("Add to cart")');
    this.cartBadge = page.locator('.shopping_cart_badge');
  }

  async addFirstProductToCart() {
    await this.addToCartButtons.first().click();
  }

  async getCartCount() {
    return this.cartBadge.textContent();
  }
}