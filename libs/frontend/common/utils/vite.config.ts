import { nxViteTsPaths } from '@nx/vite/plugins/nx-tsconfig-paths.plugin'
import { defineConfig } from 'vite'

export default defineConfig({
  root: __dirname,
  cacheDir: '../../../../node_modules/.vite/libs/web/main/utils',

  plugins: [nxViteTsPaths()],

  // eslint-disable-next-line @typescript-eslint/ban-ts-comment
  //@ts-ignore
  test: {
    globals: true,
    cache: { dir: '../../../../node_modules/.vitest' },
    environment: 'node',
    include: ['src/**/*.{test,spec}.{js,mjs,cjs,ts,mts,cts,jsx,tsx}'],
    reporters: ['default'],
    coverage: { reportsDirectory: '../../../../coverage/libs/web/main/utils', provider: 'v8' },
    poolOptions: {
      threads: {
        minThreads: 1,
        maxThreads: 4,
      },
    },
  },
})
