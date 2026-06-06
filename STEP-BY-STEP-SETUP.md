# 🎯 Step-by-Step CI/CD Setup Guide

**Yes! You are correct - 4 ways to run your tests automatically!**

This guide shows you **EXACTLY** where to add credentials and how to run each one.

---

# 📌 Table of Contents
1. [GitHub Actions](#github-actions) ← **START HERE (Easiest)**
2. [GitLab CI](#gitlab-ci)
3. [Jenkins](#jenkins)
4. [Docker](#docker)

---

---

# ☁️ GITHUB ACTIONS (Easiest - Recommended)

## ✅ What is GitHub Actions?
- Runs tests automatically on GitHub
- No server needed
- FREE for public repos
- Tests run in the cloud

## 📋 Step-by-Step Setup

### **STEP 1: Check if Your Code is on GitHub**

```bash
# First, check if you have a GitHub repository
# Go to: https://github.com/YOUR_USERNAME/YOUR_REPO

# If you don't have one yet, create:
# 1. Go to https://github.com/new
# 2. Create a new repository
# 3. Clone it to your computer
# 4. Copy all files from d:\mcp-playwright-project to your repo folder
```

### **STEP 2: Push Your Code to GitHub**

```bash
# Open PowerShell in your project folder
cd d:\mcp-playwright-project

# Add all files
git add .

# Commit files
git commit -m "Add Playwright framework with CI/CD"

# Push to GitHub
git push origin main

# ✅ Done! Files now on GitHub
```

### **STEP 3: Add Credentials (Secrets) on GitHub**

**Where to add:**
1. Go to: **https://github.com/YOUR_USERNAME/YOUR_REPO**
2. Click: **Settings** (top right)
3. Click: **Secrets and variables** (left sidebar)
4. Click: **Actions**
5. Click: **New repository secret** (green button)

**Add 4 secrets, one by one:**

#### Secret 1: TEST_USERNAME
```
Name: TEST_USERNAME
Value: rahulshettyacademy
```
Click: **Add secret**

#### Secret 2: TEST_PASSWORD
```
Name: TEST_PASSWORD
Value: Learning@830$3mK2
```
Click: **Add secret**

#### Secret 3: BASE_URL
```
Name: BASE_URL
Value: https://rahulshettyacademy.com
```
Click: **Add secret**

#### Secret 4 (Optional): SLACK_WEBHOOK_URL
```
Name: SLACK_WEBHOOK_URL
Value: https://hooks.slack.com/services/YOUR/WEBHOOK/URL
```
*(Only if you want Slack notifications)*

**✅ Your secrets now look like:**
```
TEST_USERNAME       ••••••••
TEST_PASSWORD       ••••••••
BASE_URL            ••••••••
SLACK_WEBHOOK_URL   ••••••••  (optional)
```

### **STEP 4: Run Your Tests**

**Tests run AUTOMATICALLY when:**

**Option A: Push Code (Automatic)**
```bash
# Any time you do:
git push origin main

# Tests run automatically! 🚀
```

**Option B: Create a Pull Request**
```bash
# Create PR from any branch
# Tests run automatically before merge
```

**Option C: Manual Trigger (On Demand)**
1. Go to: **https://github.com/YOUR_USERNAME/YOUR_REPO**
2. Click: **Actions** (top menu)
3. Click: **Playwright Tests** (left sidebar)
4. Click: **Run workflow** (blue button)
5. Click: **Run workflow** (confirm)

**✅ Tests start running!**

### **STEP 5: View Test Results**

1. Go to: **https://github.com/YOUR_USERNAME/YOUR_REPO**
2. Click: **Actions** (top menu)
3. Click: **Latest run** (top of the list)

**You'll see:**
```
✅ All checks passed
- Test run #1 (Node 18)
- Test run #2 (Node 20)
- Generate Report
```

**View detailed results:**
1. Click on **"Generate Report"** job
2. Scroll down to **"Artifacts"**
3. Download **playwright-report-18.x**
4. Extract zip file
5. Open **index.html**

**✅ You see your beautiful test report!**

### **Visual Flow (GitHub Actions)**
```
You push code
    ↓
GitHub Actions triggers
    ↓
Tests run in cloud (Node 18 & 20 parallel)
    ↓
Reports generated
    ↓
You view results in Actions tab
    ↓
View HTML report
```

### **Keyboard Shortcut Summary**
```
Code ready → git add . → git commit → git push origin main
                                           ↓
                            Tests run automatically!
                                           ↓
                    Repository → Actions → Click run
                                           ↓
                                  View results
```

---

---

# 🦊 GITLAB CI (Good Alternative)

## ✅ What is GitLab CI?
- Similar to GitHub Actions
- Runs tests on GitLab platform
- FREE for public repos
- Tests run in the cloud

## 📋 Step-by-Step Setup

### **STEP 1: Create GitLab Account & Repository**

```
1. Go to: https://gitlab.com
2. Sign up (free)
3. Create new project
   - Project name: playwright-tests
   - Visibility: Public or Private
   - Create
```

### **STEP 2: Push Your Code to GitLab**

```bash
# Open PowerShell
cd d:\mcp-playwright-project

# Add your GitLab remote
git remote add gitlab https://gitlab.com/YOUR_USERNAME/playwright-tests.git

# Push all files
git push gitlab develop

# ✅ Files now on GitLab
```

### **STEP 3: Add Variables (Credentials) on GitLab**

**Where to add:**
1. Go to: **https://gitlab.com/YOUR_USERNAME/playwright-tests**
2. Click: **Settings** (left sidebar)
3. Click: **CI/CD** (expand)
4. Click: **Variables**
5. Click: **Add variable** (button)

**Add 3 variables, one by one:**

#### Variable 1: BASE_URL
```
Name: BASE_URL
Value: https://rahulshettyacademy.com
Type: File  ← Choose this
Protected: No
Masked: No
```
Click: **Add variable**

#### Variable 2: TEST_USERNAME
```
Name: TEST_USERNAME
Value: rahulshettyacademy
Type: File
```
Click: **Add variable**

#### Variable 3: TEST_PASSWORD
```
Name: TEST_PASSWORD
Value: Learning@830$3mK2
Type: File
Protected: Yes  ← For security
Masked: Yes     ← Hide in logs
```
Click: **Add variable**

**✅ Your variables now visible**

### **STEP 4: Run Your Tests**

**Tests run AUTOMATICALLY when:**

**Option A: Push Code**
```bash
# Push to GitLab
git push gitlab develop

# Tests run automatically! 🚀
```

**Option B: Manual Trigger**
1. Go to: **https://gitlab.com/YOUR_USERNAME/playwright-tests**
2. Click: **CI/CD** → **Pipelines**
3. Click: **Run pipeline** (blue button)
4. Branch: **develop**
5. Click: **Create pipeline**

**✅ Pipeline starts running!**

### **STEP 5: View Test Results**

1. Go to: **https://gitlab.com/YOUR_USERNAME/playwright-tests**
2. Click: **CI/CD** → **Pipelines**
3. Click: **Latest pipeline** (#123)

**You'll see stages:**
```
install_dependencies ✅
test_firefox ✅
test_webkit ✅
test_mobile ✅
generate_report ✅
```

**View detailed results:**
1. Click on **test_firefox** job
2. Scroll down
3. Click on **Artifacts** tab
4. Download files

**✅ View your test report!**

### **Visual Flow (GitLab CI)**
```
You push code to develop
    ↓
GitLab CI triggers
    ↓
Tests run (Firefox, WebKit, Mobile parallel)
    ↓
Reports generated
    ↓
You view results in Pipelines
    ↓
Download HTML report
```

### **Keyboard Shortcut Summary**
```
Code ready → git add . → git commit → git push gitlab develop
                                           ↓
                            Tests run automatically!
                                           ↓
                CI/CD → Pipelines → Click pipeline
                                           ↓
                                  View results
```

---

---

# 🔧 JENKINS (Enterprise)

## ✅ What is Jenkins?
- Runs on your own server/computer
- For professional teams
- Full control over everything
- More complex setup

## 📋 Step-by-Step Setup

### **STEP 1: Install Jenkins**

#### **Option A: Windows**
```bash
# 1. Download Jenkins
# Go to: https://www.jenkins.io/download/

# 2. Download: Windows Native installer (LTS)

# 3. Run installer
# Click through setup wizard
# Default settings okay

# 4. Jenkins starts automatically
# Open browser: http://localhost:8080

# 5. Get admin password:
# Show in setup wizard
# Or find: C:\Program Files\Jenkins\secrets\initialAdminPassword

# 6. Install suggested plugins
# Click: Install suggested plugins
# Wait for installation (5-10 min)

# 7. Create admin account
# Username: admin
# Password: (choose strong password)
# Full name: (your name)
# Email: (your email)
```

#### **Option B: Docker (Easier)**
```bash
# Run Jenkins in Docker
docker run -d --name jenkins -p 8080:8080 -p 50000:50000 jenkins/jenkins:latest

# Get admin password:
docker exec jenkins cat /var/jenkins_home/secrets/initialAdminPassword

# Open: http://localhost:8080
# Enter password
# Install suggested plugins
# Create admin account
```

### **STEP 2: Install Plugins**

1. Go to: **http://localhost:8080**
2. Click: **Manage Jenkins** (left sidebar)
3. Click: **Manage Plugins**
4. Click: **Available plugins** (tab)
5. Search and install each:

**Plugin 1: NodeJS**
- Search: "NodeJS Plugin"
- Check: ✓ NodeJS Plugin
- Click: **Install without restart**

**Plugin 2: Pipeline**
- Search: "Pipeline"
- Check: ✓ Pipeline
- Click: **Install without restart**

**Plugin 3: Git (usually pre-installed)**
- Search: "Git"
- Usually already there

**✅ Plugins installed!**

### **STEP 3: Create Pipeline Job**

1. Go to: **http://localhost:8080**
2. Click: **New Item** (left)
3. Enter name: **Playwright-Tests**
4. Select: **Pipeline**
5. Click: **OK**

### **STEP 4: Configure Pipeline**

In the job configuration:

**Scroll down to: "Pipeline"**

**Definition:** Choose **Pipeline script from SCM**

**SCM:** Choose **Git**

**Enter these values:**
```
Repository URL: https://github.com/YOUR_USERNAME/YOUR_REPO.git
Branch: */main
Script Path: Jenkinsfile
```

**Click: Save**

**✅ Pipeline configured!**

### **STEP 5: Add Credentials**

1. Go to: **http://localhost:8080**
2. Click: **Manage Jenkins**
3. Click: **Manage Credentials**
4. Click: **System**
5. Click: **Global credentials**
6. Click: **Add Credentials** (left)

**Create Credential 1: TEST_PASSWORD**
```
Kind: Secret text
Secret: Learning@830$3mK2
ID: test-password
```
Click: **Create**

**Create Credential 2: TEST_USERNAME**
```
Kind: Secret text
Secret: rahulshettyacademy
ID: test-username
```
Click: **Create**

**✅ Credentials stored securely!**

### **STEP 6: Set Environment Variables**

Back in job configuration:

1. Click: **Playwright-Tests** job
2. Click: **Configure**
3. Scroll to: **Build Environment**
4. Check: ✓ **Provide Node & npm bin/ folder to PATH**
5. Choose: **nodejs** (LTS version)

**Scroll to: "Pipeline"** section

Add this script:
```groovy
pipeline {
    agent any
    
    environment {
        BASE_URL = 'https://rahulshettyacademy.com'
        TEST_USERNAME = credentials('test-username')
        TEST_PASSWORD = credentials('test-password')
    }
    
    stages {
        stage('Install') {
            steps {
                sh 'npm install'
            }
        }
        stage('Run Tests') {
            steps {
                sh 'npm test'
            }
        }
    }
}
```

Click: **Save**

### **STEP 7: Run Your Tests**

**Option A: Manual Trigger**
1. Go to: **http://localhost:8080**
2. Click: **Playwright-Tests** (your job)
3. Click: **Build Now** (left)

**✅ Tests start running!**

**Option B: GitHub Webhook (Automatic)**

1. In GitHub repo:
   - Settings → Webhooks → Add webhook
   - Payload URL: http://YOUR_IP:8080/github-webhook/
   - Content type: application/json
   - Events: Just push events

2. In Jenkins:
   - Job → Configure
   - Check: ✓ GitHub hook trigger...
   - Save

3. Next time you push:
   - Tests run automatically!

### **STEP 8: View Test Results**

1. Go to: **http://localhost:8080**
2. Click: **Playwright-Tests**
3. Click: **#1** (build number)

**You'll see:**
```
Console Output
↓
Test Results (JUnit)
↓
Artifacts (reports)
```

**View HTML report:**
1. Click: **Playwright Test Report** (link)
2. Beautiful HTML report opens!

### **Visual Flow (Jenkins)**
```
Install Jenkins
    ↓
Install Plugins (NodeJS, Pipeline)
    ↓
Create Pipeline job
    ↓
Configure Git + Jenkinsfile
    ↓
Add credentials
    ↓
Click "Build Now" or push to GitHub
    ↓
Tests run on your Jenkins server
    ↓
View results in Jenkins UI
    ↓
Download HTML report
```

---

---

# 🐳 DOCKER (Universal)

## ✅ What is Docker?
- Run tests in a container (isolated environment)
- Same setup on any computer
- No version conflicts
- Perfect for testing

## 📋 Step-by-Step Setup

### **STEP 1: Install Docker**

#### **Windows:**
```
1. Download: Docker Desktop for Windows
   https://www.docker.com/products/docker-desktop

2. Run installer
   Docker Desktop Setup.exe

3. Follow wizard (default settings okay)

4. Restart your computer

5. Verify installation:
```

Open PowerShell:
```bash
docker --version
# Should show: Docker version 20.x.x
```

### **STEP 2: Understand the Files**

You already have:
- ✅ `Dockerfile` - Blueprint for container
- ✅ `docker-compose.yml` - Settings for running container

**Think of it like:**
```
Dockerfile = Recipe to build Docker image
docker-compose.yml = Instructions to run the image
```

### **STEP 3: Build Docker Image**

Open PowerShell in your project:

```bash
cd d:\mcp-playwright-project

# Build the image (one time only)
docker build -t playwright-tests:latest .

# This creates an image called "playwright-tests"
# Takes 2-3 minutes first time
```

**You'll see:**
```
[1/10] FROM mcr.microsoft.com/playwright:v1.40.0-focal
[2/10] WORKDIR /app
...
[10/10] STEP FINAL
Successfully built abc123def456
Successfully tagged playwright-tests:latest
```

**✅ Image built!**

### **STEP 4: Run Tests in Docker (Simple Way)**

```bash
# Run tests in the container
docker run --rm \
  -e TEST_USERNAME=rahulshettyacademy \
  -e TEST_PASSWORD=Learning@830$3mK2 \
  -e BASE_URL=https://rahulshettyacademy.com \
  -v ${PWD}/reports:/app/reports \
  playwright-tests:latest

# Tests run inside container
# Reports saved in ./reports folder
```

**Output:**
```
Running 15 tests...
✓ Test 1 passed
✓ Test 2 passed
...
✅ 15 passed (5m 23s)
```

**✅ Tests ran in Docker!**

### **STEP 5: Run Tests with Docker Compose (Easier)**

**Much simpler way:**

```bash
cd d:\mcp-playwright-project

# Run everything
docker-compose up --build

# This:
# 1. Builds image
# 2. Runs tests
# 3. Starts Allure UI server
```

**You'll see:**
```
playwright-tests  | Installing dependencies...
playwright-tests  | Running 15 tests...
playwright-tests  | ✅ All tests passed
allure-ui         | Allure UI started on http://localhost:4040
```

### **STEP 6: View Reports**

**Option A: HTML Report**
```bash
# After tests finish, open:
./reports/playwright-report/index.html

# Or use Docker to serve it:
docker run -p 8000:8000 -v ${PWD}/reports/playwright-report:/app \
  python:3.9 python -m http.server 8000
# Then open: http://localhost:8000
```

**Option B: Allure Report (with docker-compose)**
```bash
# Already running on:
http://localhost:4040

# Just open in browser
```

### **STEP 7: Stop Docker**

```bash
# Stop running containers
docker-compose down

# Or if using docker run:
# Ctrl+C in the terminal
```

### **STEP 8: Add Credentials (for CI/CD)**

Create `.env` file in your project:
```
BASE_URL=https://rahulshettyacademy.com
TEST_USERNAME=rahulshettyacademy
TEST_PASSWORD=Learning@830$3mK2
ENVIRONMENT=dev
```

Then run:
```bash
docker-compose up --build
# Docker reads credentials from .env file
```

### **Visual Flow (Docker)**

```
Install Docker Desktop
    ↓
Build image: docker build -t playwright-tests .
    ↓
Run container: docker-compose up --build
    ↓
Tests run inside container
    ↓
Reports saved to ./reports
    ↓
View in browser or Allure UI
    ↓
Stop: docker-compose down
```

### **Common Docker Commands**

```bash
# Build image
docker build -t playwright-tests:latest .

# List images
docker images

# Run tests
docker-compose up --build

# Stop containers
docker-compose down

# View logs
docker-compose logs -f

# Clean up everything
docker system prune
```

---

---

# 🎯 QUICK COMPARISON TABLE

| Feature | GitHub Actions | GitLab CI | Jenkins | Docker |
|---------|---|---|---|---|
| **Setup Time** | 5 minutes | 10 minutes | 30 minutes | 15 minutes |
| **Cost** | FREE | FREE | FREE | FREE |
| **Difficulty** | ⭐ Easy | ⭐⭐ Easy | ⭐⭐⭐ Medium | ⭐⭐ Easy |
| **Where to run** | Cloud | Cloud | Your server | Your computer |
| **Best for** | GitHub users | GitLab users | Enterprise | Testing |
| **Setup location** | GitHub UI | GitLab UI | Jenkins UI | PowerShell |
| **Credentials location** | Settings→Secrets | Settings→CI/CD | Jenkins UI | .env file |

---

---

# 📊 WHICH ONE SHOULD I CHOOSE?

## 🥇 **RECOMMENDED: GitHub Actions**
**If you have GitHub repository:**
- ✅ Easiest setup
- ✅ No server needed
- ✅ Tests in cloud
- ✅ Fastest to get running
- **👉 BEST FOR BEGINNERS**

**Setup: 5 minutes**

---

## 🥈 **GOOD OPTION: Docker**
**If you want to test locally first:**
- ✅ Test on your computer
- ✅ No cloud account needed
- ✅ Can use with any CI/CD later
- **👉 BEST FOR LEARNING**

**Setup: 15 minutes**

---

## 🥉 **ALTERNATIVE: GitLab CI**
**If you prefer GitLab:**
- ✅ Similar to GitHub Actions
- ✅ Good UI
- ✅ Cloud-based
- **👉 BEST FOR GITLAB USERS**

**Setup: 10 minutes**

---

## 🏢 **ENTERPRISE: Jenkins**
**If you work at a company:**
- ✅ Full control
- ✅ More features
- ✅ Professional setup
- **👉 BEST FOR COMPANIES**

**Setup: 30 minutes**

---

---

# ✅ YOUR NEXT STEPS

### **Option 1: Start with GitHub (Recommended)**
```
1. ✅ Push code to GitHub
2. ✅ Add secrets (3-5 minutes)
3. ✅ Tests run automatically
4. ✅ View results
```
👉 **Go to GitHub Actions section above**

---

### **Option 2: Test Locally with Docker**
```
1. ✅ Install Docker Desktop
2. ✅ Run: docker-compose up --build
3. ✅ View reports
4. ✅ Later move to GitHub/GitLab
```
👉 **Go to Docker section above**

---

### **Option 3: Setup on Your Own Server (Jenkins)**
```
1. ✅ Install Jenkins
2. ✅ Configure plugins
3. ✅ Create job
4. ✅ Run tests
```
👉 **Go to Jenkins section above**

---

---

# 🚨 COMMON QUESTIONS

### **Q: Do I need to pay?**
**A:** No! All 4 options are FREE.

### **Q: Which credentials do I need?**
**A:** Same 3 credentials for all:
- Username: `rahulshettyacademy`
- Password: `Learning@830$3mK2`
- URL: `https://rahulshettyacademy.com`

### **Q: Can I use multiple at same time?**
**A:** YES! You can:
- Push to GitHub → Tests run in GitHub Actions
- AND push to GitLab → Tests run in GitLab CI
- AND run Docker locally
- All at same time!

### **Q: What if tests fail?**
**A:** You see detailed results:
- Which test failed
- Screenshot of error
- Error message
- Video recording (optional)

### **Q: How long do tests take?**
**A:** About 5-10 minutes depending on:
- Number of tests
- Browser versions
- Network speed

### **Q: Can I see real-time progress?**
**A:** YES!
- **GitHub:** See logs in real-time
- **GitLab:** See logs in real-time
- **Jenkins:** See logs in real-time
- **Docker:** See logs in terminal

---

---

# 🎓 LEARNING PATH

### **Week 1: Start with Docker**
```
Day 1: Install Docker
Day 2: Run: docker-compose up
Day 3: View reports
Day 4: Understand Dockerfile
Day 5: Repeat with Docker
```

### **Week 2: Try GitHub Actions**
```
Day 1: Push to GitHub
Day 2: Add secrets
Day 3: See tests run automatically
Day 4: View reports
Day 5: Try manual trigger
```

### **Week 3: Optional - Try Others**
```
Day 1: GitLab setup
Day 2: Jenkins setup
Day 3: Compare all 4
```

---

---

# 📞 TROUBLESHOOTING

### **Problem: Tests not running**

**GitHub Actions:**
- ✅ Check: Settings → Secrets are added?
- ✅ Check: Actions tab → Any error messages?
- ✅ Check: Workflow file exists?

**GitLab CI:**
- ✅ Check: Variables are set?
- ✅ Check: Commit is on develop branch?
- ✅ Check: .gitlab-ci.yml in root folder?

**Jenkins:**
- ✅ Check: Jenkins running? (http://localhost:8080)
- ✅ Check: Credentials added?
- ✅ Check: Jenkinsfile in repo?

**Docker:**
- ✅ Check: Docker running?
- ✅ Check: docker-compose up in project folder?
- ✅ Check: Dockerfile exists?

### **Problem: Can't find reports**

**GitHub Actions:**
```
Actions → Your run → Artifacts → Download
```

**GitLab CI:**
```
Pipelines → Click run → Artifacts tab
```

**Jenkins:**
```
Build → Artifacts → Click link
```

**Docker:**
```
./reports/playwright-report/index.html
```

### **Problem: Credentials not working**

Check you're using exact values:
```
Username: rahulshettyacademy  (not other text)
Password: Learning@830$3mK2   (exact copy, watch $ symbol)
URL: https://rahulshettyacademy.com
```

---

---

# 🏁 READY TO START?

**Choose your path:**

1. **👉 I want easiest way** → [GitHub Actions](#github-actions)
2. **👉 I want to test locally** → [Docker](#docker)
3. **👉 I want to learn more** → [GitLab CI](#gitlab-ci)
4. **👉 I work at a company** → [Jenkins](#jenkins)

---

# ✨ Summary

You have **4 ways** to automate your tests:

| # | Platform | Where | Credentials | Difficulty | Time |
|---|----------|-------|-------------|-----------|------|
| 1 | **GitHub Actions** | Cloud | Settings → Secrets | ⭐ Easy | 5 min |
| 2 | **GitLab CI** | Cloud | Project → Variables | ⭐⭐ | 10 min |
| 3 | **Jenkins** | Your server | Jenkins UI | ⭐⭐⭐ | 30 min |
| 4 | **Docker** | Your computer | .env file | ⭐⭐ | 15 min |

**👉 Recommended: Start with GitHub Actions (easiest)**

---

**Let me know which one you want to try, and I'll help you set it up step-by-step!** 🚀
