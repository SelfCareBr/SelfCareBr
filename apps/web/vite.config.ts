import { nxViteTsPaths } from '@nx/vite/plugins/nx-tsconfig-paths.plugin'
import svgr from '@svgr/rollup'
import react from '@vitejs/plugin-react'
import path from 'node:path'
import { defineConfig } from 'vite'

const rawHost = (process.env.VITE_HOST ?? 'localhost').toLowerCase()
const serverHost =
  rawHost === 'local'
    ? '127.0.0.1'
    : rawHost === 'public' || rawHost === 'accessible'
      ? '0.0.0.0'
      : (process.env.VITE_HOST ?? 'localhost')

export default defineConfig({
  root: __dirname,
  build: {
    outDir: '../../dist/apps/web',
    reportCompressedSize: true,
    sourcemap: false,
    minify: 'terser',
    terserOptions: {
      format: { comments: false },
    },
    commonjsOptions: {
      transformMixedEsModules: true,
    },
  },
  cacheDir: '../../node_modules/.vite/web',

  server: {
    port: 4200,
    host: serverHost,
    strictPort: true,
    allowedHosts: true,
    fs: {
      allow: [
        __dirname,
        path.resolve(__dirname, '../../'), // workspace root
      ],
    },
  },
  define: {
    'process.env': {},
  },

  preview: {
    port: 4300,
    host: serverHost,
  },

  plugins: [
    react(),
    nxViteTsPaths(),
    svgr({
      svgo: false,
    }),
  ],

  resolve: {
    alias: [
      { find: '@/modules/users', replacement: path.resolve(__dirname, 'src/modules/users') },
      { find: '@', replacement: path.resolve(__dirname, 'src') },
      { find: '@public', replacement: path.resolve(__dirname, 'public') },
    ],
  },
})
