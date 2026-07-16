module.exports = {
  testEnvironment: 'node',
  roots: ['<rootDir>/src'],
  testMatch: ['**/__tests__/**/*.spec.js', '**/?(*.)+(spec|test).js'],
  collectCoverageFrom: [
    'src/**/*.js',
    '!src/**/*.spec.js',
    '!src/**/*.test.js',
  ],
  coverageThreshold: {
    global: {
      branches: 70,
      functions: 70,
      lines: 70,
      statements: 70,
    },
  },
  reporters: [
    'default',
    ['jest-allure2-reporter', {
      allureResultsPath: 'allure-results',
      allureReportPath: 'allure-report',
      suppressError: false,
    }],
  ],
  setupFilesAfterEnv: ['<rootDir>/src/config/setup.js'],
  testTimeout: 30000,
  maxWorkers: 2,
  verbose: true,
  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/src/$1',
  },
};