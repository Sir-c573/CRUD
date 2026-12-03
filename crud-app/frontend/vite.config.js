import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    // Every request to /api/... is forwarded to the backend -> no CORS needed
    proxy: { '/api': 'http://localhost:5000' },
  },
});
