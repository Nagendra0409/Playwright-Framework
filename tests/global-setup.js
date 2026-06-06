/**
 * Global Setup
 * Runs before all tests
 */

async function globalSetup() {
  console.log('🚀 Starting test execution...');
  console.log(`Environment: ${process.env.ENVIRONMENT || 'dev'}`);
  console.log(`Base URL: ${process.env.BASE_URL || 'https://rahulshettyacademy.com'}`);
}

module.exports = globalSetup;
