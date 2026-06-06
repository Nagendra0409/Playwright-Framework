# 🎭 Enterprise Playwright Test Automation Framework

A professional, production-grade Playwright automation framework using JavaScript, following the Page Object Model (POM) design pattern, with Allure reporting, email integration, and multi-environment support.

## 📋 Features

✅ **Page Object Model (POM)** - Clean, maintainable code structure  
✅ **Allure Reporting** - Beautiful, interactive test reports with screenshots and videos  
✅ **Custom Fixtures** - Dependency injection for page objects  
✅ **Multi-Environment Support** - Dev, Staging, Production configurations  
✅ **Email Notifications** - Automatic report delivery after test runs  
✅ **Parallel Execution** - Run tests concurrently across browsers  
✅ **Retry Mechanism** - Automatic retry for flaky tests  
✅ **Screenshots & Videos** - Automatic capture on failures  
✅ **Multiple Reporters** - HTML, JSON, JUnit, Allure  
✅ **Docker Ready** - CI/CD integration support  

## 📁 Project Structure

```
mcp-playwright-project/
├── config/
│   ├── environments.js          # Environment configuration
│   └── constants.js              # Test constants and selectors
├── fixtures/
│   └── index.js                 # Custom fixtures with POM injection
├── pages/
│   ├── base.page.js             # Base page object with common methods
│   └── LoginPage.js             # Login page object
├── tests/
│   ├── auth/
│   │   └── login.spec.js        # Login test cases
│   ├── helpers/
│   │   └── testData.js          # Test data
│   ├── global-setup.js          # Global setup hook
│   └── global-teardown.js       # Global teardown hook
├── utils/
│   ├── allure.js                # Allure reporting utilities
│   └── emailHelper.js           # Email notification service
├── reports/
│   ├── allure-results/          # Allure test results
│   └── screenshots/             # Failure screenshots
├── playwright.config.js         # Playwright configuration
├── package.json                 # Project dependencies
├── .env                         # Environment variables
└── README.md                    # This file
```

## 🚀 Getting Started

### Prerequisites
- Node.js v18+ 
- npm or yarn
- Git

### Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment variables:**
   ```bash
   cp .env.example .env
   # Edit .env with your credentials
   ```

3. **Install Playwright browsers:**
   ```bash
   npx playwright install
   ```

## 🧪 Running Tests

### Run All Tests
```bash
npm test
```

### Run Tests by Browser
```bash
npm run test:chromium
npm run test:firefox
npm run test:webkit
```

### Run Mobile Tests
```bash
npm run test:mobile
```

### Run Specific Test File
```bash
npm run test:auth
```

### Run Tests in Debug Mode
```bash
npm run test:debug
```

### Run Tests with UI Mode
```bash
npm run test:ui
```

### Run Tests Headed (visible browser)
```bash
npm run test:headed
```

## 📊 Allure Reporting

### Generate Allure Report
```bash
npm run report
```

### View Allure Report
```bash
npm run report:open
```

### Serve Allure Report
```bash
npm run report:serve
```

## 🛠️ Configuration

### playwright.config.js

Key configurations:
- **Test Timeout:** 30 seconds
- **Expect Timeout:** 5 seconds
- **Retries:** 2 (on CI), 0 (local)
- **Workers:** 4 (local), 1 (CI)
- **Reporters:** HTML, JSON, JUnit, Allure

### Environment Variables

Create a `.env` file with:

```env
BASE_URL=https://rahulshettyacademy.com
ENVIRONMENT=dev
TEST_USERNAME=rahulshettyacademy
TEST_PASSWORD=Learning@830$3mK2
EMAIL_SERVICE=gmail
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=your-app-password
EMAIL_RECIPIENTS=team@example.com
```

## 📝 Test Credentials

| Field | Value |
|-------|-------|
| Username | rahulshettyacademy |
| Password | Learning@830$3mK2 |

## 🎯 Page Object Model Usage

### Example - LoginPage

```javascript
const { test } = require('../../fixtures/index');

test('should login successfully', async ({ loginPage }) => {
  // Navigate to login page
  await loginPage.navigateToLoginPage();
  
  // Perform login
  await loginPage.login(
    'rahulshettyacademy',
    'Learning@830$3mK2',
    'Admin',
    'Student'
  );
  
  // Verify success
  await loginPage.waitForSuccessMessage();
});
```

### Available LoginPage Methods

- `navigateToLoginPage()` - Navigate to login URL
- `fillUsername(username)` - Fill username field
- `fillPassword(password)` - Fill password field
- `selectUserRole(role)` - Select Admin or User role
- `selectStudentOption(option)` - Select Student/Teacher/Consultant
- `acceptTermsAndConditions()` - Check terms checkbox
- `clickSignIn()` - Click Sign In button
- `login(username, password, role, option)` - Complete login flow
- `getErrorMessage()` - Get error message text
- `isErrorMessageVisible()` - Check if error is visible
- `getSuccessMessage()` - Get success message text
- `isSignInButtonEnabled()` - Check button state

## 🏗️ Creating New Tests

### 1. Create Page Object
```javascript
// pages/MyPage.js
const BasePage = require('./base.page');

class MyPage extends BasePage {
  constructor(page) {
    super(page);
    this.myButton = page.locator('#my-button');
  }
  
  async clickMyButton() {
    await this.myButton.click();
  }
}

module.exports = MyPage;
```

### 2. Add Fixture (if needed)
```javascript
// fixtures/index.js
const myPage: async ({ page }, use) => {
  const pageObj = new MyPage(page);
  await use(pageObj);
};
```

### 3. Create Test File
```javascript
// tests/my.spec.js
const { test, expect } = require('../fixtures/index');

test('should perform action', async ({ loginPage, page }) => {
  await loginPage.navigateToLoginPage();
  await loginPage.login('user', 'pass');
  // ... your test logic
});
```

## 📧 Email Reporting

The framework automatically sends email reports after test execution.

### Setup Gmail:
1. Enable 2-Factor Authentication
2. Generate App Password
3. Add to `.env`:
   ```env
   EMAIL_USER=your-email@gmail.com
   EMAIL_PASSWORD=your-app-password
   ```

## 🐳 CI/CD Integration

### GitHub Actions Example

```yaml
name: Playwright Tests
on: [push, pull_request]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      - run: npm ci
      - run: npm run test
      - uses: actions/upload-artifact@v3
        if: always()
        with:
          name: playwright-report
          path: playwright-report/
```

## 🧹 Cleanup

Clean all generated reports and results:
```bash
npm run clean
```

## 🐛 Debugging

### Debug Single Test
```bash
npm run test:debug -- tests/auth/login.spec.js
```

### Enable Trace Recording
Traces are automatically recorded on first retry. View with:
```bash
npx playwright show-trace test-results/trace.zip
```

## 📚 Best Practices

✅ Use Page Object Model for all pages  
✅ Keep selectors in constants  
✅ Use meaningful test names  
✅ Organize tests by feature/module  
✅ Use test data from `testData.js`  
✅ Take screenshots on failures  
✅ Add proper waits, don't use hardcoded delays  
✅ Clean up resources in teardown  
✅ Use fixtures for common setup  
✅ Document complex test scenarios  

## 🔗 Useful Links

- [Playwright Documentation](https://playwright.dev)
- [Allure Documentation](https://docs.qameta.io/allure/)
- [Page Object Model Pattern](https://playwright.dev/docs/pom)

## 📞 Support

For issues or questions:
1. Check existing test examples
2. Review Playwright documentation
3. Check configuration in `playwright.config.js`

## 📄 License

MIT

---

**Last Updated:** June 2026  
**Framework Version:** 1.0.0  
**Playwright Version:** 1.60.0+
