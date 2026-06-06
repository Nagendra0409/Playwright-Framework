# 🚀 CI/CD Setup Guide

Complete guide to setting up CI/CD for your Playwright automation framework.

## 📋 Table of Contents

1. [Quick Start](#quick-start)
2. [GitHub Actions](#github-actions)
3. [GitLab CI/CD](#gitlab-cicd)
4. [Jenkins](#jenkins)
5. [Docker](#docker)
6. [Environment Variables](#environment-variables)
7. [Secrets Management](#secrets-management)
8. [Troubleshooting](#troubleshooting)

---

## 🎯 Quick Start

Choose your CI/CD platform and follow the corresponding section:

| Platform | Status | Complexity | Recommendation |
|----------|--------|-----------|-----------------|
| **GitHub Actions** | ✅ Ready | Easy | Best for GitHub repos |
| **GitLab CI** | ✅ Ready | Easy | Best for GitLab |
| **Jenkins** | ✅ Ready | Medium | Enterprise choice |
| **Docker** | ✅ Ready | Easy | Any platform |

---

## 🐙 GitHub Actions

### Setup Steps

1. **Create workflow file:**
   - File path: `.github/workflows/playwright.yml`
   - Already created in your project ✅

2. **Configure secrets in GitHub:**
   - Go to: Repository → Settings → Secrets and variables → Actions
   - Add these secrets:
     ```
     TEST_USERNAME = rahulshettyacademy
     TEST_PASSWORD = Learning@830$3mK2
     BASE_URL = https://rahulshettyacademy.com
     SLACK_WEBHOOK_URL = [optional for notifications]
     ```

3. **Push to repository:**
   ```bash
   git add .github/workflows/playwright.yml
   git commit -m "Add GitHub Actions CI/CD"
   git push origin main
   ```

4. **Monitor test runs:**
   - Go to: Repository → Actions
   - Watch tests run automatically on each push/PR

### Features Included

✅ **Multi-Node Testing** - Runs on Node 18 and 20  
✅ **Parallel Execution** - Multiple browser tests run simultaneously  
✅ **HTML Reports** - Artifacts saved for 30 days  
✅ **JUnit XML** - Integration with GitHub checks  
✅ **PR Comments** - Automatic test result comments  
✅ **Slack Notifications** - Optional failure alerts  
✅ **Scheduled Runs** - Daily test execution  

### Workflow Triggers

- ✅ Push to main/develop/master branches
- ✅ Pull requests
- ✅ Manual trigger (workflow_dispatch)
- ✅ Daily schedule (2 AM UTC)

### View Results

1. **In GitHub UI:**
   - Repository → Actions → Click workflow run
   - View "Artifacts" for reports and screenshots

2. **Download HTML Report:**
   - Click artifact "playwright-report-*"
   - Extract and open index.html in browser

3. **View Test Matrix:**
   - Each Node version runs in parallel
   - Check "Annotations" for test summary

---

## 🦊 GitLab CI/CD

### Setup Steps

1. **File already included:**
   - Location: `.gitlab-ci.yml` ✅

2. **Configure variables in GitLab:**
   - Go to: Project → Settings → CI/CD → Variables
   - Add protected variables:
     ```
     BASE_URL = https://rahulshettyacademy.com
     TEST_USERNAME = rahulshettyacademy
     TEST_PASSWORD = Learning@830$3mK2
     ```

3. **Configure webhook (if needed):**
   - Settings → Webhooks
   - GitLab handles this automatically

4. **Push to trigger pipeline:**
   ```bash
   git push origin develop
   ```

5. **Monitor in GitLab:**
   - Project → CI/CD → Pipelines
   - Click pipeline to see job details

### CI/CD Configuration

- **Image:** Playwright Docker image
- **Stages:** install → test → report
- **Parallel Jobs:** Firefox, WebKit, Mobile
- **Artifacts:** HTML reports, JUnit XML
- **Cache:** npm dependencies

### GitLab Features

✅ **Multiple Runners** - Test on different environments  
✅ **Pipeline Visualization** - See job dependencies  
✅ **Merge Request Integration** - Tests block merge until pass  
✅ **Test Reports Tab** - View in MR details  
✅ **Artifacts Browser** - Download reports easily  

---

## 🔧 Jenkins

### Setup Steps

1. **Jenkins Configuration:**
   - Ensure Jenkins has NodeJS plugin installed
   - Go to: Manage Jenkins → Manage Plugins
   - Search and install: "NodeJS Plugin"

2. **Create Pipeline Job:**
   - New Item → Pipeline
   - Name: "Playwright-Automation"
   - Pipeline → Definition: Pipeline script from SCM
   - SCM: Git
   - Repository URL: `your-repo-url`
   - Branch: `*/main`

3. **Configure credentials:**
   - Go to: Credentials → System → Global credentials
   - Add credentials for Git and any services
   - Set TEST_USERNAME, TEST_PASSWORD as env vars

4. **Webhook setup (Optional):**
   - Go to: Job → Configure → Build Triggers
   - Check: "GitHub hook trigger for GITScm polling"
   - Add webhook in GitHub: Settings → Webhooks

5. **Run pipeline:**
   - Manually trigger or push to repository
   - Monitor build logs in real-time

### Jenkinsfile Features

✅ **Parallel Stages** - Run Firefox and WebKit tests simultaneously  
✅ **Error Handling** - Continues on test failures  
✅ **HTML Report Publishing** - Integrated into Jenkins UI  
✅ **Email Notifications** - On failure  
✅ **Artifact Archiving** - Screenshots and videos  
✅ **Build Parameters** - Configure at runtime  

### View Results

1. **In Jenkins UI:**
   - Job → Build history → Click build number
   - "Playwright Test Report" link shows HTML report
   - "Test Result" shows JUnit results

2. **Console Output:**
   - Real-time log streaming
   - Build status and timing

3. **Email Notifications:**
   - Automatic failure emails with logs

---

## 🐳 Docker

### Build and Run Locally

```bash
# Build image
docker build -t playwright-tests:latest .

# Run tests
docker run --rm -v $(pwd)/reports:/app/reports playwright-tests:latest

# On Windows PowerShell
docker run --rm -v ${PWD}/reports:/app/reports playwright-tests:latest
```

### Docker Compose

```bash
# Run with compose
docker-compose up --build

# Clean up
docker-compose down -v
```

### Features

✅ **Consistent Environment** - Same setup across all machines  
✅ **Allure Report Server** - Includes optional report UI  
✅ **Volume Mounts** - Reports persist on host  
✅ **Multi-service** - Playwright + Report server  
✅ **Easy CI Integration** - Any platform can run Docker  

### Environment Configuration

```dockerfile
ENV BASE_URL=https://rahulshettyacademy.com
ENV TEST_USERNAME=rahulshettyacademy
ENV ENVIRONMENT=dev
ENV CI=true
```

---

## 🔐 Environment Variables

### Required Variables

```bash
# Base application URL
BASE_URL=https://rahulshettyacademy.com

# Test credentials
TEST_USERNAME=rahulshettyacademy
TEST_PASSWORD=Learning@830$3mK2

# Environment
ENVIRONMENT=dev|staging|prod

# CI flag
CI=true
```

### Optional Variables

```bash
# Email notifications
EMAIL_SERVICE=gmail
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=app-password
EMAIL_RECIPIENTS=team@example.com

# Playwright options
HEADED=false
SLOW_MO=0
DEBUG=false
```

### How to Set Variables

**GitHub Actions:**
```yaml
- name: Run tests
  env:
    TEST_USERNAME: ${{ secrets.TEST_USERNAME }}
    TEST_PASSWORD: ${{ secrets.TEST_PASSWORD }}
```

**GitLab CI:**
```yaml
variables:
  BASE_URL: "https://rahulshettyacademy.com"
```

**Jenkins:**
```groovy
environment {
    BASE_URL = 'https://rahulshettyacademy.com'
    TEST_USERNAME = credentials('test-username')
}
```

**Local (`.env` file):**
```bash
BASE_URL=https://rahulshettyacademy.com
TEST_USERNAME=rahulshettyacademy
TEST_PASSWORD=Learning@830$3mK2
```

---

## 🔑 Secrets Management

### GitHub Actions

1. Go to: Repository → Settings → Secrets and variables → Actions
2. Click "New repository secret"
3. Add sensitive values:
   ```
   TEST_PASSWORD
   EMAIL_PASSWORD
   SLACK_WEBHOOK_URL
   ```

### GitLab CI

1. Go to: Project → Settings → CI/CD → Variables
2. Create variable
3. Check "Protected" for sensitive data
4. Check "Masked" to hide in logs

### Jenkins

1. Go to: Credentials → System → Global credentials
2. Add credential (Secret text or Username/password)
3. Reference in Jenkinsfile:
   ```groovy
   withCredentials([string(credentialsId: 'password', variable: 'PASS')]) {
       sh 'echo $PASS'
   }
   ```

### Best Practices

✅ Never commit secrets to repository  
✅ Use platform's secret management  
✅ Rotate credentials regularly  
✅ Mask sensitive data in logs  
✅ Use dedicated service accounts  

---

## 📊 Reports and Artifacts

### HTML Report

- Generated by Playwright
- Location: `playwright-report/index.html`
- Contains: Test results, traces, videos, screenshots
- View with: `npx playwright show-report`

### JUnit XML

- Location: `test-results/junit.xml`
- Used by: CI platforms for test reporting
- Contains: Test counts, duration, failures

### Allure Reports

- Location: `reports/allure-results/`
- View with: `npm run report:serve`
- Features: Test history, failure analysis, trends

### Artifacts Configuration

**GitHub Actions:**
```yaml
- uses: actions/upload-artifact@v4
  with:
    name: playwright-report
    path: playwright-report/
    retention-days: 30
```

**GitLab CI:**
```yaml
artifacts:
  paths:
    - playwright-report/
  reports:
    junit: test-results/junit.xml
  expire_in: 30 days
```

---

## 🚨 Troubleshooting

### Tests not running

**Problem:** "npm: command not found"
```bash
# Solution: Ensure Node.js is installed
node --version  # Should show version
npm install     # Install dependencies
```

**Problem:** "Playwright browsers not found"
```bash
# Solution: Install browsers
npx playwright install --with-deps
```

### Secrets not working

**GitHub Actions:**
- Check secret name matches usage: `${{ secrets.NAME }}`
- Ensure secret is added to correct repository
- Secrets are available only to push/PR from repo branches

**GitLab CI:**
- Verify variable is not marked as "File"
- Check "Protected" setting if branch protection enabled
- Use `$VAR_NAME` syntax (not `${VAR_NAME}`)

### Performance issues

**Slow tests:**
```bash
# Increase parallel workers
npm test -- --workers=1  # Reduce parallelization

# Or in config
workers: 2  # Adjust based on CI platform resources
```

**Timeout errors:**
```bash
# Increase timeout
timeout: 60000  # in milliseconds
expect: { timeout: 10000 }
```

### Report not generated

**Check output directory:**
```bash
ls -la playwright-report/
ls -la test-results/
```

**Verify reporter in config:**
```js
reporter: [
  ['html', { outputFolder: 'playwright-report' }],
  ['junit', { outputFile: 'test-results/junit.xml' }]
]
```

---

## 📈 Monitoring and Notifications

### Slack Integration

**GitHub Actions:**
```yaml
- name: Notify Slack
  if: failure()
  uses: slackapi/slack-github-action@v1
  with:
    webhook-url: ${{ secrets.SLACK_WEBHOOK_URL }}
    payload: |
      {
        "text": "Tests failed on ${{ github.ref }}"
      }
```

### Email Notifications

**Jenkins:**
```groovy
post {
    failure {
        emailext(
            subject: "Build failed: ${JOB_NAME}",
            body: "Check Jenkins for details",
            to: "team@example.com"
        )
    }
}
```

### Dashboard Integration

- GitHub: Actions tab
- GitLab: Pipelines tab
- Jenkins: Job page
- Allure: `npm run report:serve`

---

## ✅ Verification Checklist

- [ ] Workflow/Pipeline file created
- [ ] Secrets configured in platform
- [ ] Git webhook enabled
- [ ] First run successful
- [ ] HTML report generated
- [ ] Test results visible in platform
- [ ] Notifications working (if configured)
- [ ] Artifacts retained for expected duration

---

## 🎓 Next Steps

1. **Push code to repository:**
   ```bash
   git push origin main
   ```

2. **Monitor first run:**
   - GitHub Actions: Repository → Actions
   - GitLab: Project → CI/CD → Pipelines
   - Jenkins: Job page

3. **Review reports:**
   - Download HTML report from artifacts
   - Check test results and metrics

4. **Add more tests:**
   - Create new test files in `tests/`
   - Tests run automatically on push

5. **Configure notifications:**
   - Add Slack webhook for alerts
   - Setup email notifications
   - Configure team notifications

---

## 📞 Support Resources

- [GitHub Actions Documentation](https://docs.github.com/en/actions)
- [GitLab CI/CD Documentation](https://docs.gitlab.com/ee/ci/)
- [Jenkins Pipeline Documentation](https://www.jenkins.io/doc/book/pipeline/)
- [Playwright CI/CD Guide](https://playwright.dev/docs/ci)
- [Docker Documentation](https://docs.docker.com/)

---

**Your CI/CD pipeline is ready!** 🚀
