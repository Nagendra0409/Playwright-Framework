/**
 * Custom Fixtures
 * Provides Page Object injection and test utilities
 */

const { test: base, expect } = require('@playwright/test');
const LoginPage = require('../pages/LoginPage');
const AllureHelper = require('../utils/allure');

/**
 * Define custom fixtures
 */
const test = base.extend({
  /**
   * LoginPage fixture
   */
  loginPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await use(loginPage);
  },

  /**
   * Authenticated session fixture
   */
  authenticatedPage: async ({ page, loginPage }, use) => {
    // Navigate and login
    await loginPage.navigateToLoginPage();
    await loginPage.login(
      process.env.TEST_USERNAME || 'rahulshettyacademy',
      process.env.TEST_PASSWORD || 'Learning@830$3mK2'
    );

    // Wait for navigation to complete
    await page.waitForLoadState('networkidle');

    await use(page);
  },

  /**
   * Allure reporter fixture
   */
  allureReporter: async ({ page }, use) => {
    await use(AllureHelper);
  },
});

module.exports = { test, expect };
