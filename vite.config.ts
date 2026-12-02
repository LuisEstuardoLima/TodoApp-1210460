import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // Rutas relativas: el build funciona en Capacitor y en cualquier servidor web
  base: './',
  build: {
    chunkSizeWarningLimit: 1600
  }
});
