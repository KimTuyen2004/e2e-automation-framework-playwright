import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/login.page';
import userData from '../test-data/user.json';

test.describe('Login Feature', () => {

  test('Login success', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.login(
      userData.validUser.username,
      userData.validUser.password
    );

    await expect(page).toHaveURL(/inventory/);
  });

  test('Login fail', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.login(
      userData.invalidUser.username,
      userData.invalidUser.password
    );

    await expect(loginPage.errorMessage).toBeVisible();
  });

});