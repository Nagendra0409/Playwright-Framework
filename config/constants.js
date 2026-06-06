/**
 * Constants
 * Global constants used across the framework
 */

const TIMEOUT = {
  SHORT: 5000,
  MEDIUM: 15000,
  LONG: 30000,
};

const SELECTORS = {
  LOGIN: {
    USERNAME_INPUT: 'input[name="username"]',
    PASSWORD_INPUT: 'input[name="password"]',
    SIGN_IN_BTN: 'input#signInBtn',
    ADMIN_RADIO: '#adminUser',
    USER_RADIO: '#userOption',
    DROPDOWN: 'select.form-control',
    TERMS_CHECKBOX: '#terms',
    ERROR_MESSAGE: '.ng-binding.ng-scope',
  },
};

const TEST_DATA = {
  VALID_USERNAME: 'rahulshettyacademy',
  VALID_PASSWORD: 'Learning@830$3mK2',
  INVALID_USERNAME: 'invaliduser',
  INVALID_PASSWORD: 'invalidpass',
};

const USER_ROLES = {
  ADMIN: 'Admin',
  USER: 'User',
};

const STUDENT_OPTIONS = {
  STUDENT: 'Student',
  TEACHER: 'Teacher',
  CONSULTANT: 'Consultant',
};

module.exports = {
  TIMEOUT,
  SELECTORS,
  TEST_DATA,
  USER_ROLES,
  STUDENT_OPTIONS,
};
