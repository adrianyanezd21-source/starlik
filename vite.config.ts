import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  // Rutas relativas: imprescindible para que los assets carguen dentro del
  // WebView nativo de Capacitor (Android/iOS sirven desde un esquema local).
  base: './',
  plugins: [react()],
  server: {
    host: true,
    port: 5173,
  },
})
