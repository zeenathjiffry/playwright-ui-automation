const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { InventoryPage } = require('../pages/InventoryPage');
const { CartPage } = require('../pages/CartPage');
const { CheckoutPage } = require('../pages/CheckoutPage');
const users = require('../test-data/users.json');

const PRODUCT = 'sauce-labs-backpack';

test.describe('SauceDemo Shopping', () => {
  let inventoryPage, cartPage, checkoutPage;

  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    inventoryPage = new InventoryPage(page);
    cartPage = new CartPage(page);
    checkoutPage = new CheckoutPage(page);

    await loginPage.goto();
    await loginPage.login(users.validUser.username, users.validUser.password);
  });

  test('add a product to the cart', async () => {
    await inventoryPage.addToCart(PRODUCT);

    await expect(inventoryPage.cartBadge).toHaveText('1');
  });

  test('remove a product from the cart', async () => {
    await inventoryPage.addToCart(PRODUCT);
    await inventoryPage.removeFromCart(PRODUCT);

    await expect(inventoryPage.cartBadge).toHaveCount(0);
  });

  test('sort products by price low to high', async () => {
    await inventoryPage.sortBy('lohi');

    await expect(inventoryPage.prices.first()).toHaveText('$7.99');
  });

  test('complete checkout successfully', async () => {
    const c = users.customer;
    await inventoryPage.addToCart(PRODUCT);
    await inventoryPage.openCart();
    await cartPage.checkout();
    await checkoutPage.fillDetails(c.firstName, c.lastName, c.postalCode);
    await checkoutPage.continue();
    await checkoutPage.finish();

    await expect(checkoutPage.completeHeader).toHaveText('Thank you for your order!');
  });

  test('checkout with empty fields shows an error', async () => {
    await inventoryPage.addToCart(PRODUCT);
    await inventoryPage.openCart();
    await cartPage.checkout();
    await checkoutPage.continue();

    await expect(checkoutPage.errorMessage).toContainText('First Name is required');
  });
});