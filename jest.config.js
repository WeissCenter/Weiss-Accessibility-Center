/** @type {import('jest').Config} */
module.exports = {
  ...require('jest-preset-angular/presets').createCjsPreset(),
  testEnvironment: '<rootDir>/jest.environment.cjs',
  setupFilesAfterEnv: ['<rootDir>/setup-jest.ts'],
  testMatch: ['<rootDir>/demo/**/*.spec.ts', '<rootDir>/src/**/*.spec.ts'],
  modulePathIgnorePatterns: ['<rootDir>/dist/', '<rootDir>/src/package.json'],
  collectCoverageFrom: [
    'demo/**/*.ts',
    '!demo/**/*.spec.ts',
    'src/lib/**/*.ts',
    '!src/lib/**/*.spec.ts',
    '!src/lib/**/index.ts',
  ],
};
