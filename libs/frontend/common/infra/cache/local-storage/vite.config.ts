/// <reference types="vitest" />
import { nxViteTsPaths } from '@nx/vite/plugins/nx-tsconfig-paths.plugin'
import { defineConfig } from 'vite'

export default defineConfig({
  cacheDir: '../../../../../../node_modules/.vite/frontend-infra-cache-local-storage',

  plugins: [nxViteTsPaths()],

  // eslint-disable-next-line @typescript-eslint/ban-ts-comment
  //@ts-ignore
  test: {
    reporters: ['default'],
    globals: true,
    passWithNoTests: true,
    cache: {
      dir: '../../../../../../node_modules/.vitest',
    },
    environment: 'node',
    include: ['src/**/*.{test,spec}.{js,mjs,cjs,ts,mts,cts,jsx,tsx}'],
  },
})
