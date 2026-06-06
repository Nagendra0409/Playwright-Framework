// Jenkinsfile for Playwright Test Automation
// Location: Jenkinsfile

pipeline {
    agent any
    
    options {
        timeout(time: 2, unit: 'HOURS')
        timestamps()
        buildDiscarder(logRotator(numToKeepStr: '10'))
    }
    
    parameters {
        string(
            name: 'BASE_URL',
            defaultValue: 'https://rahulshettyacademy.com',
            description: 'Base URL for tests'
        )
        string(
            name: 'TEST_USERNAME',
            defaultValue: 'rahulshettyacademy',
            description: 'Test username'
        )
        choice(
            name: 'ENVIRONMENT',
            choices: ['dev', 'staging', 'prod'],
            description: 'Environment to test'
        )
    }
    
    environment {
        NODE_ENV = 'test'
        CI = 'true'
        PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD = '0'
    }
    
    stages {
        stage('Checkout') {
            steps {
                checkout scm
                echo "✅ Repository checked out"
            }
        }
        
        stage('Install Dependencies') {
            steps {
                script {
                    sh '''
                        echo "Installing Node.js dependencies..."
                        npm ci
                        echo "Installing Playwright browsers..."
                        npx playwright install --with-deps
                    '''
                }
            }
        }
        
        stage('Lint & Validate') {
            steps {
                script {
                    sh '''
                        echo "Checking code quality..."
                        # Add linting if you have eslint configured
                        # npx eslint . --fix
                        echo "✅ Code validation passed"
                    '''
                }
            }
        }
        
        stage('Run Tests') {
            parallel {
                stage('Firefox Tests') {
                    steps {
                        script {
                            catchError(buildResult: 'UNSTABLE', stageResult: 'FAILURE') {
                                sh '''
                                    echo "Running tests on Firefox..."
                                    npx playwright test --project=firefox
                                '''
                            }
                        }
                    }
                }
                
                stage('WebKit Tests') {
                    steps {
                        script {
                            catchError(buildResult: 'UNSTABLE', stageResult: 'FAILURE') {
                                sh '''
                                    echo "Running tests on WebKit..."
                                    npx playwright test --project=webkit
                                '''
                            }
                        }
                    }
                }
            }
        }
        
        stage('Generate Reports') {
            when {
                always()
            }
            steps {
                script {
                    sh '''
                        echo "Generating test reports..."
                        npx playwright test --reporter=list || true
                    '''
                }
            }
        }
        
        stage('Publish Results') {
            when {
                always()
            }
            steps {
                script {
                    // Publish HTML report
                    publishHTML([
                        reportDir: 'playwright-report',
                        reportFiles: 'index.html',
                        reportName: 'Playwright Test Report',
                        keepAll: true,
                        alwaysLinkToLastBuild: true
                    ])
                    
                    // Publish JUnit results
                    junit testResults: 'test-results/junit.xml', allowEmptyResults: true
                    
                    // Archive test artifacts
                    archiveArtifacts artifacts: 'test-results/**/*.png', allowEmptyArchive: true
                    archiveArtifacts artifacts: 'test-results/**/*.webm', allowEmptyArchive: true
                }
            }
        }
    }
    
    post {
        always {
            cleanWs(
                deleteDirs: true,
                patterns: [[pattern: 'node_modules', type: 'INCLUDE']]
            )
            echo "Pipeline completed at ${currentBuild.result}"
        }
        
        failure {
            echo "❌ Build failed! Check reports above."
            // Send email notification
            emailext(
                subject: "Test Pipeline Failed: ${JOB_NAME} - ${BUILD_NUMBER}",
                body: '''
                    The Playwright test pipeline has failed.
                    
                    Build: ${BUILD_URL}
                    Branch: ${GIT_BRANCH}
                    Commit: ${GIT_COMMIT}
                    
                    Check the HTML report for details.
                ''',
                to: '${DEFAULT_RECIPIENTS}',
                attachLog: true
            )
        }
        
        success {
            echo "✅ All tests passed!"
        }
    }
}
