# Dockerfile for Playwright Test Automation
# Usage: docker build -t playwright-tests . && docker run playwright-tests

FROM mcr.microsoft.com/playwright:v1.40.0-focal

# Set working directory
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install Node dependencies
RUN npm ci && \
    npx playwright install --with-deps && \
    npm cache clean --force

# Copy application code
COPY . .

# Set environment variables
ENV NODE_ENV=production
ENV CI=true
ENV BASE_URL=https://rahulshettyacademy.com
ENV ENVIRONMENT=dev

# Create results directory
RUN mkdir -p reports test-results playwright-report

# Health check
HEALTHCHECK --interval=30s --timeout=10s --start-period=5s --retries=3 \
    CMD npm test --version || exit 1

# Run tests
CMD ["npm", "test"]
