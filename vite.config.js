import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // GitHub Pages serves under /safierr-frontend/; the Docker image builds with VITE_BASE=/
  base: process.env.VITE_BASE ?? '/safierr-frontend/',
  server: {
    port: 5173,
    open: true,
  },
});
