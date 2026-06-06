#!/bin/bash
# CI/CD Quick Setup Script
# Run setup commands for your chosen platform

echo "🚀 Playwright Framework CI/CD Setup"
echo "===================================="
echo ""
echo "Choose your CI/CD platform:"
echo "1) GitHub Actions"
echo "2) GitLab CI/CD"
echo "3) Jenkins"
echo "4) Docker"
echo "5) All"
echo ""

setup_github_actions() {
    echo "📋 GitHub Actions Setup"
    echo "======================="
    echo ""
    echo "✅ Files already created:"
    echo "   - .github/workflows/playwright.yml"
    echo ""
    echo "📋 Next steps:"
    echo "1. Push to GitHub:"
    echo "   git add ."
    echo "   git commit -m 'Add CI/CD configuration'"
    echo "   git push origin main"
    echo ""
    echo "2. Configure secrets in GitHub:"
    echo "   - Go to: Repository → Settings → Secrets → Actions"
    echo "   - Add: TEST_USERNAME, TEST_PASSWORD, BASE_URL"
    echo "   - Optional: SLACK_WEBHOOK_URL"
    echo ""
    echo "3. View results:"
    echo "   - Go to: Repository → Actions"
    echo "   - Click workflow run to see details"
    echo ""
}

setup_gitlab_ci() {
    echo "🦊 GitLab CI/CD Setup"
    echo "====================="
    echo ""
    echo "✅ Files already created:"
    echo "   - .gitlab-ci.yml"
    echo ""
    echo "📋 Next steps:"
    echo "1. Push to GitLab:"
    echo "   git add ."
    echo "   git commit -m 'Add GitLab CI/CD'"
    echo "   git push origin develop"
    echo ""
    echo "2. Configure variables in GitLab:"
    echo "   - Go to: Project → Settings → CI/CD → Variables"
    echo "   - Add protected variables:"
    echo "     BASE_URL=https://rahulshettyacademy.com"
    echo "     TEST_USERNAME=rahulshettyacademy"
    echo "     TEST_PASSWORD=Learning@830\$3mK2"
    echo ""
    echo "3. View pipeline:"
    echo "   - Go to: Project → CI/CD → Pipelines"
    echo ""
}

setup_jenkins() {
    echo "🔧 Jenkins Setup"
    echo "================"
    echo ""
    echo "✅ Files already created:"
    echo "   - Jenkinsfile"
    echo ""
    echo "📋 Jenkins Configuration Steps:"
    echo "1. Install plugins:"
    echo "   - Manage Jenkins → Manage Plugins"
    echo "   - Install: NodeJS Plugin, Pipeline Plugin"
    echo ""
    echo "2. Create Pipeline Job:"
    echo "   - New Item → Pipeline"
    echo "   - Name: Playwright-Automation"
    echo "   - Pipeline → Definition: Pipeline script from SCM"
    echo "   - SCM: Git"
    echo "   - Repository URL: <your-repo-url>"
    echo ""
    echo "3. Configure credentials:"
    echo "   - Credentials → System → Global credentials"
    echo "   - Add TEST_USERNAME and TEST_PASSWORD"
    echo ""
    echo "4. Set build triggers:"
    echo "   - Configure → Build Triggers"
    echo "   - Check: GitHub hook trigger for GITScm polling"
    echo ""
    echo "5. GitHub Webhook:"
    echo "   - Settings → Webhooks"
    echo "   - Payload URL: https://jenkins.example.com/github-webhook/"
    echo ""
}

setup_docker() {
    echo "🐳 Docker Setup"
    echo "==============="
    echo ""
    echo "✅ Files already created:"
    echo "   - Dockerfile"
    echo "   - docker-compose.yml"
    echo ""
    echo "📋 Local Docker Testing:"
    echo "1. Build image:"
    echo "   docker build -t playwright-tests:latest ."
    echo ""
    echo "2. Run tests:"
    echo "   docker run --rm -v \$(pwd)/reports:/app/reports playwright-tests:latest"
    echo ""
    echo "3. Using Docker Compose:"
    echo "   docker-compose up --build"
    echo ""
    echo "4. View reports:"
    echo "   - Reports saved in ./reports/"
    echo "   - Allure UI: http://localhost:4040"
    echo ""
}

show_environment_variables() {
    echo ""
    echo "🔐 Environment Variables to Configure"
    echo "======================================"
    echo ""
    echo "Required:"
    echo "  BASE_URL=https://rahulshettyacademy.com"
    echo "  TEST_USERNAME=rahulshettyacademy"
    echo "  TEST_PASSWORD=Learning@830\$3mK2"
    echo "  ENVIRONMENT=dev"
    echo ""
    echo "Optional:"
    echo "  EMAIL_SERVICE=gmail"
    echo "  EMAIL_USER=your-email@gmail.com"
    echo "  EMAIL_PASSWORD=app-password"
    echo "  EMAIL_RECIPIENTS=team@example.com"
    echo ""
}

show_common_commands() {
    echo ""
    echo "📋 Common Commands"
    echo "=================="
    echo ""
    echo "Local Testing:"
    echo "  npm test                          # Run all tests"
    echo "  npm run test:auth                 # Run auth tests only"
    echo "  npm run test:ui                   # UI mode"
    echo "  npm run test:debug                # Debug mode"
    echo ""
    echo "Reports:"
    echo "  npm run report:serve              # View Allure report"
    echo "  npx playwright show-report        # Show HTML report"
    echo ""
    echo "Maintenance:"
    echo "  npm run clean                     # Clean reports"
    echo "  npm install                       # Install dependencies"
    echo ""
}

show_status() {
    echo ""
    echo "✅ CI/CD Setup Status"
    echo "===================="
    echo ""
    echo "Files Created:"
    echo "  ✓ .github/workflows/playwright.yml"
    echo "  ✓ .gitlab-ci.yml"
    echo "  ✓ Jenkinsfile"
    echo "  ✓ Dockerfile"
    echo "  ✓ docker-compose.yml"
    echo "  ✓ CICD-SETUP-GUIDE.md"
    echo ""
    echo "Ready for:"
    echo "  ✓ GitHub Actions"
    echo "  ✓ GitLab CI/CD"
    echo "  ✓ Jenkins"
    echo "  ✓ Docker"
    echo "  ✓ Any CI/CD platform"
    echo ""
}

# Main menu
if [ $# -eq 0 ]; then
    show_status
    show_environment_variables
    show_common_commands
else
    case $1 in
        "github" | "gh" | "1")
            setup_github_actions
            ;;
        "gitlab" | "gl" | "2")
            setup_gitlab_ci
            ;;
        "jenkins" | "j" | "3")
            setup_jenkins
            ;;
        "docker" | "d" | "4")
            setup_docker
            ;;
        "all" | "5")
            setup_github_actions
            echo ""
            setup_gitlab_ci
            echo ""
            setup_jenkins
            echo ""
            setup_docker
            ;;
        *)
            echo "Unknown option: $1"
            echo "Usage: $0 [github|gitlab|jenkins|docker|all]"
            ;;
    esac
fi

show_environment_variables
show_common_commands
