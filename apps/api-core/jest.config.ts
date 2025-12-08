/* eslint-disable */
export default {
  displayName: 'api-core',
  preset: '../../jest.preset.js',
  clearMocks: true,
  testMatch: ['**/*.spec.ts', '**/*.test.ts'],
  testEnvironment:
    '<rootDir>/../../libs/backend/shared/database/src/prisma/prisma-test-environment.ts',
  moduleFileExtensions: ['ts', 'js', 'json'],
  coverageThreshold: {
    global: {
      statements: 95,
      branches: 95,
      functions: 95,
      lines: 95,
    },
  },
  setupFiles: ['<rootDir>/src/integration-tests/test-setup.ts'],
  coverageDirectory: '../../coverage/apps/api-core',
}
