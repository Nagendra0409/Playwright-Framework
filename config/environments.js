/**
 * Environment Configuration
 * Manages different environment settings for testing
 */

const environments = {
  dev: {
    baseURL: 'https://rahulshettyacademy.com',
    apiBaseURL: 'https://api.dev.example.com',
    timeout: 30000,
  },
  staging: {
    baseURL: 'https://staging.rahulshettyacademy.com',
    apiBaseURL: 'https://api.staging.example.com',
    timeout: 30000,
  },
  prod: {
    baseURL: 'https://rahulshettyacademy.com',
    apiBaseURL: 'https://api.example.com',
    timeout: 30000,
  },
};

const getEnvironment = (env = process.env.ENVIRONMENT || 'dev') => {
  return environments[env] || environments.dev;
};

module.exports = {
  environments,
  getEnvironment,
};
