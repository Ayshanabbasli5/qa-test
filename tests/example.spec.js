const { test, expect } = require('@playwright/test');

const BASE_URL = 'https://www.saucedemo.com';

const USERNAME = 'standard_user';
const PASSWORD = 'secret_sauce';

test.describe('Saucedemo — Login, Məhsul seçimi və Səbətə əlavə etmə', () => {

  test('İstifadəçi login olur, məhsul seçir, səbətə əlavə edir və yoxlayır', async ({ page }) => {
    await page.goto(BASE_URL);

    await page.locator('#user-name').fill(USERNAME);
    await page.locator('#password').fill(PASSWORD);
    await page.locator('#login-button').click();

    await expect(page).toHaveURL(/inventory\.html/);

    await expect(page.locator('.inventory_list')).toBeVisible();
    await expect(page.locator('.title')).toHaveText('Products');

    const inventoryItems = page.locator('.inventory_item');
    await expect(inventoryItems.first()).toBeVisible();

    const productName = 'Sauce Labs Backpack';
    const productCard = page.locator('.inventory_item', { hasText: productName });

    const expectedPrice = await productCard.locator('.inventory_item_price').innerText();

    await productCard.getByRole('button', { name: 'Add to cart' }).click();

    await expect(productCard.getByRole('button', { name: 'Remove' })).toBeVisible();

  
    const cartBadge = page.locator('.shopping_cart_badge');
    await expect(cartBadge).toBeVisible();
    await expect(cartBadge).toHaveText('1');

    await page.locator('.shopping_cart_link').click();
    await expect(page).toHaveURL(/cart\.html/);

    const cartItem = page.locator('.cart_item', { hasText: productName });
    await expect(cartItem).toBeVisible();

    await expect(cartItem.locator('.inventory_item_name')).toHaveText(productName);

    await expect(cartItem.locator('.inventory_item_price')).toHaveText(expectedPrice);

    await expect(cartItem.locator('.cart_quantity')).toHaveText('1');
  });

});