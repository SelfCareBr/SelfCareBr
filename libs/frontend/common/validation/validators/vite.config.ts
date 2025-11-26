/// <reference types="vitest" />
import { nxViteTsPaths } from '@nx/vite/plugins/nx-tsconfig-paths.plugin'
import { defineConfig } from 'vite'

export default defineConfig({
  root: __dirname,
  cacheDir: '../../../../../node_modules/.vite/frontend-validation-validators',

  plugins: [nxViteTsPaths()],
  // eslint-disable-next-line @typescript-eslint/ban-ts-comment
  //@ts-ignore
  test: {
    globals: true,
    cache: {
      dir: '../../../../../node_modules/.vitest',
    },
    environment: 'node',
    include: ['src/**/*.{test,spec}.{js,mjs,cjs,ts,mts,cts,jsx,tsx}'],
    reporters: ['default'],
    coverage: {
      reportsDirectory: '../../../../../coverage/libs/frontend/common/validation/validators',
      provider: 'v8',
      include: ['src'],
      exclude: ['src/**/index.ts'],
    },
    poolOptions: {
      threads: {
        minThreads: 1,
        maxThreads: 4,
      },
    },
  },
})
