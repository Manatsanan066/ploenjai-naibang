// vite.config.js - Vite configuration for React
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: '/', // Adjust if deploying to subpath
  server: {
    // Proxy API requests to PHP backend during development
    proxy: {
      '/api': {
        target: 'http://localhost/sru-tourism/backend',
        changeOrigin: true,
        secure: false,
      },
    },
  },
});
