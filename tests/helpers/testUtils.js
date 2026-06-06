/**
 * Test Helpers
 * Common test utilities and helper functions
 */

const { expect } = require('@playwright/test');

/**
 * Wait for element and perform action
 */
async function waitAndClick(page, selector, timeout = 5000) {
  await page.waitForSelector(selector, { timeout });
  await page.click(selector);
}

/**
 * Wait for element and fill value
 */
async function waitAndFill(page, selector, value, timeout = 5000) {
  await page.waitForSelector(selector, { timeout });
  await page.fill(selector, value);
}

/**
 * Get all text from elements
 */
async function getAllElementTexts(page, selector) {
  return await page.locator(selector).allTextContents();
}

/**
 * Check if element exists
 */
async function elementExists(page, selector) {
  try {
    await page.waitForSelector(selector, { timeout: 2000 });
    return true;
  } catch {
    return false;
  }
}

/**
 * Retry a function with exponential backoff
 */
async function retryWithBackoff(fn, maxRetries = 3, delay = 1000) {
  let lastError;

  for (let i = 0; i < maxRetries; i++) {
    try {
      return await fn();
    } catch (error) {
      lastError = error;
      if (i < maxRetries - 1) {
        await new Promise(resolve => setTimeout(resolve, delay * Math.pow(2, i)));
      }
    }
  }

  throw lastError;
}

/**
 * Compare arrays ignoring order
 */
function compareArrays(arr1, arr2) {
  return (
    arr1.length === arr2.length &&
    arr1.sort().every((val, idx) => val === arr2.sort()[idx])
  );
}

/**
 * Format test name to human readable
 */
function formatTestName(name) {
  return name
    .replace(/([A-Z])/g, ' $1')
    .replace(/^./, str => str.toUpperCase())
    .trim();
}

module.exports = {
  waitAndClick,
  waitAndFill,
  getAllElementTexts,
  elementExists,
  retryWithBackoff,
  compareArrays,
  formatTestName,
};
