/**
 * Simple Login Test
 * Basic test without custom fixtures to verify framework
 */

const { test, expect } = require('@playwright/test');
const LoginPage = require('../../pages/LoginPage');

test.describe('Simple Login Tests', () => {
  test('should navigate to login page', async ({ page }) => {
    // Navigate directly
    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
    
    // Verify page loaded
    const title = await page.title();
    expect(title).toContain('LoginPage');
  });

  test('should find username input', async ({ page }) => {
    // Navigate to login page
    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
    
    // Verify username input exists
    const usernameInput = page.locator('input[name="username"]');
    await expect(usernameInput).toBeVisible();
  });

  test('should fill and verify form fields', async ({ page }) => {
    // Navigate
    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
    
    // Fill username
    await page.fill('input[name="username"]', 'testuser');
    
    // Fill password
    await page.fill('input[type="password"]', 'testpass');
    
    // Verify filled values
    const username = await page.inputValue('input[name="username"]');
    const password = await page.inputValue('input[type="password"]');
    
    expect(username).toBe('testuser');
    expect(password).toBe('testpass');
  });
});
