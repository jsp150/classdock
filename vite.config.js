import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: '/classdock/',
  plugins: [react()],
  server: {
    allowedHosts: ['.trycloudflare.com', '.loca.lt']
  }
})
