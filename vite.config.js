import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // pliki statyczne (zdjecia, favicon) trzymamy w assets/ zamiast domyslnego public/
  publicDir: 'assets',
})
