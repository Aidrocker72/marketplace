import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': '/src',
      '@app': '/src/app',
      '@process': '/src/process',
      '@entity': '/src/entity',
      '@feature': '/src/feature',
      '@widget': '/src/widget',
      '@pages': '/src/pages',
      '@shared': '/src/shared',
      '@types': '/src/types'
    }
  }
})