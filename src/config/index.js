  const config = {
    api: {
      baseUrl: process.env.BASE_URL || 'https://serverest.dev',
      timeout: parseInt(process.env.REQUEST_TIMEOUT) || 30000,
    },
    auth: {
      email: process.env.TEST_USER_EMAIL,
      password: process.env.TEST_USER_PASSWORD,
    },
    testing: {
      rateLimitDelay: parseInt(process.env.RATE_LIMIT_DELAY) || 600,
    },
    allure: {
      resultsDir: process.env.ALLURE_RESULTS_DIR || 'allure-results',
      reportDir: process.env.ALLURE_REPORT_DIR || 'allure-report',
    },
  };

  module.exports = config;