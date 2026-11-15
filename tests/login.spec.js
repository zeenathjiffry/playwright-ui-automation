const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { InventoryPage } = require('../pages/InventoryPage');
const users = require('../test-data/users.json');

test.describe('SauceDemo Login', () => {
  let loginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.goto();
  });

  test('valid user can log in', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);
    await loginPage.login(users.validUser.username, users.validUser.password);

    await expect(page).toHaveURL(/inventory/);
    await expect(inventoryPage.title).toHaveText('Products');
  });

  test('wrong password shows an error', async () => {
    await loginPage.login(users.wrongPassword.username, users.wrongPassword.password);

    await expect(loginPage.errorMessage).toContainText('do not match');
  });

  test('locked out user cannot log in', async () => {
    await loginPage.login(users.lockedUser.username, users.lockedUser.password);

    await expect(loginPage.errorMessage).toContainText('locked out');
  });

  test('empty username shows an error', async () => {
    await loginPage.login('', '');

    await expect(loginPage.errorMessage).toContainText('Username is required');
  });
});