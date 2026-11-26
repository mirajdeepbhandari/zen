import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // While developing, anything the site asks for under /api is passed on to the Python backend
  // (backend/main.py, started with: uvicorn main:app --port 8000).
  // xfwd adds the visitor's IP address (X-Forwarded-For), which the backend's rate limit needs.
  server: {
    proxy: { '/api': { target: 'http://127.0.0.1:8000', xfwd: true } },
    // No other website may show our pages inside a frame. Your live web host must send this header too.
    headers: { 'X-Frame-Options': 'DENY', 'Content-Security-Policy': "frame-ancestors 'none'" },
  },
})
