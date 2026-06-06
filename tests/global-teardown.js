/**
 * Global Teardown
 * Runs after all tests complete
 */

const emailHelper = require('../utils/emailHelper');
const fs = require('fs');
const path = require('path');

async function globalTeardown() {
  console.log('🏁 Test execution completed...');

  // Parse test results
  const resultsFile = path.join(__dirname, '../test-results/results.json');

  try {
    if (fs.existsSync(resultsFile)) {
      const results = JSON.parse(fs.readFileSync(resultsFile, 'utf-8'));

      // Count passed/failed/skipped
      let passed = 0,
        failed = 0,
        skipped = 0,
        duration = 0;

      if (results.suites) {
        results.suites.forEach(suite => {
          suite.tests.forEach(test => {
            duration += test.duration;
            if (test.status === 'pass') passed++;
            else if (test.status === 'fail') failed++;
            else if (test.status === 'skip') skipped++;
          });
        });
      }

      const testResults = { passed, failed, skipped, duration };

      console.log(`\n📊 Test Summary:`);
      console.log(`   ✅ Passed: ${passed}`);
      console.log(`   ❌ Failed: ${failed}`);
      console.log(`   ⏭️  Skipped: ${skipped}`);
      console.log(`   ⏱️  Duration: ${(duration / 1000).toFixed(2)}s\n`);

      // Send email if configured
      if (
        process.env.EMAIL_USER &&
        process.env.EMAIL_PASSWORD &&
        process.env.EMAIL_RECIPIENTS
      ) {
        console.log('📧 Sending email report...');

        // Get screenshot paths if tests failed
        const attachments = [];
        const screenshotDir = path.join(__dirname, '../reports/screenshots');

        if (failed > 0 && fs.existsSync(screenshotDir)) {
          const files = fs.readdirSync(screenshotDir);
          attachments.push(...files.slice(0, 5).map(file => path.join(screenshotDir, file)));
        }

        // await emailHelper.sendTestReport(testResults, attachments);
        console.log('✉️  Email report would be sent here (configure EMAIL credentials)');
      }
    }
  } catch (error) {
    console.error('Error in global teardown:', error);
  }
}

module.exports = globalTeardown;
