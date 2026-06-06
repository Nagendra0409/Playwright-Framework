# 🚀 CI/CD Platform Quick Reference

Quick examples for each CI/CD platform.

## 1️⃣ GitHub Actions

### File Location
`.github/workflows/playwright.yml` ✅

### View Test Results
```
Repository → Actions → Click workflow run → View artifacts
```

### Configure Secrets
```
Settings → Secrets and variables → Actions → New repository secret
```

Add these secrets:
```
TEST_USERNAME = rahulshettyacademy
TEST_PASSWORD = Learning@830$3mK2
BASE_URL = https://rahulshettyacademy.com
SLACK_WEBHOOK_URL = https://hooks.slack.com/... (optional)
```

### Trigger Tests
```bash
git push origin main        # Automatic trigger
# OR
# Manual trigger from Actions tab
```

### Status Badge (add to README.md)
```markdown
[![Playwright Tests](https://github.com/YOUR_USER/YOUR_REPO/actions/workflows/playwright.yml/badge.svg)](https://github.com/YOUR_USER/YOUR_REPO/actions)
```

---

## 2️⃣ GitLab CI/CD

### File Location
`.gitlab-ci.yml` ✅

### View Test Results
```
Project → CI/CD → Pipelines → Click pipeline
```

### Configure Variables
```
Project → Settings → CI/CD → Variables → Add variable
```

Add these variables:
```
BASE_URL = https://rahulshettyacademy.com
TEST_USERNAME = rahulshettyacademy
TEST_PASSWORD = Learning@830$3mK2
```

### Trigger Tests
```bash
git push origin develop     # Automatic trigger
# OR
# Manual trigger from CI/CD → Pipelines → Run pipeline
```

### Pipeline Status Badge
```markdown
[![Pipeline Status](https://gitlab.com/YOUR_USER/YOUR_REPO/badges/main/pipeline.svg)](https://gitlab.com/YOUR_USER/YOUR_REPO/-/pipelines)
```

### View in Merge Request
- When you create a MR, pipeline automatically runs
- Results shown in MR "Checks" section
- Tests must pass to merge (if enabled)

---

## 3️⃣ Jenkins

### File Location
`Jenkinsfile` ✅

### Jenkins Setup Steps

1. **Install Plugins**
   ```
   Manage Jenkins → Manage Plugins
   Search and install:
   - Pipeline
   - NodeJS Plugin
   - GitHub Integration Plugin (optional)
   ```

2. **Create Pipeline Job**
   ```
   New Item → Enter name → Pipeline → Create
   ```

3. **Configure Pipeline**
   ```
   Definition → Pipeline script from SCM
   SCM → Git
   Repository URL → https://github.com/YOUR_REPO.git
   Branch → */main
   Script Path → Jenkinsfile
   ```

4. **Configure Build Triggers**
   ```
   Build Triggers → GitHub hook trigger for GITScm polling (optional)
   Build Triggers → Poll SCM (optional)
   ```

5. **Add Credentials**
   ```
   Credentials → System → Global credentials → Add Credentials
   Type → Secret text
   Secret → TEST_PASSWORD value
   ```

### Trigger Tests
```bash
git push origin main        # Webhook trigger (if configured)
# OR
# Manual: Jenkins job → Build Now
```

### View Results
```
Job → Build History → Click build number
→ Playwright Test Report (HTML report link)
→ Test Results (JUnit results)
```

### Jenkins URL
```
http://your-jenkins-server/job/Playwright-Automation/
```

---

## 4️⃣ Docker

### File Locations
- `Dockerfile` ✅
- `docker-compose.yml` ✅

### Build and Run

**Basic Docker:**
```bash
# Build image
docker build -t playwright-tests:latest .

# Run tests
docker run --rm \
  -e BASE_URL=https://rahulshettyacademy.com \
  -e TEST_USERNAME=rahulshettyacademy \
  -e TEST_PASSWORD=Learning@830$3mK2 \
  -v $(pwd)/reports:/app/reports \
  playwright-tests:latest
```

**Docker Compose:**
```bash
# Run with Allure UI
docker-compose up --build

# View reports
# Allure UI: http://localhost:4040
# HTML Report: ./reports/playwright-report/index.html
```

### Environment Variables in Docker
```bash
# .env file
BASE_URL=https://rahulshettyacademy.com
TEST_USERNAME=rahulshettyacademy
TEST_PASSWORD=Learning@830$3mK2
ENVIRONMENT=dev
```

### Docker in CI/CD Platforms

**GitHub Actions:**
```yaml
- name: Run tests in Docker
  run: docker-compose up --build
```

**GitLab CI:**
```yaml
script:
  - docker-compose up --build
```

**Jenkins:**
```groovy
stage('Run Tests') {
    steps {
        sh 'docker-compose up --build'
    }
}
```

---

## 📊 Comparison

| Feature | GitHub | GitLab | Jenkins | Docker |
|---------|--------|--------|---------|--------|
| **Setup Complexity** | Easy | Easy | Medium | Easy |
| **Cost** | Free | Free | Free* | Free |
| **UI Quality** | Good | Excellent | Basic | N/A |
| **PR Integration** | Native | Native | Manual | Manual |
| **Scalability** | GitHub | GitLab | Excellent | Excellent |
| **Best For** | GitHub repos | GitLab repos | Enterprise | Any platform |

---

## 🔐 Secrets Management Examples

### GitHub Actions Example
```yaml
env:
  TEST_USERNAME: ${{ secrets.TEST_USERNAME }}
  TEST_PASSWORD: ${{ secrets.TEST_PASSWORD }}
```

### GitLab CI Example
```yaml
variables:
  TEST_USERNAME: $TEST_USERNAME
  TEST_PASSWORD: $TEST_PASSWORD
```

### Jenkins Example
```groovy
withCredentials([
  string(credentialsId: 'test-password', variable: 'PASS')
]) {
  sh 'export TEST_PASSWORD=$PASS'
}
```

### Docker Example
```bash
docker run -e TEST_PASSWORD=$PASSWORD ...
```

---

## 📊 Report Examples

### GitHub Actions Report
```
Repository → Actions → Click workflow
↓
Summary shows:
- ✅ 15 tests passed
- ⏱️ Duration: 5m 23s
- 📊 Artifacts ready
↓
Download "playwright-report-18.x"
Extract and open index.html
```

### GitLab Report
```
Project → CI/CD → Pipelines → Click pipeline
↓
Tests tab shows:
- ✅ 15 passed
- ❌ 0 failed
- Test results inline
↓
Artifacts section shows:
- playwright-report/
- test-results/
```

### Jenkins Report
```
Job page → Last successful build → Artifacts
↓
"Playwright Test Report" link → Opens HTML
"Test Result" section → Shows JUnit summary
↓
Email notification if configured
```

### Docker Report
```
Command completes → Reports in ./reports/
↓
playwright-report/index.html → HTML report
test-results/junit.xml → Test metrics
allure-results/ → Allure data
```

---

## ✅ Troubleshooting Checklist

### Tests Not Running

**GitHub:**
- [ ] Workflow file in `.github/workflows/`
- [ ] Secrets configured in Settings
- [ ] Branch matches trigger condition
- [ ] Files have `.yml` extension

**GitLab:**
- [ ] `.gitlab-ci.yml` in repo root
- [ ] Variables configured in project
- [ ] Runner available
- [ ] YAML syntax valid

**Jenkins:**
- [ ] Pipeline job created
- [ ] Jenkinsfile in repo root
- [ ] Credentials configured
- [ ] Git/GitHub plugin installed

**Docker:**
- [ ] Dockerfile in repo root
- [ ] Environment variables set
- [ ] Ports not in use
- [ ] Docker running

### Reports Not Generating

- Check `playwright.config.js` reporters
- Verify output directories exist
- Check CI logs for errors
- Run `npm test` locally to debug

---

## 🎯 Recommended Setup Order

1. **Start with GitHub Actions** (easiest)
   - Already configured ✅
   - Just push code!

2. **Add GitLab CI** (if using GitLab)
   - Copy `.gitlab-ci.yml`
   - Configure variables

3. **Setup Jenkins** (if enterprise)
   - Install plugins
   - Create job from Jenkinsfile

4. **Use Docker** (for any platform)
   - Build image locally
   - Test before pushing

---

## 📞 Quick Support

### GitHub Issues
```
Actions tab → Latest run → View logs
Search error message in Playwright docs
```

### GitLab Issues
```
CI/CD → Pipelines → Click job
View job logs and artifacts
```

### Jenkins Issues
```
Job page → Latest build → Console Output
Check system logs
```

### Docker Issues
```
docker logs <container_id>
Check Dockerfile syntax
Verify environment variables
```

---

## 🚀 Ready to Deploy!

All files configured. Choose your platform and get started! 🎉

```bash
# GitHub Actions
git push origin main

# GitLab
git push origin develop

# Jenkins
Configure in UI → Trigger build

# Docker
docker-compose up
```

Happy testing! ✅
