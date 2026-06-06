/**
 * Playwright Configuration
 * Enterprise-level configuration with Allure reporting, parallel execution, retries, and environment support
 */

const { defineConfig, devices } = require('@playwright/test');
const path = require('path');
require('dotenv').config();

const baseURL = process.env.BASE_URL || 'https://rahulshettyacademy.com';
const environment = process.env.ENVIRONMENT || 'dev';

module.exports = defineConfig({
  /**
   * Test Directory
   */
  testDir: path.join(__dirname, 'tests'),
  testMatch: '**/*.spec.js',

  /**
   * Test Timeout and Retries
   */
  timeout: 30 * 1000,
  expect: {
    timeout: 5 * 1000,
  },
  retries: process.env.CI ? 2 : 0,

  /**
   * Parallel Execution
   */
  fullyParallel: true,
  workers: process.env.CI ? 1 : 4,
  forbidOnly: !!process.env.CI,

  /**
   * Reporter Configuration
   * Includes: Allure, HTML, and JSON reporters
   */
  reporter: [
    ['html', { outputFolder: 'playwright-report' }],
    ['json', { outputFile: 'test-results/results.json' }],
    ['junit', { outputFile: 'test-results/junit.xml' }],
    ['list'],
    ['allure-playwright', { outputFolder: 'reports/allure-results' }],
  ],

  /**
   * Use Configuration
   * Default settings for all tests
   */
  use: {
    baseURL: baseURL,
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    actionTimeout: 5 * 1000,
    navigationTimeout: 30 * 1000,
  },

  /**
   * Projects for Different Browsers
   */
  projects: [
    // {
    //   name: 'chromium',
    //   use: { ...devices['Desktop Chrome'] },
    // },

    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },

    // {
    //   name: 'webkit',
    //   use: { ...devices['Desktop Safari'] },
    // },

    // /* Test against mobile viewports. */
    // {
    //   name: 'Mobile Chrome',
    //   use: { ...devices['Pixel 5'] },
    // },
    // {
    //   name: 'Mobile Safari',
    //   use: { ...devices['iPhone 12'] },
    // },

    /* Test against branded browsers. */
    // {
    //   name: 'Microsoft Edge',
    //   use: { ...devices['Desktop Edge'], channel: 'msedge' },
    // },
  ],

  /**
   * Output Folder
   */
  outputDir: 'test-results',
});

