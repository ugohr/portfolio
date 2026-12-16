import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(() => {
  return {
    build: {
      outDir: 'build',
    },
    base: '/',
    server: {
      open: true,
      port: 3000,
    },
    resolve: {
      alias: {
        '@': '/src',
      },
    },
    plugins: [react()],
  }
})
