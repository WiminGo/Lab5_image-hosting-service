import path from 'path'

import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@image-host/ui': path.resolve(__dirname, '../../packages/ui/src/index.ts'),
    },
  },
})