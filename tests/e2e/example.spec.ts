import { test, expect } from '@playwright/test';

test.describe('Example Tests', () => {
  test('should have title', async ({ page }) => {
    await page.goto('https://rahulshettyacademy.com/');
    // Expect a title "to contain" a substring.
    await expect(page).toHaveTitle(/Rahul/);
  });

  test('get started link', async ({ page }) => {
    await page.goto('https://rahulshettyacademy.com/');
    // just check that the main page has a "Login" link
    const login = page.getByRole('link', { name: /login/i });
    await expect(login).toBeVisible();
  });
});
