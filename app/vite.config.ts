import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// /api istekleri yerel AI sunucusuna (server/index.ts) yönlendirilir.
// API anahtarı yalnızca sunucuda yaşar; tarayıcı onu hiçbir zaman görmez.
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    port: 5173,
    strictPort: true,
    proxy: { '/api': 'http://localhost:8787' },
  },
})
