import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/login.page';
import { InventoryPage } from '../pages/inventory.page';
import { CartPage } from '../pages/cart.page';
import userData from '../test-data/user.json';

test.describe('Cart Feature', () => {

  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.login(
      userData.validUser.username,
      userData.validUser.password
    );
  });

  test('Add product to cart', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);

    await inventoryPage.addFirstProductToCart();

    await expect(inventoryPage.cartBadge).toHaveText('1');
  });

  test('Verify cart item count', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);

    await inventoryPage.addFirstProductToCart();
    await cartPage.goto();

    await expect(await cartPage.getItemCount()).toBe(1);
  });

});