/* eslint-disable */
export default {
  displayName: 'backend--modules',
  preset: '../../../jest.preset.js',
  testEnvironment: '<rootDir>/../shared/database/src/prisma/prisma-test-environment.ts',
  transform: {
    '^.+\\.[tj]s$': ['ts-jest', { tsconfig: '<rootDir>/tsconfig.spec.json' }],
  },
  testMatch: ['**/*.spec.ts', '**/*.test.ts'],
  moduleFileExtensions: ['ts', 'js', 'html'],
  coverageDirectory: '../../../coverage/libs/backend/modules',
  coverageThreshold: {
    global: {
      statements: 95,
      branches: 93,
      functions: 95,
      lines: 95,
    },
  },
}
