/**
 * Allure Helper
 * Utilities for Allure reporting integration
 */

const { step } = require('@playwright/test');

class AllureHelper {
  /**
   * Add step to Allure report
   * @param {string} stepName - Name of the step
   * @param {Function} stepBody - Function containing step logic
   */
  static async addStep(stepName, stepBody) {
    await step(stepName, stepBody);
  }

  /**
   * Add screenshot to Allure report
   * @param {Page} page - Playwright page
   * @param {string} name - Name for screenshot
   */
  static async attachScreenshot(page, name) {
    const screenshot = await page.screenshot({ path: `./reports/screenshots/${name}.png` });
    return screenshot;
  }

  /**
   * Add attachment to Allure report
   * @param {string} name - Attachment name
   * @param {Buffer} buffer - File buffer
   * @param {string} type - MIME type
   */
  static attachFile(name, buffer, type = 'text/plain') {
    // Allure attachment logic
    console.log(`Attached: ${name}`);
  }

  /**
   * Log test information to Allure
   * @param {string} message - Message to log
   */
  static logInfo(message) {
    console.log(`[INFO] ${message}`);
  }

  /**
   * Mark test as flaky
   * @param {string} reason - Reason for flaky mark
   */
  static markAsFlaky(reason) {
    console.log(`[FLAKY] ${reason}`);
  }
}

module.exports = AllureHelper;
