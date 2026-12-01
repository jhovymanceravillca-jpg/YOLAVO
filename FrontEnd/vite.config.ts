import react from '@vitejs/plugin-react'
import basicSsl from '@vitejs/plugin-basic-ssl'
import { defineConfig } from 'vite'

// YOLAVO_HTTPS=1 (npm run celular) sirve la app con https: el GPS del celular lo exige
const https = process.env.YOLAVO_HTTPS === '1'
const proxy = { '/api': 'http://localhost:3001' }

// https://vite.dev/config/
export default defineConfig({
  // host: true permite abrir la app desde un celular en la misma red
  server: { host: true, proxy },
  preview: { host: true, proxy },
  plugins: [react(), ...(https ? [basicSsl()] : [])],
})
