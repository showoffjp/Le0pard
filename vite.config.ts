import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
// Served on pharrgo.com under /work/leopard/ (proxied to this Vercel project),
// so every built URL carries that prefix. vercel.json maps it back to dist/.
export default defineConfig({
  base: '/work/leopard/',
  plugins: [react()],
  server: {
    host: true,
    port: 5173,
  },
  build: {
    target: 'es2020',
    chunkSizeWarningLimit: 1600,
  },
})
