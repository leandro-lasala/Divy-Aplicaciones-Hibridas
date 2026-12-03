import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react()],
  server: {
    // En desarrollo, todo lo que empiece con /api se lo pasa al backend
    proxy: {
      '/api': 'http://localhost:3000',
    },
  },
})
