import { test, expect } from '@playwright/test';

// Credentials used by the sample application
const USERNAME = 'rahulshettyacademy';
const PASSWORD = 'Learning@830$3mK2';

// Page under test
const LOGIN_URL = 'https://rahulshettyacademy.com/loginpagePractise/';
const SHOP_URL = 'https://rahulshettyacademy.com/angularpractice/shop';

// Product we want to add
const PRODUCT_NAME = 'iphone X';

test('login and add iPhone X to cart', async ({ page }) => {
  // --- login ---
  await page.goto(LOGIN_URL);
  await page.fill('#username', USERNAME);
  await page.fill('#password', PASSWORD);
  // do not agree to terms, just submit
  await page.click('#signInBtn');

  // after clicking the button a confirmation dialog appears for user login
  // Wait for either the okay button or the shop page to appear
  try {
    const okay = page.locator('#okayBtn');
    await expect(okay).toBeVisible({ timeout: 3000 });
    await okay.click();
  } catch (error) {
    // If okay button doesn't appear, continue - might go directly to shop
    console.log('Okay button not found, proceeding...');
  }

  // wait for the shop page to load
  await page.waitForURL('**/shop', { timeout: 10000 });
  await expect(page).toHaveURL(SHOP_URL);

  // scroll a little to make sure the product is in view then add it to cart
  const productCard = page.locator(`.card:has-text("${PRODUCT_NAME}")`);
  await productCard.scrollIntoViewIfNeeded();
  await productCard.locator('button').click();

  // verify the cart count updated
  const checkoutLink = page.locator('a.nav-link', { hasText: 'Checkout' });
  await expect(checkoutLink).toContainText('( 1 )');
});