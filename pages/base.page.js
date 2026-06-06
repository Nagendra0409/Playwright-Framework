/**
 * Base Page Object Model
 * Foundation class for all page objects
 * Provides common methods and utilities
 */

const { expect } = require('@playwright/test');
const { TIMEOUT } = require('../config/constants');

class BasePage {
  /**
   * Constructor
   * @param {Page} page - Playwright page object
   */
  constructor(page) {
    this.page = page;
    this.timeout = TIMEOUT.MEDIUM;
  }

  /**
   * Navigate to a specific URL
   * @param {string} path - URL path
   */
  async goto(path) {
    await this.page.goto(path, { waitUntil: 'networkidle' });
  }

  /**
   * Click on element
   * @param {string} selector - CSS selector
   */
  async click(selector) {
    await this.page.click(selector, { timeout: this.timeout });
  }

  /**
   * Fill input field
   * @param {string} selector - CSS selector
   * @param {string} value - Value to fill
   */
  async fill(selector, value) {
    await this.page.fill(selector, value, { timeout: this.timeout });
  }

  /**
   * Get text content
   * @param {string} selector - CSS selector
   */
  async getText(selector) {
    return await this.page.textContent(selector);
  }

  /**
   * Check if element is visible
   * @param {string} selector - CSS selector
   */
  async isVisible(selector) {
    try {
      return await this.page.isVisible(selector, { timeout: 5000 });
    } catch {
      return false;
    }
  }

  /**
   * Check if element is enabled
   * @param {string} selector - CSS selector
   */
  async isEnabled(selector) {
    try {
      return await this.page.isEnabled(selector, { timeout: 5000 });
    } catch {
      return false;
    }
  }

  /**
   * Wait for element
   * @param {string} selector - CSS selector
   * @param {string} state - 'visible' or 'hidden'
   */
  async waitForElement(selector, state = 'visible') {
    await this.page.waitForSelector(selector, { state, timeout: this.timeout });
  }

  /**
   * Select option from dropdown
   * @param {string} selector - CSS selector
   * @param {string} value - Value to select
   */
  async selectOption(selector, value) {
    await this.page.selectOption(selector, value);
  }

  /**
   * Get element count
   * @param {string} selector - CSS selector
   */
  async getElementCount(selector) {
    return await this.page.locator(selector).count();
  }

  /**
   * Check checkbox
   * @param {string} selector - CSS selector
   */
  async checkCheckbox(selector) {
    await this.page.check(selector);
  }

  /**
   * Uncheck checkbox
   * @param {string} selector - CSS selector
   */
  async uncheckCheckbox(selector) {
    await this.page.uncheck(selector);
  }

  /**
   * Get input value
   * @param {string} selector - CSS selector
   */
  async getInputValue(selector) {
    return await this.page.inputValue(selector);
  }

  /**
   * Take screenshot
   * @param {string} name - Screenshot name
   */
  async takeScreenshot(name) {
    await this.page.screenshot({ path: `./reports/screenshots/${name}.png` });
  }

  /**
   * Wait for navigation
   * @param {Function} action - Action that triggers navigation
   */
  async waitForNavigation(action) {
    await Promise.all([this.page.waitForNavigation(), action()]);
  }

  /**
   * Handle alert dialog
   * @param {string} action - 'accept' or 'dismiss'
   */
  async handleAlert(action = 'accept') {
    this.page.on('dialog', async dialog => {
      if (action === 'accept') {
        await dialog.accept();
      } else {
        await dialog.dismiss();
      }
    });
  }

  /**
   * Get page title
   */
  async getPageTitle() {
    return await this.page.title();
  }

  /**
   * Get current URL
   */
  async getCurrentURL() {
    return this.page.url();
  }

  /**
   * Reload page
   */
  async reloadPage() {
    await this.page.reload();
  }

  /**
   * Close page
   */
  async closePage() {
    await this.page.close();
  }

  /**
   * Wait for timeout
   * @param {number} ms - Milliseconds to wait
   */
  async waitForTimeout(ms) {
    await this.page.waitForTimeout(ms);
  }

  /**
   * Execute JavaScript
   * @param {string} script - JavaScript code
   * @param {any} args - Arguments to pass
   */
  async executeScript(script, args = null) {
    return await this.page.evaluate(script, args);
  }

  /**
   * Scroll to element
   * @param {string} selector - CSS selector
   */
  async scrollToElement(selector) {
    await this.page.locator(selector).scrollIntoViewIfNeeded();
  }

  /**
   * Get all text content from elements
   * @param {string} selector - CSS selector
   */
  async getAllTextContent(selector) {
    return await this.page.locator(selector).allTextContents();
  }
}

module.exports = BasePage;
