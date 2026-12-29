import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    proxy: {
      '/api': {
        target: 'https://log-sentinel-backend-l353.onrender.com',
        changeOrigin: true,
        secure: true,
      },
    },
  },
})