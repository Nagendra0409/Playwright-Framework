/**
 * Login Page Object Model
 * Handles all login page interactions for:
 * https://rahulshettyacademy.com/loginpagePractise/
 */

const BasePage = require('./base.page');
const { SELECTORS, STUDENT_OPTIONS } = require('../config/constants');
const { getEnvironment } = require('../config/environments');

class LoginPage extends BasePage {
  /**
   * Constructor
   * @param {Page} page - Playwright page object
   */
  constructor(page) {
    super(page);
    this.pageUrl = `${getEnvironment().baseURL}/loginpagePractise/`;

    // Locators
    this.usernameInput = page.locator('input[name="username"]');
    this.passwordInput = page.locator('input[type="password"]');
    this.signInButton = page.locator('#signInBtn');
    this.adminRadio = page.locator('#adminUser');
    this.userRadio = page.locator('#userOption');
    this.studentDropdown = page.locator('select.form-control');
    this.termsCheckbox = page.locator('#terms');
    this.errorMessage = page.locator('.alert-danger');
    this.successMessage = page.locator('.alert-success');
  }

  /**
   * Navigate to login page
   */
  async navigateToLoginPage() {
    await this.goto(this.pageUrl);
    await this.waitForElement(SELECTORS.LOGIN.USERNAME_INPUT, 'visible');
  }

  /**
   * Fill username
   * @param {string} username - Username to enter
   */
  async fillUsername(username) {
    await this.usernameInput.fill(username);
  }

  /**
   * Fill password
   * @param {string} password - Password to enter
   */
  async fillPassword(password) {
    await this.passwordInput.fill(password);
  }

  /**
   * Select user role
   * @param {string} role - 'Admin' or 'User'
   */
  async selectUserRole(role) {
    if (role === 'Admin') {
      await this.adminRadio.check();
    } else if (role === 'User') {
      await this.userRadio.check();
    }
  }

  /**
   * Select student option from dropdown
   * @param {string} option - Student option to select
   */
  async selectStudentOption(option) {
    await this.studentDropdown.selectOption(option);
  }

  /**
   * Accept terms and conditions
   */
  async acceptTermsAndConditions() {
    await this.termsCheckbox.check();
  }

  /**
   * Click Sign In button
   */
  async clickSignIn() {
    await this.signInButton.click();
  }

  /**
   * Perform complete login flow
   * @param {string} username - Username
   * @param {string} password - Password
   * @param {string} role - User role (Admin/User)
   * @param {string} studentOption - Student option
   */
  async login(username, password, role = 'Admin', studentOption = STUDENT_OPTIONS.STUDENT) {
    await this.fillUsername(username);
    await this.fillPassword(password);
    await this.selectUserRole(role);
    await this.selectStudentOption(studentOption);
    await this.acceptTermsAndConditions();
    await this.clickSignIn();
  }

  /**
   * Get error message text
   * @returns {Promise<string>}
   */
  async getErrorMessage() {
    await this.errorMessage.waitFor({ state: 'visible', timeout: 10000 });
    return await this.errorMessage.textContent();
  }

  /**
   * Check if error message is visible
   * @returns {Promise<boolean>}
   */
  async isErrorMessageVisible() {
    return await this.errorMessage.isVisible();
  }

  /**
   * Get success message text
   * @returns {Promise<string>}
   */
  async getSuccessMessage() {
    await this.successMessage.waitFor({ state: 'visible', timeout: 10000 });
    return await this.successMessage.textContent();
  }

  /**
   * Check if sign in button is enabled
   * @returns {Promise<boolean>}
   */
  async isSignInButtonEnabled() {
    return await this.signInButton.isEnabled();
  }

  /**
   * Check if username field is visible
   * @returns {Promise<boolean>}
   */
  async isLoginFormVisible() {
    return await this.usernameInput.isVisible();
  }

  /**
   * Clear all form fields
   */
  async clearForm() {
    await this.usernameInput.clear();
    await this.passwordInput.clear();
  }

  /**
   * Get username value
   * @returns {Promise<string>}
   */
  async getUsernameValue() {
    return await this.usernameInput.inputValue();
  }

  /**
   * Get password value
   * @returns {Promise<string>}
   */
  async getPasswordValue() {
    return await this.passwordInput.inputValue();
  }

  /**
   * Check if admin radio is selected
   * @returns {Promise<boolean>}
   */
  async isAdminSelected() {
    return await this.adminRadio.isChecked();
  }

  /**
   * Check if user radio is selected
   * @returns {Promise<boolean>}
   */
  async isUserSelected() {
    return await this.userRadio.isChecked();
  }

  /**
   * Check if terms checkbox is checked
   * @returns {Promise<boolean>}
   */
  async areTermsAccepted() {
    return await this.termsCheckbox.isChecked();
  }

  /**
   * Uncheck terms
   */
  async unacceptTerms() {
    await this.termsCheckbox.uncheck();
  }

  /**
   * Get selected student option
   * @returns {Promise<string>}
   */
  async getSelectedStudentOption() {
    return await this.studentDropdown.inputValue();
  }

  /**
   * Wait for error message
   * @param {number} timeout - Timeout in ms
   */
  async waitForErrorMessage(timeout = 10000) {
    await this.errorMessage.waitFor({ state: 'visible', timeout });
  }

  /**
   * Wait for success message
   * @param {number} timeout - Timeout in ms
   */
  async waitForSuccessMessage(timeout = 10000) {
    await this.successMessage.waitFor({ state: 'visible', timeout });
  }

  /**
   * Verify page loaded
   */
  async verifyPageLoaded() {
    await this.waitForElement(SELECTORS.LOGIN.USERNAME_INPUT, 'visible');
    return true;
  }
}

module.exports = LoginPage;
