import path from 'path'

import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': 'http://localhost:3000',
      '/uploads': 'http://localhost:3000',
    },
  },
  resolve: {
    alias: {
      '@image-host/ui': path.resolve(__dirname, '../../packages/ui/src/index.ts'),
    },
  },
})