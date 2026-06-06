/**
 * Login Tests
 * Tests for login functionality using Page Object Model
 */

const { test, expect } = require('../../fixtures/index');
const TEST_DATA = require('../helpers/testData');

test.describe('Authentication Tests', () => {
  test.beforeEach(async ({ loginPage }) => {
    /**
     * Navigate to login page before each test
     */
    await loginPage.navigateToLoginPage();
  });

  test('TC001: Should display login form on page load', async ({ loginPage }) => {
    /**
     * Verify that login form is visible
     */
    const isFormVisible = await loginPage.isLoginFormVisible();
    expect(isFormVisible).toBe(true);

    // Verify all input fields are visible
    expect(await loginPage.usernameInput.isVisible()).toBe(true);
    expect(await loginPage.passwordInput.isVisible()).toBe(true);
    expect(await loginPage.signInButton.isVisible()).toBe(true);
  });

  test('TC002: Should successfully login with valid credentials', async ({
    loginPage,
    page,
  }) => {
    /**
     * Login with valid credentials
     * Username: rahulshettyacademy
     * Password: Learning@830$3mK2
     */
    await loginPage.login(
      TEST_DATA.validCredentials.username,
      TEST_DATA.validCredentials.password,
      TEST_DATA.validCredentials.role,
      TEST_DATA.validCredentials.studentOption
    );

    // Wait for navigation
    await page.waitForLoadState('networkidle');

    // Verify successful login by checking URL change or success element
    const currentURL = page.url();
    expect(currentURL).not.toContain('loginpagePractise');

    // Take screenshot for report
    await loginPage.takeScreenshot('successful-login');
  });

  test('TC003: Should show error message for invalid credentials', async ({ loginPage }) => {
    /**
     * Attempt login with invalid credentials
     */
    const invalidCred = TEST_DATA.invalidCredentials[0];

    await loginPage.fillUsername(invalidCred.username);
    await loginPage.fillPassword(invalidCred.password);
    await loginPage.selectUserRole('Admin');
    await loginPage.selectStudentOption('Student');
    await loginPage.acceptTermsAndConditions();
    await loginPage.clickSignIn();

    // Verify error message is displayed
    await loginPage.waitForErrorMessage();
    const isErrorVisible = await loginPage.isErrorMessageVisible();
    expect(isErrorVisible).toBe(true);

    const errorMessage = await loginPage.getErrorMessage();
    expect(errorMessage).toContain('Invalid login');

    // Take screenshot for report
    await loginPage.takeScreenshot('login-error');
  });

  test('TC004: Should accept terms and conditions checkbox', async ({ loginPage }) => {
    /**
     * Verify ability to accept terms checkbox
     */
    const isCheckedBefore = await loginPage.areTermsAccepted();
    expect(isCheckedBefore).toBe(false);

    await loginPage.acceptTermsAndConditions();

    const isCheckedAfter = await loginPage.areTermsAccepted();
    expect(isCheckedAfter).toBe(true);
  });

  test('TC005: Should select Admin role', async ({ loginPage }) => {
    /**
     * Verify admin role selection
     */
    const isAdminSelected = await loginPage.isAdminSelected();
    expect(isAdminSelected).toBe(true);
  });

  test('TC006: Should select User role', async ({ loginPage }) => {
    /**
     * Verify user role selection
     */
    await loginPage.selectUserRole('User');

    const isUserSelected = await loginPage.isUserSelected();
    expect(isUserSelected).toBe(true);
  });

  test('TC007: Should select different student options', async ({ loginPage }) => {
    /**
     * Verify dropdown selection for different student options
     */
    for (const option of TEST_DATA.studentOptions) {
      await loginPage.selectStudentOption(option);

      const selectedOption = await loginPage.getSelectedStudentOption();
      expect(selectedOption).toBe(option);
    }
  });

  test('TC008: Should clear form fields', async ({ loginPage }) => {
    /**
     * Verify form clearing functionality
     */
    await loginPage.fillUsername('testuser');
    await loginPage.fillPassword('testpass');

    let username = await loginPage.getUsernameValue();
    let password = await loginPage.getPasswordValue();

    expect(username).toBe('testuser');
    expect(password).toBe('testpass');

    // Clear form
    await loginPage.clearForm();

    username = await loginPage.getUsernameValue();
    password = await loginPage.getPasswordValue();

    expect(username).toBe('');
    expect(password).toBe('');
  });

  test('TC009: Should verify Sign In button is enabled', async ({ loginPage }) => {
    /**
     * Verify that Sign In button is enabled for interaction
     */
    const isEnabled = await loginPage.isSignInButtonEnabled();
    expect(isEnabled).toBe(true);
  });

  test('TC010: Should handle login with user role and teacher option', async ({
    loginPage,
    page,
  }) => {
    /**
     * Login with different role and student option
     */
    await loginPage.fillUsername(TEST_DATA.validCredentials.username);
    await loginPage.fillPassword(TEST_DATA.validCredentials.password);
    await loginPage.selectUserRole('User');
    await loginPage.selectStudentOption('Teacher');
    await loginPage.acceptTermsAndConditions();
    await loginPage.clickSignIn();

    // Wait for response
    await page.waitForLoadState('networkidle');

    // Verify form is either cleared or page navigated
    const urlChanged = !page.url().includes('loginpagePractise');
    const formCleared = (await loginPage.getUsernameValue()) === '';

    expect(urlChanged || formCleared).toBe(true);
  });
});
