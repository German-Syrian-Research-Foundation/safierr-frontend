import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: '/safierr-frontend/', // Replace with your exact GitHub repo name (or '/' for a custom domain)
  server: {
    port: 5173,
    open: true,
  },
});
